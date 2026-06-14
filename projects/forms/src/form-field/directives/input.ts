import { Directive, input } from '@angular/core'

type InputType = 'text' | 'email' | 'password'

@Directive({
  selector: 'input[gfInput]',
  host: {
    '[id]': 'id()',
    '[type]': 'type()',
  },
})
export class Input {
  private static nextId = 1

  public id = input(`gf-input-${Input.nextId++}`)
  public type = input<InputType>('text')
}
