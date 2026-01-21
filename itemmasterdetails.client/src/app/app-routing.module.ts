import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Components/home/home.component';
import { ViewItemsComponent } from './Components/view-items/view-items.component';
import { AddItemsComponent } from './Components/add-items/add-items.component';
import { EditItemsComponent } from './Components/edit-items/edit-items.component';


const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'items', component: ViewItemsComponent },
  { path: 'addItem', component: AddItemsComponent },
  { path: 'addItem/edit/:id', component: EditItemsComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
