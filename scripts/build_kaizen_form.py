"""
Gera um PDF A4 com campos editáveis para cadastro de ideias KAIZEN.
Identidade visual: KAIZEN (preto + roxo/amarelo/vermelho) + Avante (rodapé discreto).
"""
from pathlib import Path

from reportlab.lib.colors import Color, HexColor, black, white
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas


ROOT = Path("/Users/fernando/Documents/Design System Avante")
FONTS_TTF = Path("/tmp/kaizen_fonts")
AVANTE_LOGO = "/tmp/logo_avante.png"
OUTPUT = ROOT / "output" / "Formulario_KAIZEN_Avante.pdf"
OUTPUT.parent.mkdir(parents=True, exist_ok=True)


# ─── Tipografia ──────────────────────────────────────────────────────────────
def register_fonts() -> None:
    pdfmetrics.registerFont(TTFont("NHaas-Black", str(FONTS_TTF / "NHaas-Black.ttf")))
    pdfmetrics.registerFont(TTFont("NHaas-Bold", str(FONTS_TTF / "NHaas-Bold.ttf")))
    pdfmetrics.registerFont(TTFont("NHaas-Medium", str(FONTS_TTF / "NHaas-Medium.ttf")))
    pdfmetrics.registerFont(TTFont("NHaas-Regular", str(FONTS_TTF / "NHaas-Regular.ttf")))


# ─── Paleta KAIZEN ───────────────────────────────────────────────────────────
BLACK = HexColor("#0A0A0A")
WHITE = white
PURPLE = HexColor("#7C5CFF")
YELLOW = HexColor("#F5B81F")
RED = HexColor("#F04438")
GRAY_BORDER = HexColor("#1A1A1A")
INPUT_BORDER = HexColor("#B9B9B9")
INPUT_BG = HexColor("#FFFFFF")
LABEL = HexColor("#0A0A0A")
HELPER = HexColor("#6B6B6B")
RULE = HexColor("#E5E5E5")


PAGE_W, PAGE_H = A4  # 595.276 x 841.89


# ─── Helpers ─────────────────────────────────────────────────────────────────
def draw_kaizen_mark(c: canvas.Canvas, x: float, y: float, size: float = 48) -> None:
    """Desenha a marca KAIZEN (KAI sobre ZEN com acentos coloridos).
    Layout (referência Figma): "KAI" + triângulo amarelo na linha de cima;
    semi-círculo roxo + "ZEN" + triângulo vermelho na linha de baixo.
    O ponto (x, y) é o canto inferior-esquerdo do bloco.
    """
    line_h = size
    text_size = size * 0.92
    c.setFont("NHaas-Black", text_size)

    cap_h = text_size * 0.74  # altura aproximada da letra capital
    radius = cap_h / 2

    # Semi-círculo roxo à esquerda do ZEN (flat na direita, curva para a esquerda)
    cx = x + radius
    cy = y + (cap_h - 2 * radius) / 2  # alinhado com a baseline do ZEN
    c.setFillColor(PURPLE)
    # Wedge: bounding-box square, startAng=90, extent=180 → semicírculo esquerdo
    c.wedge(cx - radius, cy, cx + radius, cy + 2 * radius, 90, 180, stroke=0, fill=1)

    # ZEN (linha de baixo, depois do semicírculo)
    zen_x = x + radius + 1  # encosta no flat do semicírculo
    c.setFillColor(WHITE)
    c.drawString(zen_x, y, "ZEN")
    zen_w = c.stringWidth("ZEN", "NHaas-Black", text_size)

    # KAI (linha de cima)
    kai_y = y + line_h
    c.drawString(x, kai_y, "KAI")
    kai_w = c.stringWidth("KAI", "NHaas-Black", text_size)

    # Triângulo amarelo (à direita do I de KAI) — apex top-left, vertical-left, base-bottom
    c.setFillColor(YELLOW)
    tri_h = cap_h * 1.0
    tri_w = tri_h * 0.50
    tri_x = x + kai_w + 3
    p = c.beginPath()
    p.moveTo(tri_x, kai_y)                  # base-esq
    p.lineTo(tri_x + tri_w, kai_y)          # base-dir
    p.lineTo(tri_x, kai_y + tri_h)          # topo-esq (apex)
    p.close()
    c.drawPath(p, stroke=0, fill=1)

    # Triângulo vermelho (à direita do ZEN) — apex top-right, vertical-right, base-bottom
    c.setFillColor(RED)
    rx = zen_x + zen_w + 3
    p2 = c.beginPath()
    p2.moveTo(rx, y)                        # base-esq
    p2.lineTo(rx + tri_w, y)                # base-dir
    p2.lineTo(rx + tri_w, y + tri_h)        # topo-dir (apex)
    p2.close()
    c.drawPath(p2, stroke=0, fill=1)


