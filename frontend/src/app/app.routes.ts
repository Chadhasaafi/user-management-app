import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { UserListComponent } from './user-list/user-list.component';

export const routes: Routes = [
  { path: 'register', component: RegisterComponent },
  { path: 'user-list', component: UserListComponent },
  { path: '', redirectTo: '/register', pathMatch: 'full' }
];