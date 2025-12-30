import {Store} from "/neco-store/lib/dist/index.js"

const initialData = {
  popup1Visible: false,
  popup2Visible: false,
}

export const setting = new Store()

export const initialize = () => {
  setting.setData(initialData)
}

initialize()

