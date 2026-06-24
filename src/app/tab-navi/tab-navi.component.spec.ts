import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TabNaviComponent } from './tab-navi.component';

describe('TabNaviComponent', () => {
  let component: TabNaviComponent;
  let fixture: ComponentFixture<TabNaviComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TabNaviComponent]
    });
    fixture = TestBed.createComponent(TabNaviComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
