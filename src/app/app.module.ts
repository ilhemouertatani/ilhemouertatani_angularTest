import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import {

  provideClientHydration,
} from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { ListresComponent } from './list-res/list-res.component';
import { AddresComponent } from './add-res/add-res.component';
import { UpdateResComponent } from './update-res/update-res.component';
import { DetailsResComponent } from './detail-res/detail-res.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ListresComponent,
    AddresComponent,
    UpdateResComponent,
    DetailsResComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }