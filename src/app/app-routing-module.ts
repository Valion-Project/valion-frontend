import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Login} from "./security/pages/login/login";
import {noTokenGuard} from "./security/guards/no-token-guard";
import {PageNotFound} from "./shared/pages/page-not-found/page-not-found";
import {HomePrincipal} from "./core/pages/home/home-principal/home-principal";
import {SelectionContext} from "./security/pages/selection-context/selection-context";
import {selectionContextTokenGuard} from "./security/guards/selection-context-token-guard";
import {homeTokenGuard} from "./core/guards/home-token-guard";
import {Redirect} from "./security/pages/redirect/redirect";
import { WalletComponent } from './pages/wallet/wallet';
import { ClientLayout } from './pages/client-layout/client-layout';
import {homeDefaultRedirectGuard} from "./core/guards/home-default-redirect-guard";
import {HomeRedirection} from "./core/pages/home-redirection/home-redirection";
import {correctRoleGuard} from "./core/guards/correct-role-guard";
import {ProfilePrincipal} from "./core/pages/profile/profile-principal/profile-principal";
import {ForgotPassword} from "./security/pages/forgot-password/forgot-password";
import {Register} from "./security/pages/register/register";
import {VerifyAccount} from "./security/pages/verify-account/verify-account";
import {EventsOperator} from "./operator/pages/events-operator/events-operator";
import {permissionGuard} from "./core/guards/permission-guard";
import {operatorRoleGuard} from "./operator/guards/operator-role-guard";
import {EventsClient} from "./client/pages/events-client/events-client";
import {clientRoleGuard} from "./client/guards/client-role-guard";
import { Explore } from './pages/explore/explore';
import {OnboardingSession} from "./operator/pages/onboarding-session/onboarding-session";
import {OnboardingClient} from "./onboarding/pages/onboarding-client/onboarding-client";
import {CompleteProfile} from "./onboarding/pages/complete-profile/complete-profile";
import {SearchClient} from "./operator/pages/search-client/search-client";

const routes: Routes = [
  { path: 'login', component: Login, canActivate: [noTokenGuard] },
  { path: 'register', component: Register, canActivate: [noTokenGuard] },
  { path: 'account-verification/:token', component: VerifyAccount, canActivate: [noTokenGuard] },
  { path: 'forgot-password', component: ForgotPassword, canActivate: [noTokenGuard] },

  { path: 'client', component: ClientLayout,
    children: [
      { path: 'wallet', component: WalletComponent },
      { path: 'explorar', component: Explore },
      { path: '', redirectTo: 'wallet', pathMatch: 'full' },
    ]
  },

  { path: 'selection-context', component: SelectionContext, canActivate: [selectionContextTokenGuard] },

  { path: 'redirect/:token', component: Redirect, canActivate: [noTokenGuard] },

  { path: 'onboarding/:id', component: OnboardingClient, canActivate: [noTokenGuard] },
  { path: 'complete-profile/:token', component: CompleteProfile, canActivate: [noTokenGuard] },

  {
    path: 'home/:role',
    component: HomePrincipal,
    canActivate: [homeTokenGuard],
    children: [
      { path: '', pathMatch: 'full', component: HomeRedirection, canActivate: [homeDefaultRedirectGuard] },
      { path: 'profile', component: ProfilePrincipal, canActivate: [correctRoleGuard] },

      //Client
      { path: 'events-client', component: EventsClient, canActivate: [correctRoleGuard, clientRoleGuard] },

      //Operator
      { path: 'events-operator', component: EventsOperator, canActivate: [correctRoleGuard, operatorRoleGuard, permissionGuard], data: { permissions: [ 'EVENTS_OPERATOR'] } },
      { path: 'onboarding-session', component: OnboardingSession, canActivate: [correctRoleGuard, operatorRoleGuard], data: { permissions: [ 'ONBOARDING_CLIENT'] } },
      //TODO poner sus respectivos permisos
      { path: 'search-client', component: SearchClient, canActivate: [correctRoleGuard, operatorRoleGuard] },
    ]
  },

  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', component: PageNotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
