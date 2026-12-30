import { Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './star-rating.html',
  styleUrl: './star-rating.scss'
})
export class StarRating {
  readonly rating = input(0);
  readonly maxStars = input(5);
  readonly showCount = input(false);
  readonly count = input(0);

  readonly stars = computed<{ filled: boolean; half: boolean }[]>(() => {
    const rating = this.rating();
    return Array.from({ length: this.maxStars() }, (_, i) => ({
      filled: i < Math.floor(rating),
      half: i === Math.floor(rating) && rating % 1 >= 0.5
    }));
  });
}
