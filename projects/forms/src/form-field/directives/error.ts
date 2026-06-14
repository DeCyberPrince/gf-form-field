import {
  computed,
  DestroyRef,
  Directive,
  inject,
  input,
  OnInit,
  signal,
  TemplateRef,
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ValidationErrors } from '@angular/forms'
import { ExplicitStandalone } from '../consts'
import { FormField } from '../form-field'

export interface ErrorContext {
  $implicit: ValidationErrors
}
export type ValidationResult = null | ValidationErrors

@Directive({
  standalone: ExplicitStandalone,
  selector: 'ng-template[gfError]',
})
export class Error implements OnInit {
  public gfError = input.required<string>()
  public key = computed(() => this.gfError())

  protected formField = inject(FormField, { host: true })

  private _result = signal<ValidationResult>(null)
  private _visible = computed(() => this.isVisible(this._result(), this.key()))
  private _destroyRef = inject(DestroyRef)

  private _templateRef = inject(TemplateRef)

  public get templateRef(): TemplateRef<ErrorContext> | null {
    if (this._visible()) {
      return this._templateRef
    }
    return null
  }

  private _metadata = computed(() => this.extractErrorMetadata(this._result(), this.key()))

  public get metadata(): ValidationErrors[string] | null {
    return this._metadata()
  }

  static ngTemplateContextGuard(_dir: ErrorContext, _ctx: unknown): _ctx is ErrorContext {
    return true
  }

  public ngOnInit(): void {
    const inputCtrl = this.formField.inputControl?.control
    if (!inputCtrl) {
      return
    }
    inputCtrl.valueChanges.pipe(takeUntilDestroyed(this._destroyRef)).subscribe(() => {
      this._result.set(inputCtrl.errors)
    })
  }

  private isVisible(result: ValidationResult, key: string): boolean {
    return result !== null && key in result
  }

  private extractErrorMetadata(
    result: ValidationResult,
    key: string,
  ): null | ValidationErrors[string] {
    if (result === null || !(key in result)) {
      return null
    }
    return result[key]
  }
}
