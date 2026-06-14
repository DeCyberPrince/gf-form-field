import { Component, input } from '@angular/core'

@Component({
  selector: 'demo-example',
  imports: [],
  templateUrl: './example.html',
  styleUrl: './example.scss',
})
export class Example {
  public title = input.required<string>()
}
