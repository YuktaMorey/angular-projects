import { Routes } from '@angular/router';
import { WelcomeComponent } from './welcome/welcome.component';
import { HomeComponent } from './home/home.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { ServicesComponent } from './services/services.component';
import { GalleryComponent } from './gallery/gallery.component';
import { ContactusComponent } from './contactus/contactus.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { ApipractiseComponent } from './apipractise/apipractise.component';
import { ApipracComponent } from './apiprac/apiprac.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
    {path:"",component:WelcomeComponent}, // Index Default route 
    {path:"home",component:HomeComponent},
    {path:"aboutus",component:AboutusComponent},
    {path:"services",component:ServicesComponent},
    {path:"gallery",component:GalleryComponent},
    {path:"contactus",component:ContactusComponent},
    {path:"api",component:ApipractiseComponent},
    {path:"apiprac",component:ApipracComponent},
    {path:'login',component:LoginComponent},
    {path:'dashboard',component:DashboardComponent},
    {path:"**",component:NotfoundComponent} // Wildcard route for a 404 page
];
