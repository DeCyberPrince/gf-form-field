import { Component, contentChild, DestroyRef, effect, inject, signal } from '@angular/core'
import { Hint, Label } from './components'
import { Input, Prefix, Suffix } from './directives'

@Component({
  selector: 'gf-form-field',
  imports: [],
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
})
export class FormField {
  protected label = contentChild(Label)
  protected prefix = contentChild(Prefix)
  protected input = contentChild(Input)
  protected suffix = contentChild(Suffix)
  protected hint = contentChild(Hint)

  protected focused = signal(false)

  private focusSubscription?: { unsubscribe(): void }

  private _destroyRef = inject(DestroyRef)

  constructor() {
    const idRef = effect(() => {
      const input = this.input()
      const label = this.label()
      if (input && label) {
        label.for.set(input.id())
      }
    })
    const focusRef = effect(() => {
      const input = this.input()
      if (!input) {
        return
      }
      if (this.focusSubscription) {
        this.focusSubscription.unsubscribe()
      }
      this.focusSubscription = input.focusChange.subscribe((focused) => this.focused.set(focused))
    })
    this._destroyRef.onDestroy(() => {
      this.focusSubscription?.unsubscribe()
      focusRef.destroy()
      idRef.destroy()
    })
  }
}
