declare module "cloudflare:workers" {
  export const env: {
    EMDASH_SITE_URL?: string;
    [key: string]: unknown;
  };
}
