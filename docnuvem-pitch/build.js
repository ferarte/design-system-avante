// Docnuvem — Apresentação para Parceiro Estratégico
// Tipografia: Sequel Sans (incorporada via fontes embed após build)

const pptxgen = require("pptxgenjs");
const path = require("path");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE"; // 13.33 x 7.5 inches
pptx.title = "Docnuvem — Parceria Estratégica";
pptx.company = "Docnuvem";

// ---------- Paleta da identidade visual extraída do folder ----------
const C = {
  navy: "010D1D",
  ink: "0A0E2C",
  white: "FFFFFF",
  off: "F4F4F6",
  gray: "8A8A8E",
  grayLight: "C8C8CC",
  blue: "3F62AB",
  blueLight: "8AA8DC",
  bluePale: "DDE6F4"
};

// ---------- Tipografia Sequel Sans (cada peso é uma família própria) ----------
const F = {
  black:    "Sequel Sans Black Disp",
  sbDisp:   "Sequel Sans Semi Bold Disp",
  romanDisp:"Sequel Sans Roman Disp",
  bold:     "Sequel Sans Bold Body",
  sb:       "Sequel Sans Semi Bold Body",
  medium:   "Sequel Sans Medium Body",
  roman:    "Sequel Sans Roman Body",
  light:    "Sequel Sans Light Body"
};

const ASSETS = path.resolve(__dirname, "assets");
const logoWhite = path.join(ASSETS, "logo_white.png");
const logoBlack = path.join(ASSETS, "logo_black.png");
const womanPhoto = path.join(ASSETS, "woman_panel.png");
const dashboard = path.join(ASSETS, "page2_img0.png");

// ===================================================================
// SLIDE 1 — Capa
// ===================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.navy };

  s.addImage({ path: womanPhoto, x: 0, y: 0, w: 5.2, h: 7.5 });

  s.addShape("rect", {
    x: 0, y: 6.4, w: 5.2, h: 1.1,
    fill: { color: C.navy }, line: { color: C.navy }
  });

  s.addText("Transforme como o seu negócio gerencia documentos, processos e assinaturas.", {
    x: 0.4, y: 6.45, w: 4.6, h: 0.7,
    fontFace: F.bold, fontSize: 14,
    color: C.white, align: "left", valign: "top",
    lineSpacingMultiple: 1.2
  });

  s.addImage({ path: logoWhite, x: 0.4, y: 7.1, w: 1.4, h: 0.32 });

  s.addText("APRESENTAÇÃO PARA PARCERIA ESTRATÉGICA", {
    x: 6.0, y: 1.8, w: 6.8, h: 0.4,
    fontFace: F.sb, fontSize: 11, color: C.blueLight, charSpacing: 4
  });

  s.addShape("line", {
    x: 6.0, y: 2.3, w: 0.8, h: 0, line: { color: C.blue, width: 2.5 }
  });

  s.addText("A plataforma que digitaliza, organiza\ne automatiza seus documentos com\nsegurança e eficiência.", {
    x: 6.0, y: 2.55, w: 6.8, h: 2.0,
    fontFace: F.bold, fontSize: 24,
    color: C.white, align: "left", valign: "top",
    lineSpacingMultiple: 1.2
  });

  const heroStats = [
    { v: "+10 M",    l: "Documentos" },
    { v: "+ 2 Mil",  l: "Empresas" },
    { v: "+500 Mil", l: "Assinaturas" },
    { v: "+ 5 Mil",  l: "Usuários" }
  ];
  heroStats.forEach((st, i) => {
    const cx = 6.0 + i * 1.7;
    s.addText(st.v, {
      x: cx, y: 5.3, w: 1.6, h: 0.45,
      fontFace: F.bold, fontSize: 18, color: C.blueLight
    });
    s.addText(st.l, {
      x: cx, y: 5.75, w: 1.6, h: 0.3,
      fontFace: F.roman, fontSize: 10, color: C.white
    });
  });

  s.addText("docnuvem.com.br", {
    x: 6.0, y: 7.1, w: 6.8, h: 0.3,
    fontFace: F.roman, fontSize: 11, color: C.white
  });
}

// ===================================================================
// SLIDE 2 — Simples, seguro e inteligente
// ===================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.white };

  s.addShape("rect", {
    x: 0, y: 0, w: 4.5, h: 7.5, fill: { color: C.navy }, line: { color: C.navy }
  });

  s.addText("Simples,\nseguro e\ninteligente.", {
    x: 0.5, y: 2.6, w: 3.8, h: 2.4,
    fontFace: F.black, fontSize: 40,
    color: C.white, lineSpacingMultiple: 1.1
  });

  s.addImage({ path: logoWhite, x: 0.5, y: 6.65, w: 1.5, h: 0.4 });

  s.addText("Nossos Números", {
    x: 5.0, y: 0.7, w: 7.8, h: 0.45,
    fontFace: F.bold, fontSize: 22, color: C.navy
  });

  s.addText(
    "Somos uma empresa focada em transformar digitalmente negócios " +
    "através de uma solução completa, eficiente e intuitiva.",
    {
      x: 5.0, y: 1.2, w: 7.8, h: 0.9,
      fontFace: F.roman, fontSize: 14, color: C.gray, lineSpacingMultiple: 1.3
    }
  );

  s.addShape("line", {
    x: 5.0, y: 2.25, w: 7.8, h: 0,
    line: { color: C.grayLight, width: 0.75 }
  });

  const stats = [
    { v: "+10 M",     l: "Documentos armazenados" },
    { v: "+ 2 Mil",   l: "Empresas geridas" },
    { v: "+ 500 Mil", l: "Assinaturas realizadas" },
    { v: "+ 5 Mil",   l: "Usuários ativos" }
  ];

  const startX = 5.0, startY = 2.6, colW = 3.9, rowH = 1.7;
  stats.forEach((st, i) => {
    const cx = startX + (i % 2) * colW;
    const cy = startY + Math.floor(i / 2) * rowH;
    s.addText(st.v, {
      x: cx, y: cy, w: colW - 0.2, h: 0.8,
      fontFace: F.bold, fontSize: 42, color: C.blue
    });
    s.addText(st.l, {
      x: cx, y: cy + 0.85, w: colW - 0.2, h: 0.35,
      fontFace: F.roman, fontSize: 13, color: C.navy
    });
  });

  s.addText("Revolucionamos a gestão digital com um sistema confiável e eficiente, que digitaliza documentos, processos e assinaturas com segurança e praticidade.", {
    x: 5.0, y: 6.4, w: 7.8, h: 0.85,
    fontFace: F.roman, fontSize: 11, italic: true, color: C.gray, lineSpacingMultiple: 1.3
  });
}

// ===================================================================
// SLIDE 3 — Pilares essenciais
// ===================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.off };

  s.addText("Pilares essenciais para a", {
    x: 0.6, y: 0.6, w: 12.0, h: 0.5,
    fontFace: F.roman, fontSize: 22, color: C.gray
  });
  s.addText("transformação digital do seu negócio", {
    x: 0.6, y: 1.05, w: 12.0, h: 0.6,
    fontFace: F.bold, fontSize: 30, color: C.navy
  });

  s.addShape("line", {
    x: 0.6, y: 1.85, w: 1.0, h: 0, line: { color: C.blue, width: 2.5 }
  });

  const pilares = [
    { t: "Automação Inteligente",
      d: "Fluxos automatizados que eliminam tarefas manuais e reduzem erros." },
    { t: "Decisão Orientada por Dados",
      d: "Dados estruturados que direcionam gestão e crescimento do negócio." },
    { t: "Escalabilidade Operacional",
      d: "Estrutura digital que permite crescer sem aumentar a complexidade." },
    { t: "Segurança de Dados",
      d: "Proteção, controle de acesso e integridade dos dados empresariais." }
  ];

  const cardW = 5.85, cardH = 2.1;
  const gx = 0.6, gy = 2.25, gap = 0.2;
  pilares.forEach((p, i) => {
    const cx = gx + (i % 2) * (cardW + gap);
    const cy = gy + Math.floor(i / 2) * (cardH + gap);

    s.addShape("roundRect", {
      x: cx, y: cy, w: cardW, h: cardH,
      fill: { color: C.white },
      line: { color: C.grayLight, width: 0.5 },
      rectRadius: 0.08
    });

    s.addShape("ellipse", {
      x: cx + 0.4, y: cy + 0.4, w: 0.55, h: 0.55,
      fill: { color: C.blue }, line: { color: C.blue }
    });
    s.addText(String(i + 1).padStart(2, "0"), {
      x: cx + 0.4, y: cy + 0.4, w: 0.55, h: 0.55,
      fontFace: F.bold, fontSize: 14, color: C.white,
      align: "center", valign: "middle"
    });

    s.addText(p.t, {
      x: cx + 1.15, y: cy + 0.4, w: cardW - 1.4, h: 0.55,
      fontFace: F.bold, fontSize: 18, color: C.navy, valign: "middle"
    });
    s.addText(p.d, {
      x: cx + 1.15, y: cy + 1.0, w: cardW - 1.4, h: 1.0,
      fontFace: F.roman, fontSize: 14, color: C.gray, lineSpacingMultiple: 1.3
    });
  });

  s.addImage({ path: logoBlack, x: 11.4, y: 7.15, w: 1.3, h: 0.3 });
}

// ===================================================================
// SLIDE 4 — Plataforma & Funcionalidades
// ===================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.white };

  s.addText("Funcionalidades que se complementam", {
    x: 0.6, y: 0.5, w: 12.0, h: 0.5,
    fontFace: F.bold, fontSize: 26, color: C.navy
  });
  s.addText("e geram valor para sua empresa", {
    x: 0.6, y: 1.0, w: 12.0, h: 0.45,
    fontFace: F.roman, fontSize: 18, color: C.gray
  });

  s.addShape("rect", {
    x: 0.6, y: 1.85, w: 6.0, h: 5.65,
    fill: { color: C.off }, line: { color: C.grayLight, width: 0.5 }
  });
  s.addImage({
    path: dashboard, x: 0.85, y: 2.15, w: 5.5, h: 2.75,
    sizing: { type: "contain", w: 5.5, h: 2.75 }
  });
  s.addText("Painel administrativo Docnuvem", {
    x: 0.85, y: 5.1, w: 5.5, h: 0.4,
    fontFace: F.bold, fontSize: 14, color: C.navy
  });
  s.addShape("line", {
    x: 0.85, y: 5.55, w: 0.6, h: 0, line: { color: C.blue, width: 1.5 }
  });
  s.addText("Gestão centralizada de assinaturas, checklists, contratos e solicitações em tempo real.", {
    x: 0.85, y: 5.7, w: 5.5, h: 1.5,
    fontFace: F.roman, fontSize: 12, color: C.gray, lineSpacingMultiple: 1.35
  });

  const features = [
    "Drive para gestão e guarda de documentos",
    "Assistente IADoc",
    "Cadastro de Templates Documentais",
    "Controle de vencimentos e prazos",
    "Sistema workflow",
    "Quadro Kanban/CRM",
    "Assinador Digital",
    "Solução White Label"
  ];

  const fx = 7.0, fy = 1.85, fw = 5.7, rh = 0.6;
  features.forEach((f, i) => {
    const cy = fy + i * rh;
    s.addShape("ellipse", {
      x: fx, y: cy + 0.16, w: 0.28, h: 0.28,
      fill: { color: C.blue }, line: { color: C.blue }
    });
    s.addText("✓", {
      x: fx, y: cy + 0.16, w: 0.28, h: 0.28,
      fontFace: F.bold, fontSize: 9, color: C.white,
      align: "center", valign: "middle"
    });
    s.addText(f, {
      x: fx + 0.45, y: cy + 0.07, w: fw - 0.45, h: 0.5,
      fontFace: F.roman, fontSize: 15, color: C.navy, valign: "middle"
    });
  });
}

