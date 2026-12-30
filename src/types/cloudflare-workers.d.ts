declare module "cloudflare:workers" {
  export const env: {
    EMDASH_SITE_URL?: string;
    EMDASH_ENCRYPTION_KEY?: string;
    EMDASH_TOKEN?: string;
    // Search bindings (present in Cloudflare runtime, undefined in local dev stub)
    AI?: {
      run(
        model: string,
        input: { text: string | string[] },
      ): Promise<{ data?: number[][] } | number[][]>;
    };
    SEARCH_RATE_LIMIT?: {
      limit(options: { key: string }): Promise<{ success: boolean }>;
    };
    [key: string]: unknown;
  };
}
