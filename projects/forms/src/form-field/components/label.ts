import { Component, signal } from '@angular/core'
import { ExplicitStandalone, OnPushIsNewDefault } from '../consts'

@Component({
  selector: 'gf-label',
  standalone: ExplicitStandalone,
  imports: [],
  template: `
    <label [for]="for()">
      <ng-content />
    </label>
  `,
  changeDetection: OnPushIsNewDefault,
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
