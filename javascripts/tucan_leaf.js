import './tucan_sec.js'
export class TucanLeaf extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          position: relative;
          width: 756px;
          height: 756px;
        }
        .tucan_leaf {
          position: absolute;
          right: 0;
          bottom: 0;
        }
        .tucan {
          position: absolute;
          right: 50px;
          bottom: 0;
        }

      </style>
      <tucan-sec class="tucan_leaf"></tucan-sec>
      <img class="tucan_leaf" src="../images/leaf.webp" alt="" srcset="" />
      
    `
  }

  connectedCallback() {}
}
customElements.define('tucan-leaf', TucanLeaf)
