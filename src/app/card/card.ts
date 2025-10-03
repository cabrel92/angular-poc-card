import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
  standalone: true
})
export class Card {
  @Input() title = '';
  @Input() imageUrl = '';
  @Input() content = '';
  @Input() username = ''
}
