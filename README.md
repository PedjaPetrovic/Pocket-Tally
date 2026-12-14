# Pocket Tally — your first Android-friendly web app

This is a complete, free Progressive Web App (PWA) created with HTML, CSS and JavaScript.
You do not need Android Studio or a custom domain.

## Files

- `index.html` — the app's structure
- `styles.css` — the colors, sizes and mobile layout
- `app.js` — counting logic, saving, and buttons
- `manifest.webmanifest` — app name and home-screen icon settings
- `sw.js` — caches the files for offline use
- `icon-192.png` and `icon-512.png` — app icons

## Step 1 — Open the project on Windows

1. Install Visual Studio Code: https://code.visualstudio.com/
2. Extract the ZIP file to a folder such as `Documents\\PocketTally`.
3. In VS Code, choose **File > Open Folder** and choose the extracted `pocket-tally` folder.
4. Go to Extensions (four-square icon), search for **Live Server** (by Ritwick Dey), and install it.
5. Right-click `index.html` and choose **Open with Live Server**.
6. Your web browser should open a local address such as `http://127.0.0.1:5500/index.html`.
7. Click +1, -1 and Reset. Refresh the page to verify that the count stays saved.

Important: Use Live Server or another local web server. Double-clicking index.html uses a `file://` address that does not support reliable PWA testing.

## Step 2 — Publish for free with GitHub Pages

1. Create or sign in to an account at https://github.com/.
2. Create a new **Public** repository named `tally-counter`.
3. In the repository, choose **Add file > Upload files**.
4. Upload the **7 app files** directly into the repository root:
   index.html, styles.css, app.js, manifest.webmanifest, sw.js, icon-192.png, icon-512.png.
   (README.md is optional.)
5. Commit the changes.
6. Choose **Settings > Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, and save.
8. Once Pages reports that the site is live, visit `https://YOUR_USERNAME.github.io/tally-counter/`.

Note: Files in a public GitHub repository are publicly visible. Your personal counter value is not uploaded; it is stored in your browser on your device.

## Step 3 — Install on your Android phone

1. Open the published HTTPS link in **Google Chrome** on your Android phone.
2. Tap the three-dot menu.
3. Choose **Install app** or **Add to Home screen** (label may vary).
4. Confirm. Launch **Pocket Tally** from your home screen.
5. After the app has loaded successfully and cached its files, it can run offline.

The count is stored with `localStorage` for this app and this browser on that device. Clearing app/site storage, uninstalling, or switching devices can erase it; there is no cloud backup.

## Editing the app

- `styles.css` — change the colors, font sizes or button layout.
- `app.js` — add features and change behavior.
- `index.html` — change labels and the interface.

When publishing changes that affect offline-cached files, increase the version in `sw.js`:
`const CACHE_NAME = "pocket-tally-v2";`
Then upload the changed files and reload the online website so the new service worker can cache the update.

## Limitations

- One counter, nonnegative values (0 to 999,999).
- Count stays on this browser/device only.
- The count won't persist if browser storage is unavailable.
- Device vibration depends on browser support.
- A first visit over HTTPS is necessary for phone installation and offline caching.
