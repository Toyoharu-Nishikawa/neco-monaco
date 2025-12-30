import "./editor-component.js";

const editor = document.getElementById("editor");
const toggle = document.getElementById("toggle");

toggle.onclick = () => {
  const current = editor.getAttribute("mode");
  editor.setAttribute("mode", current === "vim" ? "normal" : "vim");
};
