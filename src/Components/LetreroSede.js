/**
 * <letrero-sede> — Letrero "La Sede Te Acompaña"
 *
 * Atributos:
 *   subtitulo  — Texto principal bajo los badges (default: "El respeto no se negocia")
 *   llamada    — Texto en negrita debajo del subtítulo (default: "¡Pará ya de acosar!")
 *   qr-texto   — Texto encima del QR (default: "Si necesitas ayuda, escanea este QR")
 *   qr-src     — Ruta de la imagen QR (default: "img/qr.png")
 *   persona-src— Ruta de la imagen de persona (default: "img/Alto-removebg-preview.png")
 */
class LetreroSede extends HTMLElement {
  static get observedAttributes() {
    return ['subtitulo', 'llamada', 'qr-texto', 'qr-src', 'persona-src'];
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

  _render() {
    const subtitulo  = this.getAttribute('subtitulo')   ?? 'El respeto no se negocia';
    const llamada    = this.getAttribute('llamada')     ?? '¡Pará ya de acosar!';
    const qrTexto    = this.getAttribute('qr-texto')   ?? 'Si necesitas ayuda, escanea este QR';
    const qrSrc      = this.getAttribute('qr-src')     ?? 'img/qr.png';
    const personaSrc = this.getAttribute('persona-src') ?? 'img/Alto-removebg-preview.png';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }

        .letrero1 {
          background: #C8961A;
          border-radius: 8px;
          padding: 1.5rem 1.2rem 1rem;
          width: 220px;
          position: relative;
          border: 3px solid #888;
          transition: transform 0.3s ease;
          cursor: pointer;
          font-family: Arial, sans-serif;
          box-sizing: border-box;
        }
        .letrero1:hover {
          transform: scale(1.05);
        }

        .badge-container {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 1rem;
        }
        .badge-sede {
          background: #6A3FA3;
          color: #fff;
          font-size: 18px;
          font-weight: bold;
          padding: 4px 10px;
          border-radius: 4px;
          display: inline-block;
          width: fit-content;
        }
        .badge-acompana {
          background: #29B5C8;
          color: #fff;
          font-size: 18px;
          font-weight: bold;
          padding: 4px 10px;
          border-radius: 4px;
          display: inline-block;
          width: fit-content;
        }

        .subtitulo {
          color: #3C2000;
          font-size: 13px;
          font-weight: bold;
          text-align: center;
          margin: 0.8rem 0;
          line-height: 1.4;
        }
        .llamada {
          display: block;
          font-size: 14px;
        }

        .qr-texto {
          font-size: 9px;
          color: #3C2000;
          text-align: center;
          margin: 0;
        }
        .qr-box {
          width: 44px;
          height: 44px;
          border: 2px solid #555;
          margin: 0.5rem auto;
          display: block;
          border-radius: 3px;
          background: #fff;
          object-fit: contain;
        }

        .persona-img {
          display: block;
          margin: 0 auto;
          width: 80px;
          object-fit: contain;
        }

        .footer {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 6px;
          margin-top: 0.8rem;
          border-top: 1px solid rgba(0,0,0,0.2);
          padding-top: 0.5rem;
          flex-wrap: wrap;
        }
        .logo-ucr {
          font-size: 13px;
          font-weight: bold;
          color: #1A237E;
          background: #fff;
          padding: 2px 6px;
          border-radius: 3px;
        }
        .logo-sg {
          font-size: 10px;
          color: #1A237E;
          background: #fff;
          padding: 2px 6px;
          border-radius: 3px;
          line-height: 1.3;
          text-align: center;
        }
        .sg-titulo {
          font-weight: bold;
          font-size: 11px;
        }
        .sg-subtitulo {
          font-size: 8px;
        }
      </style>

      <div class="letrero1">
        <div class="badge-container">
          <span class="badge-sede">LA SEDE</span>
          <span class="badge-acompana">TE ACOMPAÑA</span>
        </div>

        <p class="subtitulo">
          ${subtitulo}<br>
          <strong class="llamada">${llamada}</strong>
        </p>

        <p class="qr-texto">${qrTexto}</p>
        <img src="${qrSrc}" alt="Código QR" class="qr-box">
        <img src="${personaSrc}" alt="Persona" class="persona-img">

        <div class="footer">
          <span class="logo-ucr">UCR</span>
          <div class="logo-sg">
            <div class="sg-titulo">SG</div>
            <div class="sg-subtitulo">Sede de<br>Guanacaste</div>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('letrero-sede', LetreroSede);
