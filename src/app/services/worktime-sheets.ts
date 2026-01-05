import { Injectable } from '@angular/core';
import {loadHandle, saveHandle} from '../model/idb-utils.ts';

@Injectable({
  providedIn: 'root',
})
export class WorktimeSheets {
  private handle: FileSystemFileHandle | null = null;

  async init() {
    this.handle = await loadHandle();
  }

  async pickFile() {
    this.handle = await (window as any).showSaveFilePicker({
      suggestedName: 'work-log.txt',
      types: [{ accept: { 'text/plain': ['.txt'] } }]
    });

    await saveHandle(this.handle);
  }

  async append(text: string) {
    if (!this.handle) throw new Error('No file selected');

    const file = await this.handle.getFile();
    const size = file.size;

    const writable = await this.handle.createWritable({ keepExistingData: true });
    await writable.seek(size);
    await writable.write(text + '\n');
    await writable.close();
  }

  async read(): Promise<string> {
    if (!this.handle) throw new Error('No file selected');

    const file = await this.handle.getFile();
    return await file.text();
  }

  hasFile() {
    return this.handle !== null;
  }
}
