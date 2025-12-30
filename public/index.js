/* layout */
import {TAG_NAME as page} from "./layout/page/index.js"
import {TAG_NAME as header} from "./layout/header/index.js"
import {TAG_NAME as main} from "./layout/main/index.js"
import {TAG_NAME as aside} from "./layout/aside/index.js"
import {TAG_NAME as footer} from "./layout/footer/index.js"

/* components */
import {TAG_NAME as header_text} from "./components/header_text/index.js"
import {TAG_NAME as main_screen} from "./components/main_screen/index.js"
import {TAG_NAME as aside_contents} from "./components/aside_contents/index.js"
import {TAG_NAME as footer_text} from "./components/footer_text/index.js"

export const TAG_NAME ="my-" + (import.meta.url.replace(/^[a-z]+:\/\/[^/]+\/|\/[^/]*$/gi, "").replace(/\//g, "-") || "origin")

const createHTML = () => /*html*/`
<${page}>
  <${header} name=header>
    <${header_text}>THREE</${header_text}>
  </${header}>
  <${main} name=main >
    <${main_screen}></${main_screen}>
  </${main}>
  <${aside} name=aside >
    <${aside_contents}></${aside_contents}>
  </${aside}>
   <${footer} name=footer>
    <${footer_text}>version 1.0.0</${footer_text}>
  </${footer}>
</${page}>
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
  }
}

customElements.define(TAG_NAME, CustomElem)
customElements.whenDefined(TAG_NAME).then(()=>console.log("!!! defined !!!",TAG_NAME))


