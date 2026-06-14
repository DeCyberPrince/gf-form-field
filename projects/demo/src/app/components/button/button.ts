import { Component } from '@angular/core'

@Component({
  selector: 'demo-button',
  imports: [],
  template: `
    <button>
      <ng-content />
    </button>
  `,
  styles: `
    :host {
      button {
        display: flex;
        justify-content: center;
        align-items: center;
        appearance: none;
        outline: none;
        border: none;
        background-color: transparent;
        padding: var(--offset-xs);
        text-align: center;
        color: var(--text);
        border-radius: var(--offset-xs);
        transition: {
          property: background-color;
          duration: 0.15s;
        }

        &:hover {
          background-color: var(--gray-hover-background);
        }

        &:active {
          background-color: var(--gray-background);
        }
      }
    }
  `,
})
export class Button {}
