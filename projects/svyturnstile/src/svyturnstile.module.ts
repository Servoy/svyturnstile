
import { NgModule } from '@angular/core';
import {SvyTurnstile} from './turnstile/turnstile';
import { CommonModule } from '@angular/common';
import { NgxTurnstileModule } from "ngx-turnstile";

@NgModule({
    declarations: [
        SvyTurnstile
    ],
    providers: [],
    imports: [
        CommonModule,
		NgxTurnstileModule 
    ],
    exports: [ 
        SvyTurnstile
      ]
})
export class SvyTurnstileModule {}
