import { Component, Input } from '@angular/core';
import { WorktimeEntries  } from '../../services/worktime-entries';
import { DatePipe } from '@angular/common';
import {formatElapsed} from '../../model/date-utils';

@Component({
  selector: 'app-worktime-table',
  imports: [DatePipe],
  templateUrl: './worktime-table.html',
  styleUrl: './worktime-table.css',
})
export class WorktimeTable {

  @Input()
  worktimeEntries: WorktimeEntries | null = null;

  constructor(worktimeEntries: WorktimeEntries) {
    this.worktimeEntries = worktimeEntries;
  }

  protected readonly formatElapsed = formatElapsed;
}
