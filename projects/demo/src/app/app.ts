import { Component, inject, signal } from '@angular/core'
import {
  FormsModule,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms'
import { GF_FORM_FIELD } from 'forms'
import { ExplicitStandalone, OnPushIsNewDefault } from '../../../forms/src/form-field/consts'
import { Button, Example, Icon } from './components'

@Component({
  selector: 'demo-root',
  standalone: ExplicitStandalone,
  imports: [...GF_FORM_FIELD, Button, Example, FormsModule, Icon, ReactiveFormsModule],
  templateUrl: './app.html',
  changeDetection: OnPushIsNewDefault,
  styleUrl: './app.scss',
})
export class App {
  protected passwordVisible = signal(false)
  private _fb = inject(NonNullableFormBuilder)
  protected email = this._fb.control('', { validators: [Validators.email] })
  protected password = this._fb.control('', {
    validators: [Validators.required, Validators.minLength(3), Validators.maxLength(10)],
  })

  protected togglePassword() {
    this.passwordVisible.update((v) => !v)
  }
}
