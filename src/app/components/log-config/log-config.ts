import {Component, OnInit, signal} from '@angular/core';
import {WorktimeSheets} from '../../services/worktime-sheets';

@Component({
  selector: 'app-log-config',
  imports: [],
  templateUrl: './log-config.html',
  styleUrl: './log-config.css',
})
export class LogConfig implements OnInit {
  log = signal('');
  content = signal('');

  constructor(private fs: WorktimeSheets) {}

  async ngOnInit() {
    await this.fs.init();
  }

  async pick() {
    await this.fs.pickFile();
  }

  async write() {
    const now = new Date().toISOString();
    await this.fs.append(`${now} | start: 09:00 | stop: 17:00 | pause: 00:30`);
  }

  async read() {
    this.content.set(await this.fs.read());
  }

  hasFile() {
    return this.fs.hasFile();
  }
}
