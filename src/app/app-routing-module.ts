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
import { QrScaner } from './pages/qr-scanner/qr-scanner';
import { CashierLayout } from './pages/cashier-layout/cashier-layout';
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
import { Profile } from './pages/profile/profile';
import { Explore } from './pages/explore/explore';

const routes: Routes = [
  { path: 'login', component: Login, canActivate: [noTokenGuard] },
  { path: 'register', component: Register, canActivate: [noTokenGuard] },
  { path: 'account-verification/:token', component: VerifyAccount, canActivate: [noTokenGuard] },
  { path: 'forgot-password', component: ForgotPassword, canActivate: [noTokenGuard] },

  { path: 'client', component: ClientLayout,
    children: [
      { path: '', component: WalletComponent },
      { path: 'wallet', component: WalletComponent },
      { path: 'profile', component: Profile },
      { path: 'explorar', component: Explore },
    ]
  },
  { path: 'cashier', component: CashierLayout,
    children: [
      { path: '', component: QrScaner },
    ]
  },

  { path: 'selection-context', component: SelectionContext, canActivate: [selectionContextTokenGuard] },

  { path: 'redirect/:token', component: Redirect, canActivate: [noTokenGuard] },

  {
    path: 'home/:role',
    component: HomePrincipal,
    canActivate: [homeTokenGuard],
    children: [
      { path: '', pathMatch: 'full', component: HomeRedirection, canActivate: [homeDefaultRedirectGuard] },
      { path: 'profile', component: ProfilePrincipal, canActivate: [correctRoleGuard] },

      //Client
      { path: 'events-client', component: EventsClient, canActivate: [correctRoleGuard, clientRoleGuard, permissionGuard] },

      //Operator
      { path: 'events-operator', component: EventsOperator, canActivate: [correctRoleGuard, operatorRoleGuard, permissionGuard], data: { permissions: [ 'EVENTS_OPERATOR'] } },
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
