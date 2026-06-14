import { Component } from '@angular/core'
import { GF_FORM_FIELD } from 'forms'
import { Example } from './components'

@Component({
  selector: 'demo-root',
  imports: [Example, ...GF_FORM_FIELD],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
