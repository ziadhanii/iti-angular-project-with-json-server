import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { LoadingSpinner } from '../../shared/components/loading-spinner/loading-spinner';

@Component({
  selector: 'app-admin-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LoadingSpinner],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss'
})
export class AdminLayout {
  readonly authService = inject(AuthService);
  readonly sidebarCollapsed = signal(false);

  readonly user = this.authService.currentUser;
  toggleSidebar() { this.sidebarCollapsed.update((collapsed) => !collapsed); }
  logout() { this.authService.logout(); }
}
