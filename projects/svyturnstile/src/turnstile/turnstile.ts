import { Component, SimpleChanges, ChangeDetectionStrategy, inject, input } from '@angular/core';
import { ServoyBaseComponent, JSEvent, ServoyPublicService, EventLike } from '@servoy/public';
import { NgxTurnstileModule } from 'ngx-turnstile';

@Component({
	selector: 'svyturnstile-turnstile',
	templateUrl: './turnstile.html',
	changeDetection: ChangeDetectionStrategy.OnPush,
	standalone: true,
	imports: [NgxTurnstileModule],
})
export class SvyTurnstile extends ServoyBaseComponent<HTMLDivElement> {

	readonly siteKey = input<string>(undefined as any);
	readonly action = input<string>(undefined as any);
	readonly cData = input<string>(undefined as any);
	readonly theme = input<'light' | 'dark' | 'auto'>(undefined as any);
	readonly retry = input<'never' | 'auto'>(undefined as any);
	readonly layout = input<'normal' | 'flexible' | 'compact'>(undefined as any);

	readonly onResolve = input<(response: string, e: JSEvent) => void>(undefined as any);
	readonly onError = input<(errorCode: string, e: JSEvent) => void>(undefined as any);

	private readonly servoyService = inject(ServoyPublicService);

	svyOnInit() {
		super.svyOnInit();
	}

	svyOnChanges(changes: SimpleChanges) {
		super.svyOnChanges(changes);
	}

	onResolveEvent(response: string) {
		if (this.onResolve()) {
			const jsEvent = this.servoyService.createJSEvent({ target: this.getNativeElement() } as EventLike, 'onResolve');
			this.onResolve()(response, jsEvent);
		}
	}

	onErrorEvent(errorCode: string) {
		if (this.onError()) {
			const jsEvent = this.servoyService.createJSEvent({ target: this.getNativeElement() } as EventLike, 'onError');
			this.onError()(errorCode, jsEvent);
		}
	}

}