// ===================================================================
// SLIDE 5 — Segurança, auditoria e conformidade
// ===================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.navy };

  s.addText("Segurança, auditoria e conformidade", {
    x: 0.6, y: 0.6, w: 12.0, h: 0.6,
    fontFace: F.bold, fontSize: 30, color: C.white
  });
  s.addText("Tecnologia confiável, eficiente e em conformidade com a LGPD.", {
    x: 0.6, y: 1.25, w: 12.0, h: 0.5,
    fontFace: F.roman, fontSize: 16, color: C.blueLight
  });

  s.addShape("line", {
    x: 0.6, y: 1.95, w: 1.0, h: 0, line: { color: C.blue, width: 2.5 }
  });

  const items = [
    { t: "Proteção de Dados",
      d: "Criptografia avançada com backups diários para garantir disponibilidade e integridade das informações." },
    { t: "Auditoria e Controle de Versões",
      d: "Gestão de todos os acessos, ações e versões documentais em tempo real." },
    { t: "Infraestrutura Segura",
      d: "Conformidade com a LGPD e normas de segurança digital." }
  ];

  const cardW = 4.0, cardH = 4.4;
  const gy = 2.5, gap = 0.2, gx = 0.6;
  items.forEach((it, i) => {
    const cx = gx + i * (cardW + gap);

    s.addShape("roundRect", {
      x: cx, y: gy, w: cardW, h: cardH,
      fill: { color: "111A33" }, line: { color: "1F2A4D", width: 0.5 },
      rectRadius: 0.1
    });

    s.addText(String(i + 1).padStart(2, "0"), {
      x: cx + 0.4, y: gy + 0.35, w: 1.6, h: 0.75,
      fontFace: F.black, fontSize: 42, color: C.blue
    });

    s.addText(it.t, {
      x: cx + 0.4, y: gy + 1.25, w: cardW - 0.8, h: 1.1,
      fontFace: F.bold, fontSize: 18, color: C.white,
      valign: "top", lineSpacingMultiple: 1.15
    });

    s.addShape("line", {
      x: cx + 0.4, y: gy + 2.4, w: 0.7, h: 0,
      line: { color: C.blue, width: 1.5 }
    });

    s.addText(it.d, {
      x: cx + 0.4, y: gy + 2.55, w: cardW - 0.8, h: 1.7,
      fontFace: F.roman, fontSize: 13, color: C.blueLight, lineSpacingMultiple: 1.35
    });
  });

  s.addImage({ path: logoWhite, x: 11.4, y: 6.95, w: 1.3, h: 0.35 });
}

// ===================================================================
// SLIDE 6 — CTA + Contato
// ===================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.navy };

  s.addImage({ path: womanPhoto, x: 0, y: 0, w: 5.2, h: 7.5 });

  s.addText("Vamos transformar\nnegócios juntos.", {
    x: 5.9, y: 1.7, w: 7.0, h: 1.8,
    fontFace: F.bold, fontSize: 38, color: C.white,
    lineSpacingMultiple: 1.1
  });

  s.addText("A plataforma que digitaliza, organiza e automatiza seus documentos com segurança e eficiência.", {
    x: 5.9, y: 3.5, w: 7.0, h: 1.0,
    fontFace: F.roman, fontSize: 16, color: C.blueLight, lineSpacingMultiple: 1.3
  });

  s.addShape("line", {
    x: 5.9, y: 4.65, w: 1.0, h: 0, line: { color: C.blue, width: 2.5 }
  });

  s.addText("Solicite uma demonstração", {
    x: 5.9, y: 4.85, w: 7.0, h: 0.4,
    fontFace: F.bold, fontSize: 14, color: C.white
  });
  s.addText("Veja como podemos transformar seu negócio.", {
    x: 5.9, y: 5.25, w: 7.0, h: 0.4,
    fontFace: F.roman, fontSize: 14, color: C.blueLight
  });

  s.addText("igor.pedroso@docnuvem.com.br", {
    x: 5.9, y: 5.85, w: 7.0, h: 0.4,
    fontFace: F.bold, fontSize: 16, color: C.white
  });
  s.addText("docnuvem.com.br", {
    x: 5.9, y: 6.25, w: 7.0, h: 0.4,
    fontFace: F.roman, fontSize: 14, color: C.blueLight
  });

  s.addImage({ path: logoWhite, x: 11.4, y: 7.0, w: 1.4, h: 0.32 });
}

pptx.writeFile({ fileName: "Docnuvem_Parceria_Estrategica.pptx" })
  .then(fn => console.log("Saved:", fn));