def draw_header(c: canvas.Canvas) -> float:
    """Desenha o cabeçalho preto com o logo KAIZEN e o título. Retorna o y onde o corpo começa."""
    header_h = 110
    y0 = PAGE_H - header_h

    # Fundo preto
    c.setFillColor(BLACK)
    c.rect(0, y0, PAGE_W, header_h, stroke=0, fill=1)

    # Logo à esquerda
    logo_size = 28  # altura de cada linha (KAI/ZEN)
    logo_x = 36
    logo_y = y0 + (header_h - logo_size * 2) / 2 + 2
    draw_kaizen_mark(c, logo_x, logo_y, size=logo_size)

    # Divisor vertical sutil
    divider_x = 160
    c.setStrokeColor(HexColor("#3A3A3A"))
    c.setLineWidth(0.6)
    c.line(divider_x, y0 + 22, divider_x, y0 + header_h - 22)

    # Título e subtítulo
    title_x = divider_x + 16
    title_y = y0 + header_h - 44
    c.setFillColor(WHITE)
    c.setFont("NHaas-Black", 18)
    c.drawString(title_x, title_y, "FORMULÁRIO DE CADASTRO DE IDEIAS")

    c.setFont("NHaas-Medium", 10)
    c.setFillColor(HexColor("#D9D9D9"))
    c.drawString(title_x, title_y - 16, "Programa KAIZEN  ·  Melhoria contínua na Avante")

    # Faixa colorida fina no rodapé do header (roxo · amarelo · vermelho)
    # Respeita a margem lateral do corpo (36pt) para não sangrar até a borda
    band_margin = 36
    band_y = y0
    band_h = 4
    band_total = PAGE_W - 2 * band_margin
    seg = band_total / 3
    c.setFillColor(PURPLE)
    c.rect(band_margin, band_y, seg, band_h, stroke=0, fill=1)
    c.setFillColor(YELLOW)
    c.rect(band_margin + seg, band_y, seg, band_h, stroke=0, fill=1)
    c.setFillColor(RED)
    c.rect(band_margin + 2 * seg, band_y, seg, band_h, stroke=0, fill=1)

    return y0 - 4  # topo do corpo (logo abaixo da faixa)


def draw_footer(c: canvas.Canvas) -> None:
    """Rodapé discreto com logo Avante."""
    footer_y = 18
    # Linha fina separadora
    c.setStrokeColor(RULE)
    c.setLineWidth(0.5)
    c.line(36, footer_y + 20, PAGE_W - 36, footer_y + 20)

    # Logo Avante (pequeno, à esquerda)
    logo_w = 56
    logo_h = 14
    try:
        c.drawImage(
            AVANTE_LOGO,
            36,
            footer_y,
            width=logo_w,
            height=logo_h,
            mask="auto",
            preserveAspectRatio=True,
        )
    except Exception:
        c.setFillColor(BLACK)
        c.setFont("NHaas-Bold", 9)
        c.drawString(36, footer_y + 3, "avante")

    # Texto à direita
    c.setFillColor(HELPER)
    c.setFont("NHaas-Regular", 8)
    c.drawRightString(
        PAGE_W - 36,
        footer_y + 4,
        "Programa KAIZEN  ·  Documento controlado  ·  Uso interno",
    )


# ─── Componentes de formulário ───────────────────────────────────────────────
def field_label(c: canvas.Canvas, x: float, y: float, text: str, required: bool = True) -> None:
    label = text.upper()
    font, size, tracking = "NHaas-Bold", 8.5, 0.6
    # text object com letter-spacing para legibilidade em caixa alta
    t = c.beginText(x, y)
    t.setFont(font, size)
    t.setFillColor(LABEL)
    t.setCharSpace(tracking)
    t.textOut(label)
    c.drawText(t)
    if required:
        label_w = c.stringWidth(label, font, size) + tracking * max(0, len(label) - 1)
        c.setFillColor(RED)
        c.setFont(font, size)
        c.drawString(x + label_w + 4, y, "*")


def text_input(
    c: canvas.Canvas,
    name: str,
    x: float,
    y: float,
    width: float,
    height: float = 22,
    multiline: bool = False,
    max_len: int = 0,
    tooltip: str = "",
) -> None:
    """Cria um campo de texto editável (AcroForm)."""
    c.acroForm.textfield(
        name=name,
        tooltip=tooltip or name,
        x=x,
        y=y,
        width=width,
        height=height,
        borderColor=INPUT_BORDER,
        fillColor=INPUT_BG,
        textColor=black,
        forceBorder=True,
        borderWidth=0.6,
        fontName="Helvetica",
        fontSize=10 if not multiline else 9.5,
        fieldFlags="multiline" if multiline else "",
        maxlen=max_len if max_len > 0 else None,
    )


def checkbox(c: canvas.Canvas, name: str, x: float, y: float, label: str, size: float = 11) -> float:
    """Cria uma checkbox + label. Retorna o x final (após o label)."""
    c.acroForm.checkbox(
        name=name,
        tooltip=label,
        x=x,
        y=y,
        size=size,
        borderColor=INPUT_BORDER,
        fillColor=WHITE,
        textColor=black,
        forceBorder=True,
        borderWidth=0.6,
        buttonStyle="check",
    )
    c.setFillColor(LABEL)
    c.setFont("NHaas-Medium", 10)
    text_x = x + size + 5
    c.drawString(text_x, y + 2.5, label)
    label_w = c.stringWidth(label, "NHaas-Medium", 10)
    return text_x + label_w


