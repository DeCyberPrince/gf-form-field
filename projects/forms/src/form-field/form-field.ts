import { NgTemplateOutlet } from '@angular/common'
import {
  Component,
  contentChild,
  contentChildren,
  DestroyRef,
  effect,
  inject,
  signal,
} from '@angular/core'
import { Hint, Label } from './components'
import { Error, Input, Prefix, Suffix } from './directives'

@Component({
  selector: 'gf-form-field',
  imports: [NgTemplateOutlet],
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
})
export class FormField {
  protected label = contentChild(Label)
  protected prefix = contentChild(Prefix)
  protected input = contentChild(Input)
  protected suffix = contentChild(Suffix)
  protected errors = contentChildren(Error)
  protected hint = contentChild(Hint)

  protected focused = signal(false)

  private _focusSubscription?: { unsubscribe(): void }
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
      if (this._focusSubscription) {
        this._focusSubscription.unsubscribe()
      }
      this._focusSubscription = input.focusChange.subscribe((focused) => this.focused.set(focused))
    })
    this._destroyRef.onDestroy(() => {
      this._focusSubscription?.unsubscribe()
      focusRef.destroy()
      idRef.destroy()
    })
  }

  public get inputControl() {
    return this.input()?.ngControl ?? null
  }

  protected get readonly() {
    return !!this.input()?.readonly()
  }

  protected get disabled() {
    return !!this.input()?.linkDisabled()
  }

  protected get invalid(): boolean {
    const control = this.inputControl?.control
    if (!control) {
      return false
    }
    return control.invalid
  }
}
