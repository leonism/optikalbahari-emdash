# Cloudinary Media Provider

OptikalBahari registers Cloudinary as an additional source in EmDash's built-in Media Library. The local EmDash Library remains enabled and unchanged.

## Supported behavior

- Browse Cloudinary images and videos in the Media Library.
- Search filenames and public IDs.
- Filter searches with `folder:path/to/folder` and `tag:tag-name` terms.
- Filter by image or video using the Media Library MIME-type filter.
- Upload images and videos directly to Cloudinary using a signed server-side request.
- Preserve Cloudinary asset ID, public ID, resource type, delivery URL, dimensions, format, folder, tags, context, metadata, and video duration in the selected media value.
- Generate Cloudinary delivery URLs with format, quality, and dimension transformations.
- Keep deletion disabled by default. Enable it only by explicitly setting `allowDelete: true` in the `cloudinaryMedia()` configuration after editorial approval.

Cloudinary Admin API credentials are read at request time. Do not put API secrets in Astro configuration, client code, or source control.

## Environment variables

The Cloudinary cloud name is currently configured in `astro.config.mjs` as `divkqrf7k`. The API credentials are required at runtime:

- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

For local development, provide them in the local environment. For GitHub Actions staging deployments, add them as repository Actions secrets with those exact names. The workflow forwards them to the Worker as encrypted runtime secrets. Do not paste them into source files or chat.

Optional settings:

- `CLOUDINARY_MEDIA_DEFAULT_FOLDER`
- `CLOUDINARY_MEDIA_DEFAULT_TAGS` (comma-separated)

## Configuration

The provider is registered in `astro.config.mjs` through `mediaProviders`. The built-in local Library remains available automatically.

## Notes

Cloudinary videos use Cloudinary's video delivery endpoint and a generated poster frame in the gallery. The selected media value retains the Cloudinary asset ID and public ID so content rendering does not need to copy media into R2.

EmDash's public MediaProvider contract currently exposes listing, search, upload, delete, retrieval, and embed generation. It does not expose a provider-level metadata-update method or a folder-tree navigation callback. Tags and metadata are therefore preserved and searchable where supported, while in-place metadata editing and a dedicated folder tree require a separate admin UI extension and are not claimed as implemented by this provider.

## Cloudflare Preview isolation

Cloudflare Worker Previews use the dedicated `optikalbahari-emdash-staging` Worker with separate D1, R2, and KV resources. The production Worker and its bindings remain unchanged. Do not change the non-preview branch of `cloudflare.config.ts` as part of staging setup.

## Staging deployment and migration safety

The GitHub Actions workflow `.github/workflows/cloudinary-staging-preview.yml` owns staging deployments:

- Pull requests targeting `dev` deploy an isolated PR preview.
- Pushes to `dev` deploy the stable staging Worker.
- The workflow uses the existing `CLOUDFLARE_API_TOKEN` repository secret. No new Cloudflare token or Cloudflare Worker Builds configuration is required.
- Cloudinary API credentials are forwarded from GitHub repository secrets to Worker runtime secrets. Until both are configured, the provider remains registered but returns a clear configuration error when Cloudinary assets are requested.

The staging deployment script builds the staging artifact, checks the EmDash migration target, safely takes over a stale migration lock only when its ID still matches, applies pending migrations, deploys the prebuilt Worker, and runs a final migration check. The staging Worker uses runtime migration mode `check`; migrations are applied by the deployment job, not on visitor requests.

The stable staging Worker uses the isolated staging D1, R2, and KV resources. Its URL is `https://optikalbahari-emdash-staging.gerryleonugroho.workers.dev`. PR previews use a separate workers.dev preview URL. The `workersDev`, `previewUrls`, and observability settings are enabled only for staging/preview modes. The production Worker configuration, bindings, and deployment workflow remain untouched.
