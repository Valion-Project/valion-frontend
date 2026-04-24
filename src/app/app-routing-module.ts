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
import {OnboardingSession} from "./operator/pages/onboarding-session/onboarding-session";
import {OnboardingClient} from "./onboarding/pages/onboarding-client/onboarding-client";
import {CompleteProfile} from "./onboarding/pages/complete-profile/complete-profile";
import {SearchClient} from "./operator/pages/search-client/search-client";
import {InfoClient} from "./operator/pages/info-client/info-client";
import {ClientLayout} from "./pages/client-layout/client-layout";
import {WalletComponent} from "./pages/wallet/wallet";
import {AssociatedStores} from "./client/pages/associated-stores/associated-stores";
import {StoreDetail} from "./client/pages/store-detail/store-detail";
import {storeIdExistsGuard} from "./client/guards/store-id-exists-guard";
import {MyWallet} from "./client/pages/my-wallet/my-wallet";
import {CardDetail} from "./client/pages/card-detail/card-detail";
import {cardIdExistsGuard} from "./client/guards/card-id-exists-guard";

const routes: Routes = [
  { path: 'login', component: Login, canActivate: [noTokenGuard] },
  { path: 'register', component: Register, canActivate: [noTokenGuard] },
  { path: 'account-verification/:token', component: VerifyAccount, canActivate: [noTokenGuard] },
  { path: 'forgot-password', component: ForgotPassword, canActivate: [noTokenGuard] },

  { path: 'selection-context', component: SelectionContext, canActivate: [selectionContextTokenGuard] },

  { path: 'redirect/:token', component: Redirect, canActivate: [noTokenGuard] },

  { path: 'onboarding/:id', component: OnboardingClient, canActivate: [noTokenGuard] },
  { path: 'complete-profile/:token', component: CompleteProfile, canActivate: [noTokenGuard] },

  //Borrar
  { path: 'client', component: ClientLayout,
    children: [
      { path: 'wallet', component: WalletComponent },
      { path: '', redirectTo: 'wallet', pathMatch: 'full' },
    ]
  },

  {
    path: 'home/:role',
    component: HomePrincipal,
    canActivate: [homeTokenGuard],
    children: [
      { path: '', pathMatch: 'full', component: HomeRedirection, canActivate: [homeDefaultRedirectGuard] },
      { path: 'profile', component: ProfilePrincipal, canActivate: [correctRoleGuard] },

      //Client
      { path: 'events-client', component: EventsClient, canActivate: [correctRoleGuard, clientRoleGuard] },
      { path: 'associated-stores', component: AssociatedStores, canActivate: [correctRoleGuard, clientRoleGuard] },
      { path: 'store-detail/:id', component: StoreDetail, canActivate: [correctRoleGuard, clientRoleGuard, storeIdExistsGuard] },
      { path: 'my-wallet', component: MyWallet, canActivate: [correctRoleGuard, clientRoleGuard] },
      { path: 'card-detail/:id', component: CardDetail, canActivate: [correctRoleGuard, clientRoleGuard, cardIdExistsGuard] },

      //Operator
      { path: 'events-operator', component: EventsOperator, canActivate: [correctRoleGuard, operatorRoleGuard, permissionGuard], data: { permissions: [ 'EVENTS_OPERATOR'] } },
      { path: 'onboarding-session', component: OnboardingSession, canActivate: [correctRoleGuard, operatorRoleGuard, permissionGuard], data: { permissions: [ 'ONBOARDING_CLIENT'] } },
      { path: 'search-client', component: SearchClient, canActivate: [correctRoleGuard, operatorRoleGuard, permissionGuard], data: { permissions: [ 'SEARCH_CLIENT'] } },
      { path: 'info-client/:clientId', component: InfoClient, canActivate: [correctRoleGuard, operatorRoleGuard, permissionGuard], data: { permissions: [ 'MANAGE_BENEFITS'] } },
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
