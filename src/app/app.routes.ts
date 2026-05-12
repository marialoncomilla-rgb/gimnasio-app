import { Routes } from '@angular/router';

import { Login } from './components/login/login';
import { Home } from './components/home/home';
import { Formulario } from './components/formulario/formulario';
import { Inscritos } from './components/inscritos/inscritos';
import { About } from './components/about/about';

export const routes: Routes = [

  { path: '', component: Login },

  { path: 'home', component: Home },

  { path: 'formulario', component: Formulario },

  { path: 'inscritos', component: Inscritos },

  { path: 'about', component: About }

];