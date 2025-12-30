import * as monaco from "monaco-editor/esm/vs/editor/editor.api";
import "monaco-editor/esm/vs/editor/editor.all.js";
import "monaco-editor/esm/vs/editor/editor.main.js";
import { initVimMode } from "monaco-vim";

export const TAG_NAME = "neco-monaco"

//import editorWorker from "monaco-editor/esm/vs/editor/editor.worker?worker&url";
//import tsWorker from "monaco-editor/esm/vs/language/typescript/ts.worker?worker&url";
//
//self.MonacoEnvironment = {
//  getWorker(_, label) {
//    if (label === "typescript" || label === "javascript") {
//      return new Worker(tsWorker, { type: "module" });
//    }
//    return new Worker(editorWorker, { type: "module" });
//  }
//};

//import editorWorker from "monaco-editor/esm/vs/editor/editor.worker?worker";
//import tsWorker from "monaco-editor/esm/vs/language/typescript/ts.worker?worker";
//
//self.MonacoEnvironment = {
//  getWorker(_, label) {
//    if (label === "typescript" || label === "javascript") {
//      return new tsWorker();
//    }
//    return new editorWorker();
//  }
//};


const createHTML = () => /*html*/`
<style>
  :host{
     display: grid;
     grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
  }
  #container {
    grid-row: 1/2;
    grid-column: 1/2;
    width: 100%;
    height: 100%;
    border: 1px solid #ccc;
  }
</style>

<div id="container"></div>
`
//<div id="status"></div>


export class CustomElem extends HTMLElement {
  static get observedAttributes() {
    return ["mode"];
  }

  constructor() {
    super()
    this.monaco = monaco
    this.editor = null
    this.vim = null
  }
  connectedCallback(){
    const shadow = this.attachShadow({ mode: "open" });
    const HTML = createHTML()
    shadow.setHTMLUnsafe(HTML)
    this.initEditor();
  }
  disconnectedCallback() {
    if(this.resizeObserver) this.resizeObserver.disconnect();
    if (this.vim) this.vim.dispose();
    if (this.editor) this.editor.dispose();
  }

  initEditor() {
    const container = this.shadowRoot.querySelector("#container");

    this.editor = monaco.editor.create(container, {
      value: "",
      language: "javascript",
      theme: "vs-dark",
      fontSize: "18pt", 
      tabSize: 2,         // タブのサイズを2文字に設定
      insertSpaces: true  // タブキー押下時にスペースを挿入するように設定
    });
    this.updateMode();
      // ResizeObserver を設定
    this.resizeObserver = new ResizeObserver(() => {
      if (this.editor) {
        this.editor.layout();
      }
    })

    this.resizeObserver.observe(container);
  }
  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "mode" && this.editor) {
      this.updateMode();
    }
  }
  updateMode() {
    if (this.vim) {
      this.vim.dispose();
      this.vim = null;
    }

    if (this.getAttribute("mode") === "vim") {
      this.vim = initVimMode(this.editor)
    }
  }
}

//customElements.define("editor-component", EditorComponent);
