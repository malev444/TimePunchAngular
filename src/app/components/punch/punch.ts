import {Component, EventEmitter, Input, Output} from '@angular/core';
import {AsyncPipe, DatePipe} from '@angular/common';
import {Stopwatch} from '../../model/stopwatch';
import {WorktimeCalculator} from '../../services/worktime-calculator';
import {WorktimeEntries} from '../../services/worktime-entries';
import {WorktimeData} from '../../model/worktime-data';
import {formatElapsed} from '../../model/date-utils';
import {WorkdayState} from '../../services/workday-state';
import {interval, map, Observable, startWith, Subject, switchMap} from 'rxjs';

@Component({
  selector: 'app-punch',
  imports: [AsyncPipe, DatePipe],
  templateUrl: './punch.html',
  styleUrl: './punch.css',
})
export class Punch {

  private _timeElapsed: Stopwatch;
  private _pausedTime: Stopwatch;
  private _resetPauseTime$ = new Subject<void>();

  @Input()
  startTime!: number | null;

  @Input()
  endTime!: number | null;

  @Input()
  workedTime!: number | null;

  @Input()
  pausedTimeStr$!: Observable<string>;

  @Output() onEndDay = new EventEmitter<void>();

  constructor(private readonly worktimeCalc: WorktimeCalculator,
              private readonly worktimeEntries: WorktimeEntries,
              public readonly workdayState: WorkdayState) {
    this._timeElapsed = new Stopwatch();
    this._pausedTime = new Stopwatch();

    this.reset();
    this.initializePausedTimeObservable();
  }

  start() {
    this.reset();

    this.startTime = Date.now();
    this._timeElapsed.start();
    this.workdayState.startDay();
  }

  stop() {
    if (this.workdayState.isStarted && this.startTime !== null) {
      this._timeElapsed.stop();
      this.endTime = this.startTime + this._timeElapsed.getTime();

      this.workedTime = this.worktimeCalc.computeTimeWorked(
        this.startTime, this.endTime, this._pausedTime.getTime());
      this.addNewEntry();

      if (this.workdayState.isPaused) {
        this.togglePause();
      }

      this._resetPauseTime$.next();
      this.workdayState.endDay();
      this.onEndDay.emit();
    }
  }

  togglePause() {
    if (this.workdayState.isPaused) {
      this._pausedTime.stop();
    } else {
      this._pausedTime.start();
    }

    this.workdayState.togglePaused();
  }

  private initializePausedTimeObservable() {
    this.pausedTimeStr$ = this._resetPauseTime$.pipe(
      startWith(void 0),
      switchMap(() =>
        interval(1000).pipe(
          startWith(0),
          map(() => this._pausedTime.getTime()),
          map(ms => formatElapsed(ms))
        )
      )
    );
  }

  private addNewEntry() {
    if (this.startTime !== null && this.endTime !== null && this.workedTime !== null) {
      let entry: WorktimeData = {
        date: this.startTime,
        startTime: this.startTime,
        endTime: this.endTime,
        pausedTime: this._pausedTime.getTime(),
        totalWorkHours: this.workedTime,
      }
      this.worktimeEntries.add(entry);
    }
  }

  private reset() {
    this._timeElapsed.reset();
    this.startTime = null;
    this.endTime = null;
    this._pausedTime.reset();
    this._resetPauseTime$.next();
    this.workedTime = null;
  }
}
