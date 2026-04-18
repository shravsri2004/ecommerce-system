import { Routes } from '@angular/router';
import { SearchprodComponent } from './searchprod/searchprod.component';
import { ProdlistComponent } from './prodlist/prodlist.component';

export const routes: Routes = [
    { path: 'search', component: SearchprodComponent},
  { path: 'list', component: ProdlistComponent }
];
