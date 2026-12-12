// Technical blueprint-style industrial SVG visuals per parts family
// Automatically replaced whenever a part has a real imageUrl (uploaded or external URL).

const CATEGORY_VISUALS = {
  motor: {
    label: "SISTEMA DE MOTOR",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="26" y="42" width="140" height="76" rx="8" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.5"/>
      <rect x="44" y="24" width="104" height="18" rx="4" fill="#FFBA00" stroke="#000AA1" stroke-width="2.5"/>
      <line x1="66" y1="24" x2="66" y2="42" stroke="#000AA1" stroke-width="2"/>
      <line x1="96" y1="24" x2="96" y2="42" stroke="#000AA1" stroke-width="2"/>
      <line x1="126" y1="24" x2="126" y2="42" stroke="#000AA1" stroke-width="2"/>
      <circle cx="96" cy="80" r="22" fill="#FFFFFF" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="96" cy="80" r="9" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <path d="M166 56h18a8 8 0 0 1 8 8v32a8 8 0 0 1-8 8h-18" fill="#DBEAFE" stroke="#000AA1" stroke-width="2.5"/>
      <line x1="42" y1="62" x2="62" y2="62" stroke="#000AA1" stroke-width="2" stroke-linecap="round"/>
      <line x1="42" y1="98" x2="62" y2="98" stroke="#000AA1" stroke-width="2" stroke-linecap="round"/>
      <line x1="130" y1="62" x2="152" y2="62" stroke="#000AA1" stroke-width="2" stroke-linecap="round"/>
      <line x1="130" y1="98" x2="152" y2="98" stroke="#000AA1" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  transmissao: {
    label: "TRANSMISSÃO & FORÇA",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="84" cy="78" r="38" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.5" stroke-dasharray="10 5"/>
      <circle cx="84" cy="78" r="24" fill="#FFFFFF" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="84" cy="78" r="9" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <circle cx="148" cy="64" r="26" fill="#FEF3C7" stroke="#000AA1" stroke-width="2.5" stroke-dasharray="8 4"/>
      <circle cx="148" cy="64" r="13" fill="#FFFFFF" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="148" cy="64" r="5" fill="#000AA1"/>
      <line x1="28" y1="78" x2="46" y2="78" stroke="#000AA1" stroke-width="4" stroke-linecap="round"/>
      <line x1="174" y1="64" x2="194" y2="64" stroke="#000AA1" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  },
  eletrico: {
    label: "ELÉTRICO & ELETRÔNICO",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="46" y="34" width="128" height="84" rx="10" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.5"/>
      <rect x="64" y="22" width="20" height="12" rx="2" fill="#000AA1"/>
      <rect x="136" y="22" width="20" height="12" rx="2" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <path d="M116 48L94 78h16l-8 26 26-34h-16l4-22Z" fill="#FFBA00" stroke="#000AA1" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="66" cy="100" r="5" fill="#000AA1"/>
      <circle cx="154" cy="100" r="5" fill="#000AA1"/>
    </svg>`
  },
  elevacao: {
    label: "ELEVAÇÃO & TORRE",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="52" y="18" width="14" height="114" rx="3" fill="#000AA1"/>
      <rect x="74" y="28" width="12" height="104" rx="3" fill="#DBEAFE" stroke="#000AA1" stroke-width="2"/>
      <path d="M86 98h78a8 8 0 0 1 8 8v8H86V98Z" fill="#FFBA00" stroke="#000AA1" stroke-width="2.5"/>
      <rect x="86" y="46" width="14" height="54" rx="2" fill="#FFBA00" stroke="#000AA1" stroke-width="2.5"/>
      <line x1="60" y1="30" x2="60" y2="120" stroke="#FFBA00" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="112" cy="70" r="14" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.2"/>
      <circle cx="112" cy="70" r="5" fill="#000AA1"/>
    </svg>`
  },
  hidraulico: {
    label: "SISTEMA HIDRÁULICO",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="34" y="54" width="102" height="44" rx="6" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.5"/>
      <rect x="136" y="67" width="46" height="18" rx="3" fill="#FFBA00" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="186" cy="76" r="10" fill="#FFFFFF" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="186" cy="76" r="4" fill="#000AA1"/>
      <circle cx="28" cy="76" r="8" fill="#FFFFFF" stroke="#000AA1" stroke-width="2.5"/>
      <line x1="56" y1="40" x2="56" y2="54" stroke="#000AA1" stroke-width="3"/>
      <line x1="112" y1="40" x2="112" y2="54" stroke="#000AA1" stroke-width="3"/>
      <rect x="48" y="34" width="16" height="8" rx="2" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <rect x="104" y="34" width="16" height="8" rx="2" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
    </svg>`
  },
  filtros: {
    label: "FILTRAGEM INDUSTRIAL",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="74" y="24" width="72" height="102" rx="10" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.5"/>
      <rect x="70" y="20" width="80" height="14" rx="4" fill="#000AA1"/>
      <rect x="70" y="116" width="80" height="14" rx="4" fill="#000AA1"/>
      <line x1="88" y1="34" x2="88" y2="116" stroke="#000AA1" stroke-width="2"/>
      <line x1="102" y1="34" x2="102" y2="116" stroke="#FFBA00" stroke-width="3"/>
      <line x1="116" y1="34" x2="116" y2="116" stroke="#000AA1" stroke-width="2"/>
      <line x1="130" y1="34" x2="130" y2="116" stroke="#FFBA00" stroke-width="3"/>
    </svg>`
  },
  rodagem: {
    label: "RODAS, PNEUS & CUBOS",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="75" r="52" fill="#1F2024" stroke="#000AA1" stroke-width="3"/>
      <circle cx="110" cy="75" r="32" fill="#FFBA00" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="110" cy="75" r="14" fill="#FFFFFF" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="110" cy="52" r="3.5" fill="#000AA1"/>
      <circle cx="110" cy="98" r="3.5" fill="#000AA1"/>
      <circle cx="87" cy="75" r="3.5" fill="#000AA1"/>
      <circle cx="133" cy="75" r="3.5" fill="#000AA1"/>
    </svg>`
  },
  "vedacoes-rolamentos": {
    label: "VEDAÇÕES & ROLAMENTOS",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="75" r="48" fill="#EEF2FF" stroke="#000AA1" stroke-width="3"/>
      <circle cx="110" cy="75" r="26" fill="#FFFFFF" stroke="#000AA1" stroke-width="3"/>
      <circle cx="110" cy="38" r="7" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <circle cx="110" cy="112" r="7" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <circle cx="73" cy="75" r="7" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <circle cx="147" cy="75" r="7" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <circle cx="84" cy="49" r="7" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <circle cx="136" cy="49" r="7" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <circle cx="84" cy="101" r="7" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
      <circle cx="136" cy="101" r="7" fill="#FFBA00" stroke="#000AA1" stroke-width="2"/>
    </svg>`
  },
  "cabine-chassi": {
    label: "CABINE & CHASSI",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M74 28h28a10 10 0 0 1 10 10v52h44a10 10 0 0 1 10 10v16H74V28Z" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="64" y="116" width="108" height="12" rx="4" fill="#FFBA00" stroke="#000AA1" stroke-width="2.5"/>
      <line x1="90" y1="42" x2="90" y2="96" stroke="#000AA1" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="112" y1="102" x2="152" y2="102" stroke="#000AA1" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`
  },
  freios: {
    label: "SISTEMA DE FREIOS",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="110" cy="75" r="46" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.5"/>
      <path d="M72 44A44 44 0 0 0 72 106" stroke="#FFBA00" stroke-width="10" stroke-linecap="round"/>
      <path d="M148 44A44 44 0 0 1 148 106" stroke="#FFBA00" stroke-width="10" stroke-linecap="round"/>
      <rect x="95" y="42" width="30" height="14" rx="4" fill="#000AA1"/>
      <circle cx="110" cy="78" r="14" fill="#FFFFFF" stroke="#000AA1" stroke-width="2.5"/>
    </svg>`
  },
  fixacao: {
    label: "FIXAÇÃO & CONEXÕES",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="84,30 136,30 154,60 136,90 84,90 66,60" fill="#FFBA00" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="110" cy="60" r="14" fill="#FFFFFF" stroke="#000AA1" stroke-width="2.5"/>
      <rect x="94" y="90" width="32" height="36" rx="4" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.5"/>
      <line x1="94" y1="102" x2="126" y2="102" stroke="#000AA1" stroke-width="2"/>
      <line x1="94" y1="114" x2="126" y2="114" stroke="#000AA1" stroke-width="2"/>
    </svg>`
  },
  direcao: {
    label: "DIREÇÃO & EIXO",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="66" width="132" height="18" rx="6" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.5"/>
      <rect x="34" y="42" width="18" height="66" rx="5" fill="#FFBA00" stroke="#000AA1" stroke-width="2.5"/>
      <rect x="168" y="42" width="18" height="66" rx="5" fill="#FFBA00" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="110" cy="75" r="16" fill="#FFFFFF" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="110" cy="75" r="6" fill="#000AA1"/>
    </svg>`
  },
  consumiveis: {
    label: "LUBRIFICANTES & OFICINA",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="68" y="34" width="84" height="92" rx="8" fill="#000AA1"/>
      <rect x="76" y="56" width="68" height="44" rx="4" fill="#FFBA00"/>
      <rect x="86" y="22" width="24" height="12" rx="3" fill="#DBEAFE" stroke="#000AA1" stroke-width="2"/>
      <path d="M110 66c6 8 10 13 10 18a10 10 0 0 1-20 0c0-5 4-10 10-18Z" fill="#000AA1"/>
    </svg>`
  },
  outras: {
    label: "SEGURANÇA & ACESSÓRIOS",
    svg: `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M110 24l50 20v34c0 30-21 50-50 58-29-8-50-28-50-58V44l50-20Z" fill="#EEF2FF" stroke="#000AA1" stroke-width="2.5"/>
      <circle cx="110" cy="76" r="20" fill="#FFBA00" stroke="#000AA1" stroke-width="2.5"/>
      <path d="M101 76l6 6 13-14" stroke="#000AA1" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  }
};

export function renderPartVisual(part, sizeClass = "card-visual") {
  if (part.imageUrl && part.imageUrl.trim()) {
    const safeUrl = part.imageUrl.replace(/"/g, "&quot;");
    const safeName = (part.name || "Peça").replace(/"/g, "&quot;");
    return `
      <div class="${sizeClass} has-photo">
        <img src="${safeUrl}" alt="${safeName}" loading="lazy" onerror="this.parentElement.classList.remove('has-photo'); this.remove();" />
      </div>
    `;
  }
  const visual = CATEGORY_VISUALS[part.category] || CATEGORY_VISUALS.outras;
  return `
    <div class="${sizeClass} is-blueprint">
      <div class="blueprint-grid"></div>
      ${visual.svg}
      <span class="blueprint-tag">${visual.label}</span>
    </div>
  `;
}
