import { Component } from '@angular/core';
import { Example } from './components'

@Component({
  selector: 'demo-root',
  imports: [Example],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
