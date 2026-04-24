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
import { HomeOperator } from './core/pages/home/home-operator/home-operator';
import { HomeClient } from './core/pages/home/home-client/home-client';
import { SelectionContext } from './security/pages/selection-context/selection-context';
import {MatCardModule} from "@angular/material/card";
import { Redirect } from './security/pages/redirect/redirect';
import {MatProgressSpinner} from "@angular/material/progress-spinner";
import { HomeRedirection } from './core/pages/home-redirection/home-redirection';
import { ProfilePrincipal } from './core/pages/profile/profile-principal/profile-principal';
import { ProfileClient } from './core/pages/profile/profile-client/profile-client';
import { ProfileOperator } from './core/pages/profile/profile-operator/profile-operator';
import {MatIcon} from "@angular/material/icon";
import {MatMenuModule} from "@angular/material/menu";
import {MatListModule} from "@angular/material/list";
import {MatTabsModule} from "@angular/material/tabs";
import { ForgotPassword } from './security/pages/forgot-password/forgot-password';
import {MatStepperModule} from "@angular/material/stepper";
import {MatCheckbox} from "@angular/material/checkbox";
import { Register } from './security/pages/register/register';
import { VerifyAccount } from './security/pages/verify-account/verify-account';
import {CreateClientDialog} from "./core/dialogs/create-client-dialog/create-client-dialog";
import { EventsOperator } from './operator/pages/events-operator/events-operator';
import { EventsClient } from './client/pages/events-client/events-client';
import {MatTableModule} from "@angular/material/table";
import {MatDialogModule} from "@angular/material/dialog";
import { OnboardingSession } from './operator/pages/onboarding-session/onboarding-session';
import {MatSelectModule} from "@angular/material/select";
import { OnboardingClient } from './onboarding/pages/onboarding-client/onboarding-client';
import { CompleteProfile } from './onboarding/pages/complete-profile/complete-profile';
import { SearchClient } from './operator/pages/search-client/search-client';
import { PersonalQrDialog } from './client/dialogs/personal-qr-dialog/personal-qr-dialog';
import { InfoClient } from './operator/pages/info-client/info-client';
import {MatButtonToggleModule} from "@angular/material/button-toggle";
import { AssociatedStores } from './client/pages/associated-stores/associated-stores';
import {MatChipsModule} from "@angular/material/chips";
import { StoreDetail } from './client/pages/store-detail/store-detail';
import { MyWallet } from './client/pages/my-wallet/my-wallet';
import { CardDetail } from './client/pages/card-detail/card-detail';
import {MatProgressBar} from "@angular/material/progress-bar";

@NgModule({
  declarations: [
    App,
    Login,
    ErrorSnackBar,
    PageNotFound,
    HomePrincipal,
    HomeOperator,
    HomeClient,
    SelectionContext,
    Redirect,
    HomeRedirection,
    ProfilePrincipal,
    ProfileClient,
    ProfileOperator,
    ForgotPassword,
    Register,
    VerifyAccount,
    CreateClientDialog,
    EventsOperator,
    EventsClient,
    OnboardingSession,
    OnboardingClient,
    CompleteProfile,
    SearchClient,
    PersonalQrDialog,
    InfoClient,
    AssociatedStores,
    StoreDetail,
    MyWallet,
    CardDetail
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
    MatCardModule,
    MatProgressSpinner,
    MatIcon,
    MatMenuModule,
    MatListModule,
    MatTabsModule,
    MatStepperModule,
    MatCheckbox,
    MatTableModule,
    MatDialogModule,
    MatSelectModule,
    MatButtonToggleModule,
    MatChipsModule,
    MatProgressBar
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
  ],
  bootstrap: [App]
})
export class AppModule { }
