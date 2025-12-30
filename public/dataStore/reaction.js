import {Store} from "/neco-store/lib/dist/index.js"

const initialData = {
  add: 0, 
  clear: 0,
}

export const reaction = new Store()

export const initialize = () => {
  reaction.setData(initialData)
}

initialize()

