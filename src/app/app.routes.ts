import { Routes } from '@angular/router';
import { UserList } from './components/user-list/user-list';
import { UserForm } from './components/user-form/user-form';
import { Feriados } from './components/feriados/feriados';

export const routes: Routes = [
  { path: 'feriados', component: Feriados },
  { path: '', component: UserList },
  { path: 'add', component: UserForm },
  { path: 'edit/:id', component: UserForm },
  { path: '**', redirectTo: '' }
];
