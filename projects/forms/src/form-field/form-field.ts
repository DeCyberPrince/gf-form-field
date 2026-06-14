import { Component, contentChild, DestroyRef, effect, inject } from '@angular/core'
import { Hint, Label } from './components'
import { Input } from './directives'

@Component({
  selector: 'gf-form-field',
  imports: [],
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
})
export class FormField {
  protected label = contentChild(Label)
  protected input = contentChild(Input)
  protected hint = contentChild(Hint)

  private _destroyRef = inject(DestroyRef)

  constructor() {
    const idRef = effect(() => {
      const input = this.input()
      const label = this.label()
      if (input && label) {
        label.for.set(input.id())
      }
    })
    this._destroyRef.onDestroy(() => idRef.destroy())
  }
}
