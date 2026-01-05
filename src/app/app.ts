import {Component} from '@angular/core';
import {Punch} from './components/punch/punch';
import {Header} from './components/header/header';
import {Sidebar} from './components/sidebar/sidebar';
import {WorktimeTable} from './components/worktime-table/worktime-table';
import {EmojiEndDay} from './components/emoji-end-day/emoji-end-day';
import {LogConfig} from './components/log-config/log-config';

@Component({
  selector: 'app-root',
  imports: [
    Punch,
    Header,
    Sidebar,
    WorktimeTable,
    EmojiEndDay,
    LogConfig
  ],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
