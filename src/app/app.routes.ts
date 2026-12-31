import { RouterModule, Routes } from '@angular/router';
import { PropertyListComponent } from './property-list/property-list.component';
import { PropertyDetailComponent } from './property-detail/property-detail.component';
import { PropertyFormComponent } from './components/property-form/property-form.component';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    { path: 'properties', component: PropertyListComponent },
  { path: 'properties/new', component: PropertyFormComponent },
  { path: 'properties/:id', component: PropertyDetailComponent },
  { path: 'properties/:id/edit', component: PropertyFormComponent },
  { path: '', redirectTo: '/properties', pathMatch: 'full' }
];
@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }
  