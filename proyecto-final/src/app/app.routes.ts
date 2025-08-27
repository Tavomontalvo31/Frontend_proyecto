import { Routes } from '@angular/router';
import { LoginPageComponent } from './auth/login-page/login-page.component';
import { RegisterPageComponent } from './auth/register-page/register-page.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { RateFormPageComponent } from './rates/rate-form-page/rate-form-page.component';
import { RateResultsPageComponent } from './rates/rate-results-page.component';
import { RateResultsDocumentsPageComponent } from './rates/rate-results-documents-page.component';
import { AuthGuard } from './auth/auth.guard';


export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'login', component: LoginPageComponent },
    { path: 'register', component: RegisterPageComponent },
    { path: 'home', component: HomePageComponent },
    {
        path: 'rates',
        canActivateChild: [AuthGuard],
        children: [
            { path: '', component: RateFormPageComponent },
            { path: 'results', component: RateResultsPageComponent },
            { path: 'documents', component: RateResultsDocumentsPageComponent }
        ]
    }
];
