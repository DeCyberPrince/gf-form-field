import { Component } from '@angular/core'

@Component({
  selector: 'gf-hint',
  imports: [],
  template: `<ng-content />`,
  styles: `
    :host {
      display: inline-block;
    }
  `,
})
export class Hint {}
