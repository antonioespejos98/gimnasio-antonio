// Keep the same browser keys and IndexedDB database as previous mobile versions.
// The desktop preload, when present, continues to save directly to its data file.
const managerStorage = {
  getItem(key) {
    return window.managerDesktop ? window.managerDesktop.readKey(key) : localStorage.getItem(key);
  },
  setItem(key, value) {
    if (window.managerDesktop) window.managerDesktop.writeKey(key, String(value));
    else localStorage.setItem(key, String(value));
  }
};
