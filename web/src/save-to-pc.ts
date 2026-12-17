// "Save to PC" in the app's menus.
//
// The app's right-click menus replace the browser's, so "Save image as" is out of
// reach unless Shift is held (context-menu.ts). This is the menus' own: a link to the
// file with ?download=1, which the server answers as an attachment named for the item
// (backend api/download_name.go). A link rather than a fetch into the page, because a
// library video can be gigabytes and the browser saves a link as it arrives; and the
// name is left to the server, which knows the file's type.

/** Saves the file at a download URL (api.downloadURL, api.galleryDownloadURL). name
    is for a URL the server does not name, such as a studio preview's. */
export function saveToPC(url: string, name = ""): void {
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.rel = "noopener";
  a.click();
}
