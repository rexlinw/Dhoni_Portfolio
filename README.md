# MS Dhoni — The Legacy V2 (High-resolution image pack)

## First-time setup
1. Extract this ZIP into a new folder.
2. Open the folder in VS Code.
3. Double-click `download-images.bat` once. It downloads six original-resolution photographs into `assets/`.
   - If Windows blocks the batch file, open PowerShell in this folder and run:
     `powershell -ExecutionPolicy Bypass -File .\download-images.ps1`
4. Wait until it says Done.
5. Start Live Server on `index.html`.
6. If Live Server was already open, refresh the page with Ctrl+R.

The photographs are now stored locally in `assets/`, not hotlinked. You only need to run the downloader once.

## Image quality
The image pack includes source files up to 7,360 × 4,912 pixels. The website uses CSS `object-fit: cover` to crop them responsively without enlarging low-resolution thumbnails.

## Photo credits and reuse
Read `CREDITS.md`. The photos are available under different reuse terms. A school project or non-commercial use does not automatically remove attribution or share-alike requirements; retain the credits file.

## Run locally
Open `index.html` with VS Code Live Server. No npm install or build process is required.

## AWS hosting
Upload `index.html`, `styles.css`, `script.js`, `CREDITS.md`, and the entire `assets/` folder to a private S3 bucket. Serve it with CloudFront using Origin Access Control, with `index.html` as the default root object.


### Visual theme
The site uses a deep navy base with royal-blue accents and warm-gold highlights.
