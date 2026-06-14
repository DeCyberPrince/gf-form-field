import { Component, signal } from '@angular/core'
import { GF_FORM_FIELD } from 'forms'
import { Button, Example, Icon } from './components'

@Component({
  selector: 'demo-root',
  imports: [Example, ...GF_FORM_FIELD, Icon, Button],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected passwordVisible = signal(false)

  protected togglePassword() {
    this.passwordVisible.update((v) => !v)
  }
}
