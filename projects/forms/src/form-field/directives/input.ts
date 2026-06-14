import { Directive, input, output } from '@angular/core'

type InputType = 'text' | 'email' | 'password' | 'number'

@Directive({
  selector: 'input[gfInput]',
  host: {
    '[id]': 'id()',
    '[type]': 'type()',
    '(blur)': 'focusChange.emit(false)',
    '(focus)': 'focusChange.emit(true)',
  },
})
export class Input {
  private static nextId = 1

  public id = input(`gf-input-${Input.nextId++}`)
  public type = input<InputType>('text')
  public focusChange = output<boolean>()
}
