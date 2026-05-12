/**
 * <letrero-direccional> — Letrero direccional azul UCR
 *
 * Se alimenta con elementos <dir-item> en el interior del componente (slot),
 * O bien con el atributo `items` que recibe un JSON array:
 *   items='[{"label":"Aulas 5, 6, 7"},{"label":"Apoyo Informático"}]'
 *
 * Atributo:
 *   items  — JSON array de objetos { label: string }
 *   footer — Texto del footer (default: "UCR")
 */
class LetreroDireccional extends HTMLElement {
  static get observedAttributes() {
    return ['items', 'footer'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this._render();
  }

  attributeChangedCallback() {
    this._render();
  }

  _getItems() {
    const raw = this.getAttribute('items');
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        console.warn('<letrero-direccional>: atributo `items` no es JSON válido.');
        return [];
      }
    }
    // Fallback: leer children <dir-item label="...">
    return [...this.querySelectorAll('dir-item')].map(el => ({
      label: el.getAttribute('label') ?? el.textContent.trim(),
    }));
  }

  _render() {
    const items  = this._getItems();
    const footer = this.getAttribute('footer') ?? 'UCR';

    const rows = items.map(({ label }) => `
      <div class="dir-row">
        <span class="dir-label">${label}</span>
        <span class="dir-arrow">→</span>
      </div>
    `).join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: Arial, sans-serif;
        }

        .letrero2 {
          background: #1A2B6B;
          border-radius: 6px;
          width: 260px;
          overflow: hidden;
          border: 2px solid #0D1A4A;
          transition: transform 0.3s ease;
          cursor: pointer;
          box-sizing: border-box;
        }
        .letrero2:hover {
          transform: scale(1.05);
        }

        .dir-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 16px;
          border-bottom: 0.5px solid rgba(255,255,255,0.15);
          transition: background 0.2s ease;
        }
        .dir-row:hover {
          background: rgba(255,255,255,0.07);
        }
        .dir-row:last-of-type {
          border-bottom: none;
        }

        .dir-label {
          color: #E8EAF6;
          font-size: 14px;
          font-weight: normal;
          line-height: 1.3;
        }
        .dir-arrow {
          color: #E8EAF6;
          font-size: 18px;
          flex-shrink: 0;
          margin-left: 10px;
        }

        .footer {
          background: #B0BEC5;
          text-align: center;
          padding: 8px;
        }
        .footer span {
          font-size: 16px;
          font-weight: bold;
          color: #1A2B6B;
          letter-spacing: 1px;
        }
      </style>

      <div class="letrero2">
        ${rows}
        <div class="footer">
          <span>${footer}</span>
        </div>
      </div>
    `;
  }
}

customElements.define('letrero-direccional', LetreroDireccional);
