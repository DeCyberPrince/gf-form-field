import { Directive } from '@angular/core'
import { ExplicitStandalone } from '../consts'

@Directive({
  standalone: ExplicitStandalone,
  selector: '[gfPrefix]',
})
export class Prefix {}
