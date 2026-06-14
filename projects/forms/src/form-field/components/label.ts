import { Component, signal } from '@angular/core'

@Component({
  selector: 'gf-label',
  imports: [],
  template: `
    <label [for]="for()">
      <ng-content />
    </label>
  `,
  styles: `
    :host {
      display: block;
    }
    label {
      display: inline-block;
      font-weight: 500;
    }
  `,
})
export class Label {
  public for = signal('')
}
