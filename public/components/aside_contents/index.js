/*data store*/
import {reaction} from "../../dataStore/reaction.js"

/* layout */

/* components */

export const TAG_NAME ="my-" + (import.meta.url.replace(/^[a-z]+:\/\/[^/]+\/|\/[^/]*$/gi, "").replace(/\//g, "-") || "origin")

const createHTML = () => /*html*/`
<style>
  button{
    margin: 30px 40px;
    width: 120px;
    height: 50px;
  }
</style>
<button name="add">add</button>
<button name="clear">clear</button>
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
    this.setEvent()
  }
  setEvent(){
    const addElem   = this.shadow.querySelector("[name='add']")
    const clearElem   = this.shadow.querySelector("[name='clear']")
    addElem.onclick = this.add.bind(this)
    clearElem.onclick = this.clear.bind(this)
  }
  add(){
    reaction.data.add++
  }
  clear(){
    reaction.data.clear++
  }
}

customElements.define(TAG_NAME, CustomElem)
customElements.whenDefined(TAG_NAME).then(()=>console.log("!!! defined !!!",TAG_NAME))

