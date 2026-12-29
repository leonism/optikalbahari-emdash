import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { transform } from 'lightningcss';

const root = process.cwd();
const distDir = path.join(root, 'dist');

async function exists(p) {
  try { await fs.access(p); return true; } catch { return false; }
}

async function walk(dir) {
  const out = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p));
    else out.push(p);
  }
  return out;
}

function stripJsComments(code) {
  let out = '';
  let i = 0;
  let quote = null; // ', ", `
  let esc = false;
  let lineComment = false;
  let blockComment = false;
  let regexAllowed = true;
  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1];
    if (lineComment) {
      if (ch === '\n') { lineComment = false; out += ch; }
      i++; continue;
    }
    if (blockComment) {
      if (ch === '*' && next === '/') { blockComment = false; i += 2; continue; }
      if (ch === '\n') out += '\n';
      i++; continue;
    }
    if (quote) {
      out += ch;
      if (esc) { esc = false; i++; continue; }
      if (ch === '\\') { esc = true; i++; continue; }
      if (quote === '`' && ch === '$' && next === '{') {
        // template expression: copy until matching }
        out += '{'; i += 2;
        let depth = 1;
        while (i < code.length && depth > 0) {
          // reuse by recursively scanning chars; simple nested handling
          const c = code[i]; const n = code[i+1];
          if (c === "'" || c === '"' || c === '`') {
            // nested string/template
            const q2 = c; out += c; i++; let e2=false;
            while (i < code.length) { const cc=code[i]; out+=cc; if(e2){e2=false;i++;continue;} if(cc==='\\'){e2=true;i++;continue;} if(q2==='`' && cc==='$' && code[i+1]==='{'){out+='{';i+=2;depth++;continue;} if(cc===q2){i++;break;} i++; }
            continue;
          }
          if (c === '/' && n === '/') { while (i < code.length && code[i] !== '\n') i++; continue; }
          if (c === '/' && n === '*') { i+=2; while (i < code.length && !(code[i]==='*'&&code[i+1]==='/')) { if(code[i]==='\n') out+='\n'; i++; } i+=2; continue; }
          out += c;
          if (c === '{') depth++;
          else if (c === '}') { depth--; if (depth===0) { i++; break; } }
          i++;
        }
        continue;
      }
      if (ch === quote) { quote = null; }
      i++; continue;
    }
    // not in string/comment
    if (ch === '/' && next === '/') { lineComment = true; i += 2; continue; }
    if (ch === '/' && next === '*') { blockComment = true; i += 2; continue; }
    if (ch === '/' && next !== '/' && next !== '*' && regexAllowed) {
      // likely regex literal
      out += ch; i++;
      let inClass = false; let e = false;
      while (i < code.length) {
        const c = code[i]; out += c; i++;
        if (e) { e = false; continue; }
        if (c === '\\') { e = true; continue; }
        if (inClass) { if (c === ']') inClass = false; continue; }
        if (c === '[') { inClass = true; continue; }
        if (c === '/') {
          while (i < code.length && /[a-z]/i.test(code[i])) { out += code[i]; i++; }
          break;
        }
        if (c === '\n') break; // safety
      }
      regexAllowed = false;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; out += ch; i++; continue; }
    out += ch;
    // heuristic for regex start: after these tokens regex is allowed
    if (/\s/.test(ch)) { /* keep */ }
    else if ('([{:;,=!?&|+-*%^~<>'.includes(ch)) regexAllowed = true;
    else if (ch === ')') regexAllowed = false;
    else regexAllowed = /[0-9a-zA-Z_$\]]/.test(ch) ? false : true;
    i++;
  }
  return out;
}

