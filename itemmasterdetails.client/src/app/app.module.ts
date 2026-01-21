import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Import your components
import { HomeComponent } from './Components/home/home.component';
import { ViewItemsComponent } from './Components/view-items/view-items.component';
import { AddItemsComponent } from './Components/add-items/add-items.component';
import { EditItemsComponent } from './Components/edit-items/edit-items.component';
import { NavComponent } from './Components/nav/nav.component';

@NgModule({
  declarations: [
  //  AppComponent,
  //  HomeComponent,
  //  ViewItemsComponent,
  //  AddItemsComponent,
  //  EditItemsComponent,
  //  NavComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
