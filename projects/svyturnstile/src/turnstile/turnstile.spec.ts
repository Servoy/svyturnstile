import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { By } from '@angular/platform-browser';
import { NgxTurnstileComponent } from 'ngx-turnstile';
import { ServoyPublicService, ServoyPublicTestingModule } from '@servoy/public';
import { NO_ERRORS_SCHEMA } from '@angular/core';

import { SvyTurnstile } from './turnstile';
import { SvyTurnstileModule } from '../svyturnstile.module';

// ---------------------------------------------------------------------------
// ngx-turnstile renders the Cloudflare widget through window.turnstile, which is a
// remote script (challenges.cloudflare.com) that tests cannot load. A fake
// window.turnstile is installed, so ngx-turnstile renders straight away and the
// test can call the widget callbacks the way Cloudflare would.
// ---------------------------------------------------------------------------

interface RenderedWidget {
    element: HTMLElement;
    options: any;
}

function installFakeTurnstile() {
    const widgets: RenderedWidget[] = [];
    (window as any).turnstile = {
        render: vi.fn((element: HTMLElement, options: any) => {
            widgets.push({ element, options });
            return 'widget-' + widgets.length;
        }),
        reset: vi.fn(),
        remove: vi.fn(),
        getResponse: vi.fn()
    };
    return widgets;
}

describe('SvyTurnstile', () => {
    let component: SvyTurnstile;
    let fixture: ComponentFixture<SvyTurnstile>;
    let widgets: RenderedWidget[];

    beforeEach(async () => {
        widgets = installFakeTurnstile();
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
        fixture.componentRef.setInput('siteKey', 'site-key');
        fixture.componentRef.setInput('action', 'login');
        fixture.componentRef.setInput('cData', 'custom');
        fixture.componentRef.setInput('theme', 'dark');
        fixture.componentRef.setInput('retry', 'never');
        fixture.componentRef.setInput('layout', 'compact');
        fixture.detectChanges();
        await fixture.whenStable();
    });

    afterEach(() => {
        // destroy first: ngx-turnstile calls window.turnstile.remove() in its ngOnDestroy
        fixture.destroy();
        delete (window as any).turnstile;
        vi.restoreAllMocks();
    });

    const turnstile = () => fixture.debugElement.query(By.directive(NgxTurnstileComponent)).componentInstance as NgxTurnstileComponent;

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should return a valid native element from getNativeElement()', () => {
        expect(component.getNativeElement()).not.toBeNull();
        expect(component.getNativeElement()).toBeInstanceOf(HTMLElement);
    });

    it('passes the model to ngx-turnstile', () => {
        const ngx = turnstile();
        expect(ngx.siteKey).toBe('site-key');
        expect(ngx.action).toBe('login');
        expect(ngx.cData).toBe('custom');
        expect(ngx.theme).toBe('dark');
        expect(ngx.retry).toBe('never');
        expect(ngx.size).toBe('compact');
    });

    it('renders the Cloudflare widget with the model as options', () => {
        expect(widgets.length).toBe(1);
        expect(widgets[0].options).toMatchObject({ sitekey: 'site-key', action: 'login', cData: 'custom', theme: 'dark', retry: 'never', size: 'compact' });
    });

    it('calls onResolve with the token and a JSEvent when Cloudflare resolves', () => {
        const onResolve = vi.fn();
        fixture.componentRef.setInput('onResolve', onResolve);
        fixture.detectChanges();

        widgets[0].options.callback('token-123');

        expect(onResolve).toHaveBeenCalledTimes(1);
        const [token, jsEvent] = onResolve.mock.calls[0];
        expect(token).toBe('token-123');
        expect(jsEvent.eventType).toBe('onResolve');
    });

    it('calls onError with the error code and a JSEvent when Cloudflare fails', () => {
        const onError = vi.fn();
        fixture.componentRef.setInput('onError', onError);
        fixture.detectChanges();

        widgets[0].options['error-callback']('110200');

        expect(onError).toHaveBeenCalledTimes(1);
        const [code, jsEvent] = onError.mock.calls[0];
        expect(code).toBe('110200');
        expect(jsEvent.eventType).toBe('onError');
    });

    it('creates the JSEvent with the component element as target', () => {
        const createJSEvent = vi.spyOn(TestBed.inject(ServoyPublicService), 'createJSEvent');
        fixture.componentRef.setInput('onResolve', vi.fn());
        fixture.detectChanges();

        component.onResolveEvent('t');
        expect(createJSEvent).toHaveBeenCalledWith({ target: component.getNativeElement() }, 'onResolve');
    });

    it('ignores resolve and error without handlers', () => {
        const createJSEvent = vi.spyOn(TestBed.inject(ServoyPublicService), 'createJSEvent');
        component.onResolveEvent('token');
        component.onErrorEvent('code');
        expect(createJSEvent).not.toHaveBeenCalled();
    });
});

describe('SvyTurnstileModule', () => {
    it('exports the SvyTurnstile component', () => {
        installFakeTurnstile();
        TestBed.configureTestingModule({ imports: [SvyTurnstileModule, ServoyPublicTestingModule] });
        const fixture = TestBed.createComponent(SvyTurnstile);
        fixture.componentRef.setInput('servoyApi', { getMarkupId: () => 'id', registerComponent: vi.fn(), unRegisterComponent: vi.fn() });
        fixture.detectChanges();
        expect(fixture.componentInstance).toBeInstanceOf(SvyTurnstile);
        fixture.destroy();
        delete (window as any).turnstile;
    });
});