function minifyHtml(html) {
  // remove HTML comments except conditional comments
  let s = html.replace(/<!--(?!\[if|\s*<!|>)([\s\S]*?)-->/g, '');
  // collapse whitespace between tags (safe)
  s = s.replace(/>\s+</g, '><');
  return s.trim();
}

function minifyJs(js) {
  // Conservative: trim trailing whitespace and collapse excessive blank lines.
  // (No comment stripping/token rewrites to avoid breaking JS.)
  let s = js.replace(/[ \t]+$/gm, '');
  s = s.replace(/\n{3,}/g, '\n\n');
  return s.trim() + '\n';
}

async function minifyCssFile(file) {
  const code = await fs.readFile(file);
  try {
    const { code: out } = transform({ filename: file, code, minify: true });
    await fs.writeFile(file, out);
    return { file, ok: true, mode: 'lightningcss' };
  } catch (e) {
    // fallback: basic comment/space removal
    let s = code.toString('utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    s = s.replace(/\s+/g, ' ').replace(/\s*([{}:;,>~+()])\s*/g, '$1').trim();
    await fs.writeFile(file, s);
    return { file, ok: true, mode: 'fallback' };
  }
}

async function main() {
  if (!(await exists(distDir))) {
    console.error('compress-build: dist/ not found, skipping');
    process.exit(0);
  }
  const files = await walk(distDir);
  const htmlFiles = files.filter(f => f.endsWith('.html'));
  const cssFiles = files.filter(f => f.endsWith('.css'));
  const jsFiles = files.filter(f => f.endsWith('.js'));

  for (const f of htmlFiles) {
    const s = await fs.readFile(f, 'utf8');
    await fs.writeFile(f, minifyHtml(s));
  }
  for (const f of cssFiles) {
    await minifyCssFile(f);
  }
  for (const f of jsFiles) {
    const s = await fs.readFile(f, 'utf8');
    await fs.writeFile(f, minifyJs(s));
  }

  // Build deterministic-ish archive of dist contents (excluding previous build-*.tar.*)
  const archiveFiles = (await walk(distDir))
    .filter(f => !path.basename(f).startsWith('build-') || !/\.tar\.(gz|br|zst)$/.test(f))
    .map(f => ({ abs: f, rel: path.relative(distDir, f).split(path.sep).join('/') }))
    .sort((a,b)=>a.rel.localeCompare(b.rel));

  // create simple tar
  function pad(n) { return n.toString().padStart(12,'0'); }
  function tarHeader(name, size) {
    const buf = Buffer.alloc(512, 0);
    const nameBuf = Buffer.from(name);
    nameBuf.copy(buf, 0, 0, Math.min(nameBuf.length, 100));
    Buffer.from('0000777\0').copy(buf, 100); // mode
    Buffer.from('0000000\0').copy(buf, 108); // uid
    Buffer.from('0000000\0').copy(buf, 116); // gid
    Buffer.from(size.toString(8).padStart(11,'0') + '\0').copy(buf, 124);
    Buffer.from(Math.floor(Date.now()/1000).toString(8).padStart(11,'0') + '\0').copy(buf, 136);
    for (let i=148;i<156;i++) buf[i]=32;
    buf[156] = '0'.charCodeAt(0);
    Buffer.from('ustar\0').copy(buf,257);
    Buffer.from('00').copy(buf,263);
    // checksum
    let sum = 0; for (let i=0;i<512;i++) sum += buf[i];
    const csum = sum.toString(8).padStart(6,'0') + '\0 ';
    Buffer.from(csum).copy(buf,148);
    return buf;
  }
  const chunks = [];
  for (const {abs, rel} of archiveFiles) {
    const data = await fs.readFile(abs);
    chunks.push(tarHeader(rel, data.length));
    chunks.push(data);
    const rem = data.length % 512;
    if (rem) chunks.push(Buffer.alloc(512-rem, 0));
  }
  chunks.push(Buffer.alloc(1024,0));
  const tar = Buffer.concat(chunks);
  const hash = crypto.createHash('sha256').update(tar).digest('hex').slice(0, 12);
  const base = `build-${hash}.tar`;
  const tarGz = path.join(distDir, base + '.gz');
  const tarBr = path.join(distDir, base + '.br');
  const tarZst = path.join(distDir, base + '.zst');
  await fs.writeFile(tarGz, zlib.gzipSync(tar, { level: 9 }));
  await fs.writeFile(tarBr, zlib.brotliCompressSync(tar, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 11 } }));
  // zstd: Node zlib may provide zstdCompressSync (Node 22+)
  if (typeof zlib.zstdCompressSync === 'function') {
    await fs.writeFile(tarZst, zlib.zstdCompressSync(tar));
  } else {
    // fallback: try external zstd
    const { execSync } = await import('node:child_process');
    const tmpTar = path.join(distDir, base);
    await fs.writeFile(tmpTar, tar);
    try {
      execSync(`zstd -f -q -19 --rm ${JSON.stringify(tmpTar)} -o ${JSON.stringify(tarZst)}`);
    } catch {
      // last fallback: write .zst as gz with note? no. create empty marker
      await fs.writeFile(tarZst + '.missing', 'zstd not available');
      console.warn('compress-build: zstd not available; created .missing marker');
    }
  }

  console.log(`compress-build: minified html=${htmlFiles.length} css=${cssFiles.length} js=${jsFiles.length}`);
  console.log(`compress-build: archive ${base}.{gz,br,zst}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
