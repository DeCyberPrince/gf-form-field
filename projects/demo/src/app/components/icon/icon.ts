import { Component } from '@angular/core'

@Component({
  selector: 'demo-icon',
  imports: [],
  template: `<ng-content />`,
  styles: `
    :host {
      display: inline-block;
      font-family: 'Material Symbols Outlined', monospace;
      font-weight: normal;
      font-style: normal;
      font-size: 24px;
      line-height: 1;
      letter-spacing: normal;
      text-transform: none;
      white-space: nowrap;
      word-wrap: normal;
      direction: ltr;
      -webkit-font-feature-settings: 'liga';
      -webkit-font-smoothing: antialiased;
      font-variation-settings:
        'FILL' 1,
        'wght' 400,
        'GRAD' 0,
        'opsz' 24;
    }
  `,
})
export class Icon {}
