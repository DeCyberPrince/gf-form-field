import { Component } from '@angular/core'
import { ExplicitStandalone, OnPushIsNewDefault } from '../consts'

@Component({
  selector: 'gf-hint',
  standalone: ExplicitStandalone,
  imports: [],
  template: `<ng-content />`,
  changeDetection: OnPushIsNewDefault,
  styles: `
    :host {
      display: inline-block;
    }

    :host {
      display: block;
      font-size: 0.8em;
      color: var(--text-pale);
      padding: 0 0.5rem;
    }
  `,
})
export class Hint {}
