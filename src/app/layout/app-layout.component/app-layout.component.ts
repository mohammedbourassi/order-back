import { ChangeDetectorRef, Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  LucideAngularModule,
  LayoutDashboard,
  BarChart3,
  ShoppingCart,
  Users,
  Mail,
  Settings,
  Bell,
  Search,
  Menu,
  ArrowDown,
  ArrowLeft
} from 'lucide-angular';

@Component({
  selector: 'app-app-layout.component',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    CommonModule,
    LucideAngularModule
  ],
  templateUrl: './app-layout.component.html',
  styleUrl: './app-layout.component.css',
})
export class AppLayoutComponent {

  constructor(public authService: AuthService, private cdr: ChangeDetectorRef, private router: Router) {}
   
  readonly LayoutDashboard = LayoutDashboard;
  readonly BarChart3 = BarChart3;
  readonly ShoppingCart = ShoppingCart;
  readonly Users = Users;
  readonly Mail = Mail;
  readonly Settings = Settings;
  readonly Bell = Bell;
  readonly Search = Search;
  readonly Menu = Menu;
  readonly ArrowDown = ArrowDown;
  readonly ArrowLeft = ArrowLeft;

  isSidebarCollapsed = false;

  activeItem = 'Dashboard';

  filteredMenuItems: any[] = [];

  menuItems = [
    {
      label: 'Order',
      icon: LayoutDashboard,
      route: '/dashboard',
      roles: ['ROLE_ADMIN', 'ROLE_FREELANCER', 'ROLE_CLIENT']
    },
    {
      label: 'Cart',
      icon: ShoppingCart,
      route: '/cart',
      roles: ['ROLE_ADMIN', 'ROLE_FREELANCER', 'ROLE_CLIENT']
    },
    {
      label: 'Requests',
      icon: ArrowDown,
      route: '/requests',
      roles: ['ROLE_ADMIN', 'ROLE_FREELANCER']
    },
    {
      label: 'Admin Dashboard',
      icon: BarChart3,
      route: '/admin/dashboard',
      roles: ['ROLE_ADMIN']
    },
    {
      label: 'Users',
      icon: Users,
      route: '/users',
      roles: ['hannahagh']
    },
    {
      label: 'Messages',
      icon: Mail,
      route: '/messages',
      roles: ['ROLE_ADMIN', 'ROLE_FREELANCER', 'ROLE_CLIENT']
    },
    {
      label: 'Settings',
      icon: Settings,
      route: '/settings',
      roles: ['ROLE_ADMIN', 'ROLE_FREELANCER', 'ROLE_CLIENT']
    }
  ];

  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  setActive(label: string): void {
    this.activeItem = label;
  }

  hasAccess(itemRoles: string[]): boolean {

    const userRoles = this.authService.currentUser?.roles || [];
    console.log(userRoles);
    return itemRoles.some(role => userRoles.includes(role));
  }

  ngOnInit() {
      this.authService.getMe().subscribe(user => {

      const userRoles = user.roles || [];

      this.filteredMenuItems = this.menuItems.filter(item =>
        item.roles.some(role => userRoles.includes(role))
      );

      this.cdr.detectChanges();

    });
  }






  navigationIndex = [
    {
      label: 'Orders',
      route: '/dashboard',
      tags: ['dashboard', 'home', 'overview', 'orders'],
      roles: ['ROLE_ADMIN', 'ROLE_FREELANCER', 'ROLE_CLIENT']
    },
    {
      label: 'Request',
      route: '/requests',
      tags: ['orders', 'cart', 'purchases', 'monthly earnings', 'my earnings'],
      roles: ['ROLE_ADMIN']
    },
    {
      label: 'Admin Dashboard',
      route: '/admin/dashboard',
      tags: ['admin', 'stats', 'analytics', 'company earnings'],
      roles: ['ROLE_ADMIN']
    },
    {
      label: 'Users',
      route: '/users',
      tags: ['users', 'people', 'accounts'],
      roles: ['ROLE_ADMIN']
    }
  ];
  searchText = '';
  filteredResults: any[] = [];
  showDropdown = false;

  onSearchChange(value: string): void {

    this.searchText = value.toLowerCase().trim();

    if (!this.searchText) {
      this.filteredResults = [];
      this.showDropdown = false;
      return;
    }

    const userRoles = this.authService.currentUser?.roles || [];

    this.filteredResults = this.navigationIndex.filter(item => {

      const hasAccess = item.roles.some(role =>
        userRoles.includes(role)
      );

      const matches =
        item.label.toLowerCase().includes(this.searchText) ||
        item.tags.some(tag => tag.includes(this.searchText));

      return hasAccess && matches;
    });

    this.showDropdown = this.filteredResults.length > 0;
  }

  goTo(route: string): void {
    this.router.navigate([route]);
    this.showDropdown = false;
    this.searchText = '';
  }
}
