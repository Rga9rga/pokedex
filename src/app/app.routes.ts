import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { DetalleComponent } from './pages/detalle/detalle.component';

export const routes: Routes = [
    { path: '', component: InicioComponent },
    { path: 'pokemon/:id', component: DetalleComponent },
    { path: '**', redirectTo: '' }
];
