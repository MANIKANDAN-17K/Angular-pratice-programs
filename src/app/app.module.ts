import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StaticList01Component } from './static-list-01/static-list-01.component';
import { ArrayOfObjectComponent } from './array-of-object/array-of-object.component';
import { ModeChangerComponent } from './mode-changer/mode-changer.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { FormsModule } from '@angular/forms';
import { CounterComponent } from './counter/counter.component';
import { StudentDashboardComponent } from './ParentChildCommunication/student-dashboard/student-dashboard.component';
import { StudentCardComponent } from './ParentChildCommunication/student-card/student-card.component';
import { ShoppingCartComponent } from './ChildParentCommunication/shopping-cart/shopping-cart.component';
import { ProductCartComponent } from './ChildParentCommunication/product-cart/product-cart.component';
import { TaskListComponent } from './task-list/task-list.component';
import { ContactFormComponent } from './contact-form/contact-form.component';
import { UserDataComponent } from './user-data/user-data.component';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { CardComponent } from './card/card.component';
import { TabNaviComponent } from './tab-navi/tab-navi.component';
import { DialogComponent } from './dialog/dialog.component';

@NgModule({
  declarations: [
    AppComponent,
    StaticList01Component,
    ArrayOfObjectComponent,
    ModeChangerComponent,
    UserProfileComponent,
    CounterComponent,
    StudentDashboardComponent,
    StudentCardComponent,
    ShoppingCartComponent,
    ProductCartComponent,
    TaskListComponent,
    ContactFormComponent,
    UserDataComponent,
    SearchBarComponent,
    CardComponent,
    TabNaviComponent,
    DialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
