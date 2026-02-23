import { Component, SimpleChanges, Input, Renderer2, ChangeDetectorRef } from '@angular/core';
import { ServoyBaseComponent, JSEvent, ServoyPublicService, EventLike } from '@servoy/public';

@Component({
	selector: 'svyturnstile-turnstile',
	templateUrl: './turnstile.html',
	standalone: false
})
export class SvyTurnstile extends ServoyBaseComponent<HTMLDivElement> {

	@Input() siteKey: string;
	@Input() action: string;
	@Input() cData: string;
	@Input() theme: 'light' | 'dark' | 'auto';
	@Input() retry: 'never' | 'auto';
	@Input() layout: 'normal' | 'flexible' | 'compact';

	@Input() onResolve: (response: string, e: JSEvent) => void;
	@Input() onError: (errorCode: string, e: JSEvent) => void;


	constructor(renderer: Renderer2, cdRef: ChangeDetectorRef, private servoyService: ServoyPublicService) {
		super(renderer, cdRef);
	}

	svyOnInit() {
		super.svyOnInit();
	}

	svyOnChanges(changes: SimpleChanges) {
		super.svyOnChanges(changes);
	}

	onResolveEvent(response: string) {
		if (this.onResolve) {
			const jsEvent = this.servoyService.createJSEvent({ target: this.getNativeElement() } as EventLike, 'onResolve');
			this.onResolve(response, jsEvent);
		}
	}

	onErrorEvent(errorCode: string) {
		if (this.onError) {
			const jsEvent = this.servoyService.createJSEvent({ target: this.getNativeElement() } as EventLike, 'onError');
			this.onError(errorCode, jsEvent);
		}
	}

}
