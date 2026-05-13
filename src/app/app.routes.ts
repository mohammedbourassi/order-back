import { Routes } from '@angular/router';
import { App } from './app';
import { AppLayoutComponent } from './layout/app-layout.component/app-layout.component';
import { DashboardComponent } from './features/client/pages/dashboard.component/dashboard.component';
import { OrderDetailsComponent } from './features/client/pages/order-details.component/order-details.component';
import { RequestsComponent } from './features/freelancer/pages/requests.component/requests.component';
import { RequestDetailComponent } from './features/freelancer/pages/request-detail.component/request-detail.component';
import { CartComponent } from './features/client/pages/cart.component/cart.component';
import { AdminDashboardComponent } from './features/admin/pages/admin-dashboard.component/admin-dashboard.component';
import { AdminItemDetailsComponent } from './features/admin/pages/admin-item-details.component/admin-item-details.component';

export const routes: Routes = [
    {
        path: '',
        component: AppLayoutComponent,
        children: [
            {
                path: 'dashboard',
                component: DashboardComponent
            },
            {
                path: 'order/:id',
                component: OrderDetailsComponent
            },
            {
                path: 'requests',
                component: RequestsComponent
            },
            {
                path: 'requests/:id',
                component: RequestDetailComponent
            },
            {
                path: 'cart',
                component: CartComponent
            },
            {
                path: 'admin/dashboard',
                component: AdminDashboardComponent
            },
            {
                path: 'admin/dashboard/order/:id',
                component: AdminItemDetailsComponent
            }
        ],
    }
];
