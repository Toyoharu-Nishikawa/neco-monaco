
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';

import editorWorker from "monaco-editor/esm/vs/editor/editor.worker?worker";
import tsWorker from "monaco-editor/esm/vs/language/typescript/ts.worker?worker";

self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === "typescript" || label === "javascript") {
      return new tsWorker();
    }
    return new editorWorker();
  }
};

// ===== Web Component =====
export class CustomElem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    this.container = document.createElement('div');
    this.container.style.width = '100%';
    this.container.style.height = '100%';

    const style = document.createElement('style');
    style.textContent = `
      :host {
        display: block;
        width: 100%;
        height: 100%;
      }
    `;

    this.shadowRoot.append(style, this.container);
  }

  connectedCallback() {
    this.editor = monaco.editor.create(this.container, {
      value: this.getAttribute('value') ?? '',
      language: this.getAttribute('language') ?? 'javascript',
      theme: 'vs-dark',
      automaticLayout: true,
    });
  }

  disconnectedCallback() {
    this.editor?.dispose();
  }

  get value() {
    return this.editor?.getValue();
  }

  set value(v) {
    this.editor?.setValue(v);
  }
}

//customElements.define('monaco-editor-wc', MonacoEditorElement);