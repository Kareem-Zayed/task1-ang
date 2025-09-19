import { Routes } from '@angular/router';
import { Start } from './components/start/start';
import { About } from './components/about/about';
import { Portfolio } from './components/portfolio/portfolio';
import { Contact } from './components/contact/contact';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
    {path:'', component:Start, title:"start Web Page"},
    {path:'start', component:Start, title:"start Web Page"},
    {path:'about', component:About, title:"about Web Page"},
    {path:'portfolio', component:Portfolio, title:"portfolio Web Page"},
    {path:'contact', component:Contact, title:"contact Web Page"},
    {path:'**', component:NotFound, title:"notFound page"},


];
