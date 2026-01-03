import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class WorktimeCalculator {

  computeTimeWorked(startTime: number, endTime: number, pausedTime: number): number {
    let timeWorked = endTime - startTime - pausedTime;

    return timeWorked;
  }
}
