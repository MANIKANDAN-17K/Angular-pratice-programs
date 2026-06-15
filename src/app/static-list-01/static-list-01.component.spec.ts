import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StaticList01Component } from './static-list-01.component';

describe('StaticList01Component', () => {
  let component: StaticList01Component;
  let fixture: ComponentFixture<StaticList01Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StaticList01Component]
    });
    fixture = TestBed.createComponent(StaticList01Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
