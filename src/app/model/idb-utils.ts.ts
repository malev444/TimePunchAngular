export function saveHandle(handle: FileSystemFileHandle | null) {
  return new Promise<void>((resolve, reject) => {
    const request = indexedDB.open("worklog-db", 1);

    request.onupgradeneeded = () => {
      request.result.createObjectStore("handles");
    };

    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("handles", "readwrite");
      tx.objectStore("handles").put(handle, "file");
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    };
  });
}

export function loadHandle(): Promise<FileSystemFileHandle | null> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("worklog-db", 1);

    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("handles", "readonly");
      const getReq = tx.objectStore("handles").get("file");

      getReq.onsuccess = () => resolve(getReq.result ?? null);
      getReq.onerror = () => reject(getReq.error);
    };
  });
}
