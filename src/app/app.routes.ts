import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { PricingComponent } from './pages/pricing/pricing.component';

export const routes: Routes = [
  // ✅ Home
  { path: '', component: HomeComponent },

  // ✅ Static Components (Not Lazy)
  { path: 'about-us', component: AboutUsComponent },
  { path: 'pricing', component: PricingComponent },

  // ✅ Lazy Loaded Routes
  {
    path: 'blog-list',
    loadComponent: () =>
      import('./pages/blog-list/blog-list.component').then(
        (m) => m.BlogListComponent
      ),
  },
  {
    path: 'blog-grid',
    loadComponent: () =>
      import('./pages/blog-grid/blog-grid.component').then(
        (m) => m.BlogGridComponent
      ),
  },
  {
    path: 'blog-details',
    loadComponent: () =>
      import('./pages/blog-details/blog-details.component').then(
        (m) => m.BlogDetailsComponent
      ),
  },
  {
    path: 'contact-us',
    loadComponent: () =>
      import('./pages/contact-us/contact-us.component').then(
        (m) => m.ContactUsComponent
      ),
  },

  // ✅ Authentication Pages
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then(
        (m) => m.LoginComponent
      ),
  },

  {
  path: 'register',
  loadComponent: () =>
    import('./pages/register/register.component').then((m) => m.RegisterComponent),
},


  // ✅ Redirect Unknown Routes → Home
  { path: '**', redirectTo: '' },
];







