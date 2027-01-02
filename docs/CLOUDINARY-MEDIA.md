# Cloudinary Media Workspace and Editor Integration

## Purpose

Cloudinary is the external media source for Optikal Bahari. Editors should be able to find and change images while writing, without opening the separate Cloudinary workspace in another tab.

The integration has two surfaces:

- The EmDash editor uses the existing Cloudinary media provider through the standard media picker. The provider supports browse, search, upload, and configured deletion.
- The Cloudinary workspace provides library administration, bulk selection, folder/tag filtering, metadata editing, and related-asset collections.

Google Reviews media remains excluded from the general Cloudinary workspace and continues to be managed from the dedicated Google Reviews area.

## Inserting and changing an image while editing

1. Open a post or page in EmDash.
2. In a Portable Text field, use the editor's insert-block menu and choose **Cloudinary Image**.
3. The image field opens the EmDash media picker. Choose an existing Cloudinary asset or upload a new image through the Cloudinary source.
4. Add alternative text and an optional caption.
5. To replace an image later, edit the Cloudinary Image block and choose a different asset in the same media picker. To remove it from the article, remove the block in the editor. These content edits remain part of the normal EmDash draft/save workflow.
6. Save the article or page as usual.

The media picker is part of the editor flow, so editors do not need to open the Cloudinary workspace in another tab for routine image selection. The picker searches the connected Cloudinary provider and supports the provider query syntax: `folder:folder/path` to narrow by folder and `tag:tag-name` to find tagged assets, including `tag:collection-name` for curated collections. Uploads made from the picker go directly to the existing Cloudinary account.

Removing a Cloudinary Image block removes that image from the article only. It does not delete the original Cloudinary asset. Replacing the selected image updates the block's media reference while keeping the article's draft/save workflow unchanged.

The custom block renderer delivers responsive Cloudinary URLs using automatic format and quality selection and width-specific variants. The block stores the selected image URL plus its alt text and caption. It does not duplicate the image into EmDash's native R2 media storage.

The existing standard EmDash image field remains available. The custom block is an additional focused path for inserting an image with an inline caption from the Cloudinary source.

## Workspace

Open **Admin → Media Tools → Cloudinary**.

- **All images**: browse the Cloudinary image library.
- **Folders**: browse the existing Cloudinary asset-folder hierarchy and create a folder.
- **Collections**: browse curated collections represented by collection-<slug> tags.
- **Tags**: browse other existing tags.
- **Recently uploaded**: shows assets created within the last 30 days, newest first.

Use the grid or table layout. Grid cards use a larger 320 × 240 WebP thumbnail at quality 35, tuned for a more legible preview and an approximate 15–20 KB target. Table rows use a smaller 120 × 90 WebP thumbnail at quality 25, targeting approximately 10 KB. Actual bytes vary with image content and Cloudinary encoding, so these are optimization targets rather than hard size ceilings. Clicking a thumbnail opens the full image in an in-page preview modal. The table shows thumbnail, filename, public ID, folder, dimensions, format, file size, upload date, tags, and a three-dot actions menu. The table view also lets editors choose 10, 25, 50, or 100 visible rows from the currently loaded result set.

The gallery loads 48 assets at a time and uses Cloudinary cursor pagination. Search and folder, tag, collection, and structured-metadata filters are applied on the server. Tag and collection filters are separate controls. The Folders and Tags navigation tabs no longer expand redundant lists beneath the tabs; use the filter controls to choose a specific folder, tag, or collection. Google Reviews assets are excluded by the shared Cloudinary search expression.

## Asset management

Each asset card and table row exposes the same three-dot actions menu:

- **Edit details**: display name, asset folder, tags, alternative text, and caption.
- **Related assets**: inspect related assets and remove an individual relationship.
- **Delete asset**: permanently delete the selected Cloudinary asset after confirmation.

The edit form changes Cloudinary metadata and folder placement without changing the asset's immutable asset ID. Existing contextual metadata keys are preserved when alt text or captions are updated. Deleting an asset is permanent and should be used only when the asset is no longer needed anywhere.

## Collections

A collection combines two Cloudinary-native organizational mechanisms:

1. A collection-<slug> tag on every selected asset, which makes the group searchable and filterable as a curated collection.
2. Cloudinary related-asset links, anchored on the first selected asset, which preserve explicit relationships between the assets.

To create a collection, select at least two images on the current result page, enter a collection name, and choose **Create collection**. The action applies the collection tag to each selected asset and creates related-asset links in batches of up to ten. These Cloudinary administration routes use the EmDash plugin-management permission, rather than content-write permission, because they manage external media assets rather than EmDash content records.

Cloudinary related-asset links are bidirectional. Removing a relationship from the Related dialog removes the link from both assets. Removing a collection tag from an asset is available through Edit details.

## API and security

The native plugin calls Cloudinary's Admin API from the existing EmDash Worker using the existing CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET Worker secrets. Credentials are never returned to the browser. All plugin routes remain private and use the existing EmDash admin authentication and request protections.

No new Worker, binding, database, storage bucket, token, or infrastructure dependency is introduced.

## Operational notes

- Cloudinary asset deletion is irreversible from this workspace. Confirm an asset is unused before deleting it.
- Cloudinary Admin API operations are rate-limited. Avoid bulk edits across very large selections.
- Folder creation and asset-folder changes operate on Cloudinary's asset-folder hierarchy.
- Collection creation only affects the selected assets on the currently loaded page.
- The Google Reviews folder remains protected from the general Cloudinary workspace.
