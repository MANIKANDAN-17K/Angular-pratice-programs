import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StaticList01Component } from './static-list-01/static-list-01.component';
import { ArrayOfObjectComponent } from './array-of-object/array-of-object.component';
import { ModeChangerComponent } from './mode-changer/mode-changer.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    StaticList01Component,
    ArrayOfObjectComponent,
    ModeChangerComponent,
    UserProfileComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
