export class Stopwatch {
  private startTime = 0;
  private elapsed = 0;
  private running = false;

  start() {
    if (!this.running) {
      this.running = true;
      this.startTime = performance.now() - this.elapsed;
    }
  }

  stop() {
    if (this.running) {
      this.running = false;
      this.elapsed = performance.now() - this.startTime;
    }
  }

  reset() {
    this.running = false;
    this.elapsed = 0;
  }

  getTime(): number {
    return this.running
      ? performance.now() - this.startTime
      : this.elapsed;
  }
}
