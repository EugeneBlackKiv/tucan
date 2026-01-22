import './tucan_leaf.js'
export class LettersComp extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.innerHTML = `
      <style>
        .container {
          display: flex;
          width: 1440px;
          padding: 80px 90px 80px 80px;
          align-items: flex-start;
          gap: 40px;
          flex-shrink: 0;

          border-radius: 40px;
          background: #f3f3f3;
          margin: 400px auto;
          position: relative;
        }
        .info{
          width: 484px;
        }
        .tucan_leaf {
          position: absolute;
          right: 0;
          bottom: 0;
        }
      </style>
      <div class="container">
      <img class="info" src="./images/info.webp" alt="" srcset="">
      <tucan-leaf class="tucan_leaf"></tucan-leaf>
      </div>
    `
  }

  connectedCallback() {}
}
customElements.define('letters-comp', LettersComp)
