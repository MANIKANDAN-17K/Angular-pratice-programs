import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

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
    TaskListComponent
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
