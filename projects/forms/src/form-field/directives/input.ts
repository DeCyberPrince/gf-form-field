import {
  booleanAttribute,
  Directive,
  forwardRef,
  inject,
  Injector,
  input,
  linkedSignal,
  output,
  Signal,
  signal,
} from '@angular/core'
import { ControlValueAccessor, NG_VALUE_ACCESSOR, NgControl } from '@angular/forms'
import { ExplicitStandalone } from '../consts'

type InputType = 'text' | 'email' | 'password' | 'number'

type CallbackFn<V = unknown> = (value?: V) => void

type SignalType<T> = T extends Signal<infer U> ? U : never

@Directive({
  standalone: ExplicitStandalone,
  selector: 'input[gfInput]',
  host: {
    '[id]': 'id()',
    '[type]': 'type()',
    '[disabled]': 'linkDisabled()',
    '[readonly]': 'readonly()',
    '[value]': 'value()',
    '(blur)': 'focusChange.emit(false)',
    '(focus)': 'focusChange.emit(true)',
    '(input)': 'onInput($event)',
    '(change)': 'onInput($event)',
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Input),
      multi: true,
    },
  ],
})
export class Input implements ControlValueAccessor {
  private static nextId = 1

  public id = input(`gf-input-${Input.nextId++}`)
  public type = input<InputType>('text')
  public disabled = input(false, { transform: booleanAttribute })
  public linkDisabled = linkedSignal(() => this.disabled())
  public readonly = input(false, { transform: booleanAttribute })
  public focusChange = output<boolean>()

  protected value = signal('')

  private _injector = inject(Injector)

  public get ngControl(): NgControl | null {
    return this._injector.get(NgControl, null)
  }

  public onChange: CallbackFn = () => {}
  public onTouched: CallbackFn = () => {}

  public writeValue(value: SignalType<typeof this.value>): void {
    this.value.set(value)
  }

  public registerOnChange(fn: CallbackFn): void {
    this.onChange = fn
  }

  public registerOnTouched(fn: CallbackFn): void {
    this.onTouched = fn
  }

  public setDisabledState(isDisabled: boolean): void {
    this.linkDisabled.set(isDisabled)
  }

  protected onInput(event: InputEvent | Event): void {
    const input = event.target as HTMLInputElement
    const value = input.value
    const prevValue = this.value()
    if (prevValue === input.value) {
      return
    }
    this.value.set(value)
    this.onChange(value)
  }
}
