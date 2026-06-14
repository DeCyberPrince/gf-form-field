import { Directive } from '@angular/core'
import { ExplicitStandalone } from '../consts'

@Directive({
  standalone: ExplicitStandalone,
  selector: '[gfSuffix]',
})
export class Suffix {}
