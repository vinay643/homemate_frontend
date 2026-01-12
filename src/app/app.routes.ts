import { Routes } from '@angular/router';

import { Login } from './components/login/login';
import { Landing } from './components/landing/landing';
import { UserBooking } from './components/user-booking/user-booking';
import { AdminService } from './components/admin-service/admin-service';
import { AdminProvider } from './components/admin-provider/admin-provider';
import { AdminBookings } from './components/admin-bookings/admin-bookings';
import { Signup } from './components/signup/signup';
import { UserGuard } from './guards/user.guard';
import { AdminGuard } from './guards/admin.guard';
import { MyBookingsComponent } from './my-bookings/my-bookings';
import { ManageServicesComponent } from './manage-service/manage-service';
import { ManageProvidersComponent } from './manage-provider/manage-provider';


export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  {
  path: 'my-bookings',component:MyBookingsComponent
 
},
 { path: 'manage-providers', component: ManageProvidersComponent },
 { path: 'manage-services', component: ManageServicesComponent },

  { path: 'booking', component: UserBooking, canActivate: [UserGuard] },

  { path: 'add-service', component: AdminService, canActivate: [AdminGuard] },
  { path: 'add-provider', component: AdminProvider, canActivate: [AdminGuard] },
  { path: 'admin-bookings', component: AdminBookings, canActivate: [AdminGuard] }
];
