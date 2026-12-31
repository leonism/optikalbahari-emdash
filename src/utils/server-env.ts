export async function getServerEnv(name: string): Promise<string | undefined> {
  const fromProcess = typeof process !== "undefined" ? process.env?.[name] : undefined;
  if (fromProcess) return fromProcess;
  try {
    const mod = await import("cloudflare:workers");
    const env = (mod as any).env as Record<string, unknown> | undefined;
    const v = env?.[name];
    return typeof v === "string" && v ? v : undefined;
  } catch {
    return undefined;
  }
}
