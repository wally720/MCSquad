# Update launcher backgrounds

Upload JPG, JPEG, PNG or WebP images directly to `gs://launcher-2f69b.firebasestorage.app/launcher/prod/backgrounds/`. No manifest or launcher release is needed. The folder is relative to `REMOTE_DISTRO_URL` in `app/assets/js/distromanager.js`.

Use any filenames. Replace an object to update its image, or delete it to retire it. Nested folders are ignored. The launcher needs anonymous listing and image reads; it does not need write access.

The launcher picks one random local image per launch. No timer changes it during the session. After startup it checks the folder once during idle time, follows all result pages and downloads only new or changed versions. Restart after the sync finishes to pick from the updated collection. Retired images are removed then, so the current image stays available until exit.

A failed sync preserves the last complete playlist. An empty folder or missing cache selects the three bundled images (`0.jpg`, `1.jpg`, `2.jpg`).

Keep `0.jpg`, `1.jpg` and `2.jpg` in `app/assets/images/backgrounds/`. Other local images are not packaged.

The bucket and prefix come from the distribution URL. Listing and versioned reads use the Google Cloud Storage JSON API. A provider with a different API needs a compatible endpoint or a change to the storage client.
