import { Injectable } from '@angular/core';
import { WorktimeData } from '../model/worktime-data';

@Injectable({
  providedIn: 'root',
})
export class WorktimeEntries {
  private worktimeEntries: WorktimeData[] = [];

  add(worktimeData: WorktimeData): void {
    this.worktimeEntries.push(worktimeData);
  }

  [Symbol.iterator](): Iterator<WorktimeData> {
    return this.worktimeEntries[Symbol.iterator]();
  }
}
