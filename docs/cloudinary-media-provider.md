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

Configure these values for local development and the staging Worker:

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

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

## Cloudflare Preview credentials

Set `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` as secret environment variables in the Cloudflare Worker Builds preview configuration for this repository. The staging deploy script forwards them to the Worker as runtime secrets without writing them into the repository. The provider remains registered but reports a clear configuration error until both values are present.

Preview D1 migrations run automatically against the isolated staging D1. The production Worker continues to use manual migrations and its existing database bindings.

Staging previews publish a workers.dev Preview URL. The `workersDev` and `previewUrls` settings are enabled only when `isPreview` is true; the production Worker settings are left unchanged.
