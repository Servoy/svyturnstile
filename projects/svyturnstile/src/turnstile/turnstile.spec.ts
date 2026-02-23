import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SvyTurnstile } from './turnstile';

describe('SvyTurnstile', () => {
  let component: SvyTurnstile;
  let fixture: ComponentFixture<SvyTurnstile>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SvyTurnstile ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SvyTurnstile);
    component = fixture.componentInstance;
    component.servoyApi =  jasmine.createSpyObj('ServoyApi', ['getMarkupId','trustAsHtml','registerComponent','unRegisterComponent']);
    fixture.detectChanges();
  });

  xit('should create', () => {
    expect(component).toBeTruthy();
  });
});
