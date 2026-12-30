import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { LoadingSpinner } from '../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-seller-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LoadingSpinner],
  templateUrl: './seller-layout.html',
  styleUrl: './seller-layout.scss'
})
export class SellerLayout {
  readonly authService = inject(AuthService);
  readonly user = computed(() => this.authService.currentUser());
  logout() { this.authService.logout(); }
}
