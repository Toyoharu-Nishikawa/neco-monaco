/*data store*/
//import {setting} from "../../dataStore/setting.js"
import {TAG_NAME as monaco} from "./monaco/index.js"

/* layout */

/* components */

export const TAG_NAME ="my-" + (import.meta.url.replace(/^[a-z]+:\/\/[^/]+\/|\/[^/]*$/gi, "").replace(/\//g, "-") || "origin")

const createHTML = () => /*html*/`
<style>
  :host{
    display:grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
    grid-row: 1/2;
    grid-column: 1/2;
  }
  ${monaco}{
     grid-row: 1/2;
     grid-column: 1/2;
  }
</style>
<${monaco} mode="vim"></${monaco}>
`

export const CustomElem = class extends HTMLElement {
  constructor(){
    super()
  }
  connectedCallback() {
    console.log("connected callback of", TAG_NAME)
    const shadow = this.attachShadow({mode: 'open'});
    const HTML = createHTML()
    shadow.setHTMLUnsafe(HTML)
    this.shadow = shadow
    this.initialize()
  }
  initialize(){
  }
  setEvent(){
  }
  draw(){
  }
}

customElements.define(TAG_NAME, CustomElem)
customElements.whenDefined(TAG_NAME).then(()=>console.log("!!! defined !!!",TAG_NAME))

