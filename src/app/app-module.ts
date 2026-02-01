import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './security/pages/login/login';
import {provideHttpClient} from "@angular/common/http";
import {MatToolbarModule} from "@angular/material/toolbar";
import {ErrorSnackBar} from "./shared/pages/error-snack-bar/error-snack-bar";
import {MatButtonModule} from "@angular/material/button";
import {MatSnackBarModule} from "@angular/material/snack-bar";
import {PageNotFound} from "./shared/pages/page-not-found/page-not-found";
import {MatFormFieldModule} from "@angular/material/form-field";
import {FormsModule} from "@angular/forms";
import {MatInputModule} from "@angular/material/input";
import { HomePrincipal } from './core/pages/home/home-principal/home-principal';
import { HomeSuperadmin } from './core/pages/home/home-superadmin/home-superadmin';
import { HomeAdmin } from './core/pages/home/home-admin/home-admin';
import { HomeBranch } from './core/pages/home/home-branch/home-branch';
import { HomeClient } from './core/pages/home/home-client/home-client';

@NgModule({
  declarations: [
    App,
    Login,
    ErrorSnackBar,
    PageNotFound,
    HomePrincipal,
    HomeSuperadmin,
    HomeAdmin,
    HomeBranch,
    HomeClient
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatToolbarModule,
    MatButtonModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
  ],
  bootstrap: [App]
})
export class AppModule { }
