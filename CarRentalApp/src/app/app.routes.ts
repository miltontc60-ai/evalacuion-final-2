import { Routes } from '@angular/router';
import { ClientesComponent } from './components/clientes/clientes.component';
import { VehiculosComponent } from './components/vehiculos/vehiculos.component';
import { ContratosComponent } from './components/contratos/contratos.component';
import { PagosComponent } from './components/pagos/pagos.component';
import { ReportesComponent } from './components/reportes/reportes.component';

export const routes: Routes = [
    { path: '', redirectTo: '/clientes', pathMatch: 'full' },
    { path: 'clientes', component: ClientesComponent },
    { path: 'vehiculos', component: VehiculosComponent },
    { path: 'contratos', component: ContratosComponent },
    { path: 'pagos', component: PagosComponent },
    { path: 'reportes', component: ReportesComponent }
];
