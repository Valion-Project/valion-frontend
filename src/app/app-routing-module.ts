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
import { QrDialog } from './pages/qr-dialog/qr-dialog';
import { QRCodeComponent } from 'angularx-qrcode';
import { QrScaner } from './pages/qr-scanner/qr-scanner';
import { CashierLayout } from './pages/cashier-layout/cashier-layout';

const routes: Routes = [
  { path: 'login', component: Login, canActivate: [noTokenGuard] },
  
  { path: 'client', component: ClientLayout,
    children: [
      { path: '', component: WalletComponent },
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
    children: []
  },

  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', component: PageNotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
