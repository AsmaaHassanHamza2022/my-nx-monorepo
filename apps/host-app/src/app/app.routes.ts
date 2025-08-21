import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: 'remote',
    loadChildren: () => loadRemoteModule('remote-app', './routes').then(m => m.appRoutes)
    // loadComponent:()=> loadRemoteModule('remote-app','./component').then((c)=>c.AppComponet)
  },
  // {
  //   path: '',
  //   redirectTo: '/remote',
  //   pathMatch: 'full'
  // }
];