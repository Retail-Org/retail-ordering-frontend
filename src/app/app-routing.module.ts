import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { OrdersComponent } from './components/orders/orders.component';

import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [

  // Home page (public)
  { path: '', component: HomeComponent },

  // public routes
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // protected route (login required)
  {
    path: 'orders',
    component: OrdersComponent,
    canActivate: [AuthGuard]
  },

  // fallback
  { path: '**', redirectTo: '' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }