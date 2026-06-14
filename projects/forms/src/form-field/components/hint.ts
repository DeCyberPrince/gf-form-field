import { Component } from '@angular/core'

@Component({
  selector: 'gf-hint',
  imports: [],
  template: `<ng-content />`,
  styles: `
    :host {
      display: inline-block;
    }

    :host {
      display: block;
      font-size: 0.8em;
      color: var(--gray-dark);
      padding: 0 0.5rem;
    }
  `,
})
export class Hint {}
