import {Component} from '@angular/core';

@Component({
  selector: 'app-emoji-end-day',
  imports: [],
  templateUrl: './emoji-end-day.html',
  styleUrl: './emoji-end-day.css',
})
export class EmojiEndDay {

  showEmojiOverlay: boolean = false;

  onEndDay() {
    this.showEmojiOverlay = true;

    setTimeout(() => {
      this.showEmojiOverlay = false;
    }, 2500);
  }
}
