import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { SvyTurnstile } from './turnstile';
import { ServoyPublicTestingModule } from '@servoy/public';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('SvyTurnstile', () => {
  let component: SvyTurnstile;
  let fixture: ComponentFixture<SvyTurnstile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SvyTurnstile, ServoyPublicTestingModule],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(SvyTurnstile);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('servoyApi', {
      getMarkupId: vi.fn().mockReturnValue('test-id'),
      trustAsHtml: vi.fn(),
      registerComponent: vi.fn(),
      unRegisterComponent: vi.fn(),
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return a valid native element from getNativeElement()', () => {
    expect(component.getNativeElement()).not.toBeNull();
    expect(component.getNativeElement()).toBeInstanceOf(HTMLElement);
  });
});
