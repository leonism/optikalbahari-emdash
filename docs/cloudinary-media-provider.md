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

The Cloudinary cloud name is configured as `divkqrf7k` in `astro.config.mjs`. The Worker also accepts the cloud name through `CLOUDINARY_CLOUD_NAME` when configured through the provider's environment-variable option.

The following credentials must be configured as encrypted runtime secrets on the Cloudflare Worker before authenticated Cloudinary operations can work:

- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Do not commit these values or paste them into chat.

Optional settings:

- `CLOUDINARY_MEDIA_DEFAULT_FOLDER`
- `CLOUDINARY_MEDIA_DEFAULT_TAGS` (comma-separated)

For local development, provide the credentials through the local environment.

## Configuration

The provider is registered in `astro.config.mjs` through `mediaProviders`. The built-in local Library remains available automatically.

## Notes

Cloudinary videos use Cloudinary's video delivery endpoint and a generated poster frame in the gallery. The selected media value retains the Cloudinary asset ID and public ID so content rendering does not need to copy media into R2.

EmDash's public MediaProvider contract currently exposes listing, search, upload, delete, retrieval, and embed generation. It does not expose a provider-level metadata-update method or a folder-tree navigation callback. Tags and metadata are therefore preserved and searchable where supported, while in-place metadata editing and a dedicated folder tree require a separate admin UI extension and are not claimed as implemented by this provider.

## Cloudflare resource target

The application configuration targets only the existing resources explicitly designated for this project:

- Worker: `optikalbahari-emdashcms`
- D1: `optikalbahari-emdashcms`
- R2: `optikalbahari-emdashcms-media`
- KV: `optikalbahari-emdash-session`

The resource bindings and IDs are defined in `cloudflare.config.ts`. No staging Worker or staging D1/R2/KV resources are part of this deployment plan.

## Build and deployment boundaries

- Pull requests target `dev` and use GitHub Actions for code validation.
- Cloudflare Workers Builds remains connected to `main` for production builds.
- Cloudflare Worker Previews are disabled. PRs must not deploy to the production Worker or use its data resources.
- EmDash migrations remain manual. Do not run migrations from pull-request validation or automatically during deployment.
- A production deployment or production database migration requires separate explicit authorization and a reviewed release plan.
