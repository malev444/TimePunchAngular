import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class WorkdayState {

  isStarted: boolean | undefined;
  isEnded: boolean | undefined;
  isPaused: boolean | undefined;

  isStartAvailable: boolean | undefined;
  isEndAvailable: boolean | undefined;
  isPauseAvailable: boolean | undefined;

  constructor() {
    this.resetDay()
  }

  startDay() {
    if (!this.isStarted) {
      this.isStarted = true;
      this.isEndAvailable = true;
      this.isPauseAvailable = true;
    }
  }

  togglePaused() {
    this.isPaused = !this.isPaused;
  }

  endDay() {
    if (this.isStarted) {
      this.resetDay();
    }
  }

  resetDay() {
    this.isStarted = false;
    this.isEnded = false;
    this.isPaused = false;

    this.isStartAvailable = true;
    this.isEndAvailable = false;
    this.isPauseAvailable = false;
  }
}