# ─── Layout do formulário ────────────────────────────────────────────────────
def build_form(c: canvas.Canvas) -> None:
    body_top = draw_header(c)
    margin_l = 36
    margin_r = 36
    content_w = PAGE_W - margin_l - margin_r

    # Margem entre cabeçalho e primeiro campo
    y = body_top - 16

    # ---- Linha 1: Título da Ideia (largura cheia) -----------------------------
    label_h = 11
    input_h = 22
    gap_v = 12  # espaçamento vertical entre campos

    field_label(c, margin_l, y - label_h + 2, "Título da Ideia")
    text_input(
        c,
        name="titulo_ideia",
        x=margin_l,
        y=y - label_h - input_h - 2,
        width=content_w,
        height=input_h,
        tooltip="Descreva o título da ideia de forma clara e objetiva",
    )
    y = y - label_h - input_h - 2 - gap_v

    # ---- Linha 2: Tipo (5 checkboxes) -----------------------------------------
    field_label(c, margin_l, y - label_h + 2, "Tipo")
    box_y = y - label_h - 20
    box_size = 11
    types = [
        ("tipo_produtividade", "Produtividade"),
        ("tipo_qualidade", "Qualidade"),
        ("tipo_custo", "Custo"),
        ("tipo_5s", "5S"),
        ("tipo_sustentabilidade", "Sustentabilidade"),
    ]
    # Distribuir uniformemente
    slot_w = content_w / 5
    for i, (key, label) in enumerate(types):
        cx = margin_l + slot_w * i
        c.acroForm.checkbox(
            name=key,
            tooltip=label,
            x=cx,
            y=box_y,
            size=box_size,
            borderColor=INPUT_BORDER,
            fillColor=WHITE,
            textColor=black,
            forceBorder=True,
            borderWidth=0.6,
            buttonStyle="check",
        )
        c.setFillColor(LABEL)
        c.setFont("NHaas-Medium", 10)
        c.drawString(cx + box_size + 5, box_y + 2.5, label)
    y = box_y - gap_v

    # ---- Linha 3: Área Impactada (largura cheia) ------------------------------
    field_label(c, margin_l, y - label_h + 2, "Área Impactada")
    text_input(
        c,
        name="area_impactada",
        x=margin_l,
        y=y - label_h - input_h - 2,
        width=content_w,
        height=input_h,
        tooltip="Ex.: Produção, Qualidade, Logística, RH...",
    )
    y = y - label_h - input_h - 2 - gap_v

    # ---- Linha 4: Integrantes da Equipe (textarea ~3 linhas) ------------------
    ta_h_small = 52
    field_label(c, margin_l, y - label_h + 2, "Integrantes da Equipe")
    text_input(
        c,
        name="integrantes",
        x=margin_l,
        y=y - label_h - ta_h_small - 2,
        width=content_w,
        height=ta_h_small,
        multiline=True,
        tooltip="Liste nome completo e cargo de cada integrante (um por linha)",
    )
    y = y - label_h - ta_h_small - 2 - gap_v

    # ---- Bloco de textareas grandes (4 campos) --------------------------------
    big_fields = [
        ("problema_atual", "Descrição do Problema Atual"),
        ("objetivos", "Objetivos"),
        ("solucao_proposta", "Descrição da Solução Proposta"),
        ("medir_resultado", "Como Pretende Medir o Resultado"),
    ]
    # Espaço disponível até o rodapé
    bottom_limit = 50
    available = y - bottom_limit
    # Para cada campo: label(11) + textarea(h) + gap(12) — h = (available - gaps*4 - labels*4)/4
    per_field_overhead = label_h + gap_v + 2
    ta_h_big = (available - per_field_overhead * len(big_fields)) / len(big_fields)
    ta_h_big = max(60, min(80, ta_h_big))

    for key, label in big_fields:
        field_label(c, margin_l, y - label_h + 2, label)
        text_input(
            c,
            name=key,
            x=margin_l,
            y=y - label_h - ta_h_big - 2,
            width=content_w,
            height=ta_h_big,
            multiline=True,
            tooltip=label,
        )
        y = y - label_h - ta_h_big - 2 - gap_v

    draw_footer(c)


def main() -> None:
    register_fonts()
    c = canvas.Canvas(str(OUTPUT), pagesize=A4)
    c.setTitle("Formulário KAIZEN — Cadastro de Ideias")
    c.setAuthor("Avante Soluções Digitais")
    c.setSubject("Programa KAIZEN de melhoria contínua")
    build_form(c)
    c.showPage()
    c.save()
    print(f"OK → {OUTPUT}")


if __name__ == "__main__":
    main()
