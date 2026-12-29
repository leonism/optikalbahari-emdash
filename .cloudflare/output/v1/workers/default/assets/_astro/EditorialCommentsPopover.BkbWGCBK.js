import{a as e,n as t,t as n}from"./CheckCircle.es.B7fQxShM.js";import{C as r,S as i,_ as a,b as o,f as s,h as c,m as l,t as u,v as d,w as f,x as p,y as m}from"./inline-editor-ui.DEktzQLp.js";import{E as h,K as g,b as _,c as v,d as y,t as b,x}from"./api-path.BpsnMGBj.js";import{a as S,n as C}from"./react-dom.DNVsitMh.js";import{t as w}from"./client.CpPkQPY6.js";var T=S(C(),1),E=w(),D=g(),O=/<@([^<>\s]{1,64})>/g,k=/<@/g,A=/\{(\w+)\}/g,j=4,M=2,N=6,P=8,F=480,I=240;function L(e,t,n,r){let i={above:e.top-N-P,below:t-e.bottom-N-P},a=Math.min(n,F),o=i.below>=i.above?`below`:`above`,s;s=r&&r!==`cover`&&i[r]>=Math.min(a,I)?r:r===`cover`&&i[o]<I?`cover`:a<=i.below?`below`:a<=i.above?`above`:i[o]>=I?o:`cover`;let c=s===`cover`?t-16:i[s];return{side:s,maxHeight:Math.min(F,c)}}function ee(e){return{name:`commentsPlacement`,fn:({placement:t,rects:n,elements:r})=>{let i=r.reference.getBoundingClientRect(),a=window.visualViewport,o=a?.offsetTop??0,s=a?.height??document.documentElement.clientHeight,c={top:i.top-o,bottom:i.bottom-o},l=function(e){let t=e.querySelector(`.emdash-comments-body`);return t?e.offsetHeight-t.clientHeight+t.scrollHeight:e.offsetHeight}(r.floating),u=L(c,s,l,e.current?.side??null);e.current=u,r.floating.style.setProperty(`--emdash-comments-room`,`${u.maxHeight}px`);let d=u.side===`above`?`top-end`:`bottom-end`;if(t!==d)return{reset:{placement:d}};if(u.side!==`cover`)return{data:u};let f=s-P-Math.min(l,u.maxHeight),p=Math.max(P,Math.min(c.top,f));return{y:n.reference.y+p-c.top,data:u}}}}function R(){return{text:new Map,sending:new Map}}var z=T.createContext(R());function B(e,t){return e.replace(A,(e,n)=>t[n]??e)}function V({locale:e,forms:t},n){return B(t[`=${n}`]??t[new Intl.PluralRules(e).select(n)]??t.other??``,{count:n.toLocaleString(e)})}function H(e,t){return`${e.threadsUrl}${String(b`/${t}`)}`}function U(e,t){return`${H(e,t)} reply`}function W(e,t){return e.name?.trim()||t}function G({quote:e}){return D.jsx(`p`,{className:`emdash-comments-quote`,dir:`auto`,title:e,children:D.jsx(`mark`,{className:`emdash-comments-quote-text`,children:e})})}function K({text:e,names:t,unknown:n}){let r=[],i=0;for(let a of e.matchAll(O))a.index>i&&r.push(e.slice(i,a.index)),r.push(D.jsxs(`span`,{className:`emdash-comments-mention`,dir:`auto`,children:[`@`,t.get(a[1])??n]},a.index)),i=a.index+a[0].length;return i<e.length&&r.push(e.slice(i)),D.jsx(D.Fragment,{children:r})}function q(e){let t=new Date(e);if(Number.isNaN(t.getTime()))return``;let n=new Date,r=Math.floor((n.getTime()-t.getTime())/1e3),i=new Intl.RelativeTimeFormat(void 0,{numeric:`auto`});return r<60?i.format(0,`second`):r<3600?i.format(-Math.floor(r/60),`minute`):r<86400?i.format(-Math.floor(r/3600),`hour`):r<604800?i.format(-Math.floor(r/86400),`day`):t.toLocaleDateString(void 0,{month:`short`,day:`numeric`,year:t.getFullYear()===n.getFullYear()?void 0:`numeric`})}function J({label:e,submitLabel:n,failedLabel:r,draftKey:i,textareaRef:a,onSubmit:o}){let s=T.useId(),c=T.useContext(z),[l,u]=T.useState(()=>c.text.get(i)??``),[d,f]=T.useState(``),p=T.useRef(null),[m,h]=T.useState(()=>c.sending.get(i)??null),g=m!==null;return T.useEffect(()=>{if(!m)return;let e=!0;return(async()=>{let t=await m.saved;e&&(h(null),t?u(e=>e===m.sent?``:e):f(r))})(),()=>{e=!1}},[m,r]),D.jsxs(`form`,{ref:p,className:`emdash-comments-form`,onSubmit:function(e){e.preventDefault();let t=l.trim();if(!t||g)return;let n=l,r=o(t.replace(k,`<​@`)).then(()=>!0,e=>(console.error(`[emdash] Comment request failed:`,e),!1)),a={sent:n,saved:r};c.sending.set(i,a),(async()=>{let e=await r;c.sending.delete(i),e&&c.text.get(i)===n&&c.text.delete(i)})(),f(``),h(a)},children:[D.jsx(`label`,{htmlFor:s,className:`emdash-inline-ui-sr-only`,children:e}),D.jsxs(`div`,{className:`emdash-comments-composer`,"data-busy":g?``:void 0,children:[D.jsx(`textarea`,{ref:a,id:s,className:`emdash-comments-textarea`,placeholder:e,readOnly:g,rows:1,dir:l?`auto`:void 0,value:l,onChange:e=>function(e){u(e),e?c.text.set(i,e):c.text.delete(i)}(e.target.value),onKeyDown:e=>{e.key===`Enter`&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),p.current?.requestSubmit())}}),D.jsx(`button`,{type:`submit`,className:`emdash-comments-send`,"aria-label":n,title:n,"data-ready":l.trim()?``:void 0,disabled:g||!l.trim(),children:g?D.jsx(`span`,{className:`emdash-comments-spinner`,"aria-hidden":`true`}):D.jsx(t,{weight:`bold`,"aria-hidden":`true`})})]}),D.jsx(`p`,{className:`emdash-inline-ui-field-error`,role:`alert`,children:d})]})}function te({thread:t,options:r,textareaRef:i,onChange:a,marked:o,positioned:s,beside:c,expanded:l,onExpand:u,replying:d,onReply:f}){let{labels:p}=r,m=new Map;for(let e of t.mentions??[])m.set(e.id,W(e,p.unnamedUser));let h=H(r,t.id),[g,_]=T.useState(!1),[v,b]=T.useState(``),x=T.useRef(null),S=T.useRef(null),C=T.useRef(!1),w=r.field===null?t.anchor.field:void 0,{comments:E}=t,O=E.length>j,k=O&&!l?E.length-1-M:0;T.useEffect(()=>{o&&s&&x.current?.scrollIntoView({block:`nearest`})},[o,s]),T.useEffect(()=>{l&&C.current&&(C.current=!1,S.current?.focus())},[l]);async function A(){_(!0),b(``);try{a(await r.request(h,`PATCH`,{status:`resolved`}),`dialog`)}catch(e){console.error(`[emdash] Resolve failed:`,e),_(!1),b(p.commentActionFailed)}}function N(i,a){let o=i.author?W(i.author,p.unnamedUser):p.deletedUser;return D.jsxs(`li`,{ref:O&&a===1?S:void 0,tabIndex:O&&a===1?-1:void 0,className:`emdash-comments-comment`,children:[D.jsx(`span`,{className:`emdash-comments-avatar`,"aria-hidden":`true`,children:i.author&&D.jsx(e,{user:i.author,size:24})}),D.jsxs(`div`,{className:`emdash-comments-meta`,children:[D.jsxs(`span`,{className:`emdash-comments-byline`,children:[D.jsx(`span`,{className:`emdash-comments-author`,dir:`auto`,title:o,children:o}),D.jsx(`time`,{dateTime:i.createdAt,title:function(e){let t=new Date(e);if(!Number.isNaN(t.getTime()))return t.toLocaleString(void 0,{dateStyle:`medium`,timeStyle:`short`})}(i.createdAt),children:D.jsx(`bdi`,{children:q(i.createdAt)})})]}),a===0&&D.jsxs(`span`,{className:`emdash-comments-thread-actions`,children:[D.jsx(`a`,{className:`emdash-comments-icon-button emdash-comments-admin`,href:`${r.adminUrl}?thread=${encodeURIComponent(t.id)}`,target:r.adminTarget,"aria-label":p.openInAdmin,title:p.openInAdmin,children:D.jsx(y,{"aria-hidden":`true`})}),t.can?.resolve&&D.jsx(`button`,{type:`button`,className:`emdash-comments-icon-button`,"aria-label":p.resolve,title:p.resolve,disabled:g,onClick:A,children:D.jsx(n,{"aria-hidden":`true`})})]})]}),i.deletedAt?D.jsx(`p`,{className:`emdash-comments-text`,"data-deleted":``,children:p.commentDeleted}):D.jsx(`p`,{className:`emdash-comments-text`,dir:`auto`,children:D.jsx(K,{text:i.body,names:m,unknown:p.unknownUser})})]},i.id)}return D.jsxs(`li`,{ref:x,className:`emdash-comments-thread`,"data-marked":o?``:void 0,children:[w&&D.jsx(`p`,{className:`emdash-comments-heading`,children:B(p.onField,{field:r.fieldLabels?.[w]??w})}),t.anchor.type===`block`&&!c&&D.jsx(`p`,{className:`emdash-comments-heading`,children:p.onBlock}),t.anchor.type===`text`&&!c&&D.jsx(G,{quote:t.anchor.quote??``}),D.jsx(`ol`,{className:`emdash-comments-list`,children:k>0?D.jsxs(D.Fragment,{children:[N(E[0],0),D.jsx(`li`,{className:`emdash-comments-more`,children:D.jsx(`button`,{type:`button`,className:`emdash-comments-text-button`,onClick:()=>{C.current=!0,u()},children:V(p.showMoreReplies,k)})}),E.slice(-2).map((e,t)=>N(e,E.length-M+t))]}):E.map((e,t)=>N(e,t))}),v&&D.jsx(`p`,{className:`emdash-inline-ui-field-error`,role:`alert`,children:v}),c||d?D.jsx(J,{label:p.writeReply,submitLabel:p.reply,failedLabel:p.commentActionFailed,draftKey:U(r,t.id),textareaRef:i,onSubmit:async e=>{a(await r.request(`${h}/comments`,`POST`,{body:e}),t.id)}}):D.jsx(`button`,{type:`button`,className:`emdash-comments-text-button emdash-comments-reply`,onClick:f,children:p.reply})]})}function Y({options:e,onDismiss:t}){let{anchor:n,labels:a}=e,[c,u]=T.useState(e.threads),[m,g]=T.useState(e.draft??null),y=!!(e.focusThreadId||e.draft),[b,S]=T.useState(()=>{if(!e.focusThreadId)return[];let t=new Set(e.threadIds??[]);return t.add(e.focusThreadId),[...t]}),C=y?c.filter(e=>b.includes(e.id)):c,[w]=T.useState(()=>new Set(C.map(e=>e.id))),E=y&&(C.length>0||m!==null),O=`${e.threadsUrl} new ${e.field??``}${m?` ${JSON.stringify(m.anchor)}`:``}`,[k,A]=T.useState(null),M=T.useContext(z),[F,I]=T.useState(()=>new Set(e.threads.filter(e=>e.comments.length<=j).map(e=>e.id))),[L,R]=T.useState(()=>{let t=new Set([...M.text.keys(),...M.sending.keys()]),n=e.threads.map(e=>e.id);return new Set(n.filter(n=>t.has(U(e,n))))}),B=T.useRef(null),V=T.useRef(e.returnFocus??n),H=T.useRef(null),W=T.useRef(new Map),G=T.useRef(null),K=T.useRef(null),q=T.useId(),{refs:Y,floatingStyles:X,context:Z,isPositioned:Q,middlewareData:$}=p({open:!0,onOpenChange:e=>{e||t()},elements:{reference:n},placement:`bottom-end`,middleware:[_(N),ee(K),x({padding:P}),l()],whileElementsMounted:h}),ne=$.commentsPlacement?.side??`below`;T.useLayoutEffect(()=>{e.position&&Y.setPositionReference(e.position)},[e.position,Y]);let re=o(Z,{outsidePress:e=>!(e.target instanceof Node&&n.contains(e.target))}),ie=f(Z,{role:`dialog`}),{getFloatingProps:ae}=i([re,ie]),oe=r([Y.setFloating,B]);T.useEffect(()=>{k!==null&&((k===`new`?H.current:W.current.get(k)??B.current)?.focus(),A(null))},[k]);function se(n,r){u(e=>{let t=e.findIndex(e=>e.id===n.id);return n.status===`open`?t===-1?[...e,n]:e.map(e=>e.id===n.id?n:e):e.filter(e=>e.id!==n.id)}),c.some(e=>e.id===n.id)||I(e=>new Set(e).add(n.id)),e.onThreadChange(n),n.status!==`open`&&(w.delete(n.id),y&&w.size===0)?t():A(r)}let ce=!!e.focusThreadId&&!e.returnFocus;return D.jsx(d,{context:Z,disabled:!Q,modal:!1,initialFocus:e.draft?H:e.focusThreadId?ce?-1:G:B,returnFocus:!ce&&V,children:D.jsxs(`div`,{ref:oe,style:{...X,...s($.transformOrigin)},className:`emdash-inline-ui-menu emdash-comments`,tabIndex:-1,"aria-labelledby":E?void 0:q,"aria-label":E?e.title:void 0,"data-emdash-comments":``,"data-beside":E?``:void 0,"data-side":ne,...ae(),children:[E?D.jsx(`button`,{type:`button`,className:`emdash-comments-icon-button emdash-comments-close`,"aria-label":a.close,title:a.close,onClick:t,children:D.jsx(v,{"aria-hidden":`true`})}):D.jsxs(`div`,{className:`emdash-comments-header`,children:[D.jsx(`h2`,{id:q,className:`emdash-comments-title`,children:e.title}),D.jsx(`button`,{type:`button`,className:`emdash-inline-ui-button`,"aria-label":a.close,title:a.close,onClick:t,children:D.jsx(v,{"aria-hidden":`true`})})]}),D.jsxs(`div`,{className:`emdash-comments-body`,children:[e.loadFailed&&D.jsx(`p`,{className:`emdash-inline-ui-field-error`,role:`alert`,children:a.commentsLoadFailed}),C.length?D.jsx(`ul`,{className:`emdash-comments-threads`,children:C.map(t=>D.jsx(te,{thread:t,options:e,onChange:se,marked:t.id===e.focusThreadId,positioned:Q,beside:E,expanded:F.has(t.id),onExpand:()=>I(e=>new Set(e).add(t.id)),replying:L.has(t.id),onReply:()=>{R(e=>new Set(e).add(t.id)),A(t.id)},textareaRef:n=>{t.id===e.focusThreadId&&(G.current=n),n?W.current.set(t.id,n):W.current.delete(t.id)}},t.id))}):e.loadFailed||y?null:D.jsx(`p`,{className:`emdash-comments-empty`,children:a.noOpenComments}),(!y||m)&&D.jsx(J,{label:a.newComment,submitLabel:a.comment,failedLabel:a.commentActionFailed,draftKey:O,textareaRef:H,onSubmit:async t=>{let n=m?.anchor??(e.field?{type:`field`,field:e.field}:{type:`entry`}),r=await e.request(e.threadsUrl,`POST`,{anchor:n,body:t});y&&(w.add(r.id),S(e=>[...e,r.id])),se(r,y?r.id:`new`),g(null)}},O)]})]})})}function X({current:e,drafts:t,onDismiss:n}){let r=c();return r?D.jsxs(m,{root:r,children:[D.jsx(`style`,{children:$}),e&&D.jsx(z.Provider,{value:t,children:D.jsx(Y,{options:e.options,onDismiss:()=>n(e.key)},e.key)})]}):null}function Z(){let e=document.createElement(`div`);e.style.display=`contents`,document.body.append(e);let t=E.createRoot(e),n=R(),r=null,i=0;function a(){t.render(D.jsx(X,{current:r,drafts:n,onDismiss:o}))}function o(e){let t=r;t&&t.key===e&&(r=null,a(),t.options.onClose())}return{open(e){let t=r;r={options:e,key:++i},a(),t?.options.onClose()},close(){r&&o(r.key)}}}var Q=Object.assign(function(){return null},{mount:Z}),$=`
	${u}
	@keyframes emdash-comments-in {
		from {
			opacity: 0;
			scale: 0.97;
			translate: 0 var(--emdash-comments-rise);
		}
	}
	@keyframes emdash-comments-fade-in {
		from {
			opacity: 0;
		}
	}
	@keyframes emdash-comments-spin {
		to {
			rotate: 1turn;
		}
	}
	.emdash-comments {
		--emdash-comments-edge: 16px;
		--emdash-comments-rise: -4px;
		--emdash-comments-ring: light-dark(var(--emdash-ui-brand), var(--emdash-ui-link));
		--emdash-comments-placeholder: var(--emdash-ui-subtle);
		display: flex;
		flex-direction: column;
		width: 340px;
		max-width: calc(100vw - 16px);
		max-height: var(--emdash-comments-room, 480px);
		padding: 0;
		overflow: hidden;
		/* Forced colours drop the shadow ring, and draw this border instead. */
		border: 1px solid transparent;
		animation: emdash-comments-in 160ms cubic-bezier(0.23, 1, 0.32, 1);
	}
	.emdash-comments[data-side="above"] {
		--emdash-comments-rise: 4px;
	}
	.emdash-comments[data-side="cover"] {
		--emdash-comments-rise: 0px;
	}
	.emdash-comments:focus-visible {
		outline: 2px solid var(--emdash-comments-ring);
		outline-offset: -1px;
	}
	.emdash-comments-header {
		display: flex;
		flex: none;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		padding-block: 6px;
		padding-inline: var(--emdash-comments-edge) 8px;
		border-block-end: 1px solid var(--emdash-ui-hairline);
	}
	.emdash-comments-title {
		min-width: 0;
		margin: 0;
		color: var(--emdash-ui-text);
		font-size: 14px;
		font-weight: 600;
		line-height: 20px;
		overflow-wrap: anywhere;
	}
	.emdash-comments-body {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 12px var(--emdash-comments-edge) var(--emdash-comments-edge);
		overflow-y: auto;
		overscroll-behavior: contain;
		/* Keeps a growing reply box's last line, send button and edge in view. */
		scroll-padding-block-end: 24px;
	}
	.emdash-comments-body > * {
		flex-shrink: 0;
	}
	.emdash-comments-threads {
		display: flex;
		flex-direction: column;
		margin: 0 calc(-1 * var(--emdash-comments-edge));
		padding: 0;
		list-style: none;
	}
	.emdash-comments-threads:first-child {
		margin-block-start: -12px;
	}
	.emdash-comments-threads:last-child {
		margin-block-end: calc(-1 * var(--emdash-comments-edge));
	}
	.emdash-comments-threads:not(:last-child) {
		border-block-end: 1px solid var(--emdash-ui-hairline);
	}
	.emdash-comments-thread {
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding: 12px var(--emdash-comments-edge) var(--emdash-comments-edge);
	}
	.emdash-comments-thread + .emdash-comments-thread {
		border-block-start: 1px solid var(--emdash-ui-hairline);
	}
	.emdash-comments[data-beside] .emdash-comments-body {
		padding-block-start: var(--emdash-comments-edge);
	}
	.emdash-comments[data-beside] .emdash-comments-threads:first-child {
		margin-block-start: calc(-1 * var(--emdash-comments-edge));
	}
	/* The first row is 2px taller than its avatar at each edge. */
	.emdash-comments[data-beside] .emdash-comments-thread:first-child {
		padding-block-start: calc(var(--emdash-comments-edge) - 2px);
	}
	/* Every thread's first row, and a new comment's composer, keep the close button's column. */
	.emdash-comments[data-beside] .emdash-comments-thread-actions,
	.emdash-comments[data-beside] .emdash-comments-body > .emdash-comments-form .emdash-comments-composer {
		margin-inline-end: 29px;
	}
	.emdash-comments[data-beside] .emdash-comments-body > .emdash-inline-ui-field-error {
		padding-inline-end: 29px;
	}
	.emdash-comments-thread > :is(.emdash-comments-heading, .emdash-comments-quote) {
		margin-block-end: -4px;
	}
	.emdash-comments-thread > .emdash-comments-heading:has(+ .emdash-comments-quote) {
		margin-block-end: -12px;
	}
	.emdash-comments-heading {
		display: -webkit-box;
		margin: 0;
		overflow: hidden;
		color: var(--emdash-ui-subtle);
		font-size: 12px;
		line-height: 16px;
		overflow-wrap: anywhere;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
	}
	/* As wide as its text, so a quote in another direction still starts on the popover's start edge. */
	.emdash-comments-quote {
		display: -webkit-box;
		width: fit-content;
		max-width: 100%;
		align-self: flex-start;
		margin: 0;
		overflow: hidden;
		color: var(--emdash-ui-text);
		font-size: 12px;
		line-height: 16px;
		overflow-wrap: anywhere;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
	}
	.emdash-comments-quote-text {
		padding-inline: 1px;
		border-radius: ${a.radius};
		background: ${a.wash};
		color: inherit;
		text-decoration-line: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
		-webkit-box-decoration-break: clone;
		box-decoration-break: clone;
	}
	.emdash-comments-list {
		display: flex;
		flex-direction: column;
		gap: 16px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.emdash-comments-comment {
		display: grid;
		grid-template-columns: 24px minmax(0, 1fr);
		align-items: start;
		gap: 2px 8px;
	}
	.emdash-comments-comment:focus-visible {
		border-radius: 4px;
		outline: 2px solid var(--emdash-comments-ring);
		outline-offset: 4px;
	}
	.emdash-comments-avatar {
		display: flex;
		width: 24px;
		height: 24px;
		margin-block-start: 2px;
		border-radius: 50%;
	}
	/* A deleted user has no avatar. */
	.emdash-comments-avatar:empty {
		background: var(--emdash-ui-tint);
	}
	.emdash-comments-meta {
		display: flex;
		min-width: 0;
		min-height: 28px;
		align-items: flex-start;
		gap: 8px;
	}
	.emdash-comments-byline {
		display: flex;
		min-width: 0;
		flex: 1;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0 6px;
		padding-block: 4px;
	}
	.emdash-comments-author {
		display: -webkit-box;
		max-width: 100%;
		overflow: hidden;
		font-weight: 500;
		overflow-wrap: anywhere;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
	}
	.emdash-comments-byline time {
		flex: none;
		color: var(--emdash-ui-subtle);
		font-size: 12px;
		line-height: 16px;
	}
	.emdash-comments-thread-actions {
		display: flex;
		flex: none;
		align-items: center;
		gap: 2px;
		margin-block: 1px;
		margin-inline-end: -5px;
	}
	.emdash-comments-text {
		grid-column: 2;
		margin: 0;
		white-space: pre-wrap;
		overflow-wrap: anywhere;
	}
	.emdash-comments-text[data-deleted] {
		color: var(--emdash-ui-subtle);
		font-style: italic;
	}
	/* Moves to the next line whole rather than splitting at a hyphen or space. */
	.emdash-comments-mention {
		display: inline-block;
		max-width: 100%;
		color: var(--emdash-ui-link);
		font-weight: 500;
	}
	.emdash-comments-empty {
		margin: 0;
		color: var(--emdash-ui-subtle);
	}
	/* The label starts on the comments' text edge. */
	.emdash-comments-more {
		margin-block: -6px;
		padding-inline-start: 23px;
	}
	.emdash-comments-reply {
		margin-block-start: -12px;
		margin-inline-start: 23px;
	}
	.emdash-comments-form {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin: 0;
	}
	.emdash-comments-composer {
		display: flex;
		min-width: 0;
		align-items: flex-end;
		gap: 4px;
		padding: 3px;
		padding-inline-start: 11px;
		border: 1px solid var(--emdash-ui-line);
		border-radius: 10px;
		background: var(--emdash-ui-surface);
		cursor: text;
	}
	.emdash-comments-composer:has(.emdash-comments-textarea:focus-visible) {
		box-shadow: 0 0 0 1.5px color-mix(in oklch, var(--emdash-ui-focus) 50%, transparent);
		outline: 2px solid transparent;
		outline-offset: -1px;
	}
	.emdash-inline-ui .emdash-comments-composer .emdash-comments-textarea {
		min-width: 0;
		flex: 1;
		max-height: 160px;
		padding: 4px 0;
		border: 0;
		background: transparent;
		color: var(--emdash-ui-text);
		font: inherit;
		font-size: 14px;
		line-height: 20px;
		field-sizing: content;
		resize: none;
		outline: none;
	}
	.emdash-comments-composer[data-busy] .emdash-comments-textarea {
		color: var(--emdash-ui-subtle);
	}
	.emdash-comments .emdash-comments-textarea::placeholder {
		color: var(--emdash-comments-placeholder);
		opacity: 1;
	}
	.emdash-inline-ui .emdash-comments-send,
	.emdash-inline-ui .emdash-comments-icon-button {
		display: inline-flex;
		flex: none;
		align-items: center;
		justify-content: center;
		padding: 0;
		border: 1px solid transparent;
		border-radius: 6px;
		background: transparent;
		color: var(--emdash-ui-subtle);
		cursor: pointer;
		outline: none;
		-webkit-tap-highlight-color: transparent;
	}
	.emdash-inline-ui .emdash-comments-send {
		width: 28px;
		height: 28px;
	}
	.emdash-inline-ui .emdash-comments-icon-button {
		width: 26px;
		height: 26px;
	}
	.emdash-comments-send svg,
	.emdash-comments-icon-button svg {
		width: 16px;
		height: 16px;
	}
	.emdash-comments-admin:dir(rtl) svg {
		scale: -1 1;
	}
	.emdash-inline-ui .emdash-comments-send:not(:disabled):hover,
	.emdash-inline-ui .emdash-comments-icon-button:hover {
		background: var(--emdash-ui-tint);
		color: var(--emdash-ui-text);
	}
	.emdash-inline-ui .emdash-comments-send[data-ready] {
		background: var(--emdash-ui-brand);
		color: #fff;
	}
	.emdash-inline-ui .emdash-comments-send:disabled {
		cursor: default;
	}
	.emdash-inline-ui .emdash-comments-icon-button:disabled {
		opacity: 0.5;
		cursor: default;
	}
	/* Centred on the first thread's first row, or on a new comment's composer. */
	.emdash-inline-ui .emdash-comments-close {
		position: absolute;
		z-index: 1;
		inset-block-start: 15px;
		inset-inline-end: 11px;
		background: var(--emdash-ui-surface);
	}
	.emdash-comments[data-beside]:not(:has(.emdash-comments-thread)) > .emdash-comments-close {
		inset-block-start: 21px;
	}
	.emdash-inline-ui .emdash-comments-text-button {
		display: inline-flex;
		height: 28px;
		align-self: flex-start;
		align-items: center;
		padding-inline: 8px;
		border: 1px solid transparent;
		border-radius: 6px;
		background: transparent;
		color: var(--emdash-ui-subtle);
		font-weight: 500;
		cursor: pointer;
		outline: none;
		-webkit-tap-highlight-color: transparent;
	}
	.emdash-inline-ui .emdash-comments-text-button:hover {
		background: var(--emdash-ui-tint);
		color: var(--emdash-ui-text);
	}
	.emdash-comments-spinner {
		width: 14px;
		height: 14px;
		border: 2px solid currentColor;
		border-block-start-color: transparent;
		border-radius: 50%;
		animation: emdash-comments-spin 700ms linear infinite;
	}
	.emdash-comments .emdash-inline-ui-button:focus-visible {
		box-shadow: none;
	}
	.emdash-comments
		:is(
			.emdash-inline-ui-button,
			.emdash-comments-icon-button,
			.emdash-comments-send,
			.emdash-comments-text-button
		):focus-visible {
		outline: 2px solid var(--emdash-comments-ring);
		outline-offset: 1px;
	}
	.emdash-comments .emdash-inline-ui-field-error {
		max-width: none;
		padding: 0;
	}
	.emdash-comments .emdash-inline-ui-field-error:empty {
		display: none;
	}
	@media (pointer: coarse) {
		/* iOS zooms the page into a field with smaller text. */
		.emdash-inline-ui .emdash-comments-composer .emdash-comments-textarea {
			padding-block: 6px;
			font-size: 16px;
			line-height: 24px;
		}
		.emdash-inline-ui .emdash-comments-send {
			width: 36px;
			height: 36px;
		}
		.emdash-inline-ui .emdash-comments-icon-button {
			width: 32px;
			height: 32px;
		}
		.emdash-inline-ui .emdash-comments-text-button {
			height: 32px;
		}
		.emdash-comments-body {
			scroll-padding-block-end: 26px;
		}
		.emdash-comments-thread-actions {
			margin-block: -2px;
			margin-inline-end: -8px;
		}
		.emdash-inline-ui .emdash-comments-close {
			inset-block-start: 12px;
			inset-inline-end: 8px;
		}
		.emdash-comments[data-beside]:not(:has(.emdash-comments-thread)) > .emdash-comments-close {
			inset-block-start: 22px;
		}
		.emdash-comments[data-beside] .emdash-comments-thread-actions,
		.emdash-comments[data-beside]
			.emdash-comments-body
			> .emdash-comments-form
			.emdash-comments-composer {
			margin-inline-end: 32px;
		}
		.emdash-comments[data-beside] .emdash-comments-body > .emdash-inline-ui-field-error {
			padding-inline-end: 32px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.emdash-comments {
			animation: emdash-comments-fade-in 120ms ease-out;
		}
	}
`;export{Q as EditorialCommentsHost,Z as mountEditorialComments,L as placeCommentsPopover};