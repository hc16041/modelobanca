import { Routes } from '@angular/router';
import { Layout } from './core/layout/layout';
import { DashboardHome } from './features/dashboard/dashboard-home/dashboard-home';
import { ProductsList } from './features/products/products-list/products-list';
import { PaymentStart } from './features/payments/payment-start/payment-start';
import { PaymentForm } from './features/payments/payment-form/payment-form';
import { PaymentConfirm } from './features/payments/payment-confirm/payment-confirm';
import { ProductsPage } from './features/products/products-page/products-page';
import { TransferInternalPage } from './features/transfers/transfer-internal-page/transfer-internal-page';
import { Transfer365Page } from './features/transfers/transfer-365-page/transfer-365-page';
import { ColectorWizard } from './features/colectores/colector-wizard/colector-wizard';
import { InternalPaymentPage } from './features/internal-payments/internal-payment-page/internal-payment-page';
import { RemesasPage } from './features/remesas/remesas-page/remesas-page';

export const routes: Routes = [
  {
    path: '',
    component: Layout, // Nuestro layout principal con el sidebar
    children: [
      { path: 'inicio', component: DashboardHome },
      // Flujo de Pagos
      { path: 'pagos', component: PaymentStart },
      { path: 'pagos/formulario', component: PaymentForm }, // Ruta para el paso 2
      { path: 'pagos/confirmacion', component: PaymentConfirm }, // Ruta para el paso 3
      { path: 'productos', component: ProductsPage },
      { path: 'transferencias/internas', component: TransferInternalPage },
      { path: 'transferencias/365', component: Transfer365Page },
      { path: 'colectores', component: ColectorWizard },
      { path: 'productos/pago-interno/:productId', component: InternalPaymentPage },
      { path: 'remesas', component: RemesasPage },
      //{ path: 'transferencias/colectores', component: ColectoresPage },

      // TODO: Añadir las otras rutas (transfer, colectores, etc.)

      // Redirección por defecto
      { path: '', redirectTo: 'inicio', pathMatch: 'full' },
    ],
  },
  // TODO: Añadir una página de Login que iría fuera del Layout principal
  // { path: 'login', component: LoginComponent },

  // Redirección para rutas no encontradas
  { path: '**', redirectTo: 'inicio' },
];
