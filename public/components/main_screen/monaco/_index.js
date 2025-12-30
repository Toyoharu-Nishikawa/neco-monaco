import {CustomElem as NecoMonaco} from "../../../lib/dist/index.js"
import sheet from "../../../lib/dist/index.css" with { type: "css" }
//import sheet2 from "../../../lib/dist/editor.main.css" with { type: "css" }
//import codiconCss from "@/lib/src/node_modules/monaco-editor/min/vs/base/browser/ui/codicons/codicon.css" with { type: "css" };
//import monacoCss from "@/lib/src/node_modules/monaco-editor/esm/vs/editor/editor.main.css" with { type: "css" };
//import monacoCss from "@/lib/src/node_modules/monaco-editor/min/vs/editor/editor.main.css" with { type: "css" };




export const TAG_NAME ="my-" + (import.meta.url.replace(/^[a-z]+:\/\/[^/]+\/|\/[^/]*$/gi, "").replace(/\//g, "-") || "origin")

export const CustomElem = class extends NecoMonaco {
  constructor(){
    super()
//    this.objMap = new Map()
//    this.count = 0
  }
  connectedCallback(){
    super.connectedCallback()
    this.shadowRoot.adoptedStyleSheets = [sheet];
    console.log("connected callback of ", TAG_NAME)
    this.initialize()
  }
  initialize(){
//    this.setEvent()
    console.log(this.editor)
//    const monaco = this.monaco
//    const model = this.editor.getModel();
//    console.log(monaco)
//    monaco.editor.setModelLanguage(model,'javascript'); // JavaScriptとして設定
//    monaco.editor.setTheme("vs-dark");
    this.editor.updateOptions({
      fontSize: 24 
    });

  }
  setEvent(){
    reaction.subscribe(this.draw.bind(this)) 
    reaction.subscribe(this.clear.bind(this)) 
  }
  draw(data,key,target){
    if(key !=="mode")return
    this.shadowRoot.setAttribute("mode", value)
  }
  clear(data,key,target){
    if(key !=="clear")return
    this.objMap.forEach(v=>this.scene.remove(v))
  }
}

customElements.define(TAG_NAME, CustomElem)
customElements.whenDefined(TAG_NAME).then(()=>console.log("!!! defined !!!",TAG_NAME))

