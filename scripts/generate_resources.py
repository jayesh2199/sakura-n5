#!/usr/bin/env python3
"""Generate original SakuraN5 downloadable PDF study notes & PPTX lesson decks
from the platform's own verified JS data snapshot (/tmp/sakura_export.json).
Embeds IPAPGothic TTF for crisp Japanese Unicode rendering (zero missing glyphs).
"""
import json
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
)
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

OUT_DIR = "/home/antigravity/sakura-n5/public/resources"
FONT_PATH = "/usr/share/fonts/opentype/ipafont-gothic/ipagp.ttf"

os.makedirs(OUT_DIR, exist_ok=True)
pdfmetrics.registerFont(TTFont("JP", FONT_PATH))

# Sakura Stationery Palette
SAKURA = colors.HexColor("#E27D9B")
SAKURA_SOFT = colors.HexColor("#FDEBF1")
SAKURA_DEEP = colors.HexColor("#A13D5E")
MATCHA = colors.HexColor("#4F8A60")
MATCHA_SOFT = colors.HexColor("#EAF5ED")
BLUE_SOFT = colors.HexColor("#EBF4FC")
INK = colors.HexColor("#3A302D")
MUTED = colors.HexColor("#756660")
BORDER = colors.HexColor("#E6D9CE")
CREAM = colors.HexColor("#FFFAF5")

ST_TITLE = ParagraphStyle("Title", fontName="JP", fontSize=20, leading=26, textColor=SAKURA_DEEP, spaceAfter=6)
ST_SUB = ParagraphStyle("Sub", fontName="JP", fontSize=10, leading=15, textColor=MUTED, spaceAfter=12)
ST_H2 = ParagraphStyle("H2", fontName="JP", fontSize=13, leading=18, textColor=SAKURA_DEEP, spaceBefore=10, spaceAfter=5)
ST_BODY = ParagraphStyle("Body", fontName="JP", fontSize=9.5, leading=14.5, textColor=INK, spaceAfter=4)
ST_SMALL = ParagraphStyle("Small", fontName="JP", fontSize=8.5, leading=12.5, textColor=MUTED)
ST_CELL = ParagraphStyle("Cell", fontName="JP", fontSize=8.5, leading=12, textColor=INK)
ST_CELL_JP = ParagraphStyle("CellJP", fontName="JP", fontSize=10.5, leading=14, textColor=INK)
ST_CELL_HDR = ParagraphStyle("CellHdr", fontName="JP", fontSize=8.5, leading=12, textColor=colors.white)

def esc(s):
    return str(s or "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

def draw_chrome(canvas, doc, header_label):
    canvas.saveState()
    w, h = A4
    # Top sakura bar
    canvas.setFillColor(SAKURA)
    canvas.rect(0, h - 8 * mm, w, 8 * mm, fill=1, stroke=0)
    canvas.setFont("JP", 8)
    canvas.setFillColor(MUTED)
    canvas.drawString(16 * mm, h - 14 * mm, f"SakuraN5 (さくらN5) · {header_label}")
    # Footer
    canvas.setStrokeColor(BORDER)
    canvas.line(16 * mm, 13 * mm, w - 16 * mm, 13 * mm)
    canvas.drawString(16 * mm, 8.5 * mm, "Original self-study resource · https://jayesh2199.github.io/sakura-n5/")
    canvas.drawRightString(w - 16 * mm, 8.5 * mm, f"Page {doc.page}")
    canvas.restoreState()

def make_doc(filename, header_label):
    path = os.path.join(OUT_DIR, filename)
    doc = SimpleDocTemplate(
        path, pagesize=A4,
        leftMargin=16 * mm, rightMargin=16 * mm,
        topMargin=20 * mm, bottomMargin=18 * mm,
        title=f"SakuraN5 - {header_label}",
        author="SakuraN5",
    )
    def _on_page(c, d):
        draw_chrome(c, d, header_label)
    return doc, path, _on_page

def build_kana_pdf(data):
    doc, path, on_page = make_doc("sakuran5-hiragana-katakana-guide.pdf", "Hiragana & Katakana Visual Guide")
    story = [
        Paragraph("Complete Hiragana &amp; Katakana Visual Guide", ST_TITLE),
        Paragraph("ひらがな・カタカナ マスターガイド — All 46 basic characters, dakuten/handakuten, yōon combos, and tricky pairs.", ST_SUB),
        Paragraph("1. Basic 46 Hiragana (ひらがな)", ST_H2),
    ]
    h_rows = [[Paragraph("Char", ST_CELL_HDR), Paragraph("Romaji", ST_CELL_HDR), Paragraph("Strokes", ST_CELL_HDR), Paragraph("Example", ST_CELL_HDR), Paragraph("Memory Trick", ST_CELL_HDR)]]
    for h in data["hiragana"]:
        ex = h["examples"][0] if h.get("examples") else {}
        h_rows.append([
            Paragraph(esc(h["char"]), ST_CELL_JP),
            Paragraph(esc(h["romaji"]), ST_CELL),
            Paragraph(str(h["strokes"]), ST_CELL),
            Paragraph(esc(f"{ex.get('word','')} ({ex.get('meaning','')})"), ST_CELL),
            Paragraph(esc(h["mnemonic"]), ST_CELL),
        ])
    t = Table(h_rows, colWidths=[18*mm, 20*mm, 14*mm, 44*mm, 82*mm], repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), SAKURA_DEEP),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, CREAM]),
        ("GRID", (0, 0), (-1, -1), 0.4, BORDER),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    story += [t, PageBreak(), Paragraph("2. Basic 46 Katakana (カタカナ)", ST_H2)]
    k_rows = [[Paragraph("Char", ST_CELL_HDR), Paragraph("Romaji", ST_CELL_HDR), Paragraph("Strokes", ST_CELL_HDR), Paragraph("Loanword Example", ST_CELL_HDR), Paragraph("Memory Trick", ST_CELL_HDR)]]
    for k in data["katakana"]:
        ex = k["examples"][0] if k.get("examples") else {}
        k_rows.append([
            Paragraph(esc(k["char"]), ST_CELL_JP),
            Paragraph(esc(k["romaji"]), ST_CELL),
            Paragraph(str(k["strokes"]), ST_CELL),
            Paragraph(esc(f"{ex.get('word','')} ({ex.get('meaning','')})"), ST_CELL),
            Paragraph(esc(k["mnemonic"]), ST_CELL),
        ])
    t2 = Table(k_rows, colWidths=[18*mm, 20*mm, 14*mm, 46*mm, 80*mm], repeatRows=1)
    t2.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), MATCHA),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, MATCHA_SOFT]),
        ("GRID", (0, 0), (-1, -1), 0.4, BORDER),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    story += [t2, Spacer(1, 8), Paragraph("3. Key Pronunciation & Confused-Pair Tips", ST_H2)]
    for rule in data["hiraRules"] + data["kataRules"]:
        story.append(Paragraph(f"<b>{esc(rule['title'])}</b> — {esc(rule['summary'])}", ST_BODY))
    doc.build(story, onFirstPage=on_page, onLaterPages=on_page)
    return path

def build_particles_pdf(data):
    doc, path, on_page = make_doc("sakuran5-essential-particles-notes.pdf", "15 Essential Particles Notes")
    particles = [g for g in data["grammar"] if g["category"] == "Particles"]
    story = [
        Paragraph("The 15 Essential Japanese Particles", ST_TITLE),
        Paragraph("じょし まとめノート — Original beginner explanations, formulas, natural examples, and common mistakes.", ST_SUB),
    ]
    for g in particles:
        block = [
            Paragraph(esc(g["title"]), ST_H2),
            Paragraph(f"<b>Pattern:</b> {esc(g['formula'])}", ST_BODY),
            Paragraph(esc(g["summary"]), ST_BODY),
        ]
        for ex in g["examples"][:3]:
            block.append(Paragraph(f"・{esc(ex['jp'])}  ({esc(ex['romaji'])}) — {esc(ex['en'])}", ST_SMALL))
        block.append(Paragraph(f"<i>Watch out:</i> {esc(' / '.join(g['mistakes'][:1]))}  |  <b>Tip:</b> {esc(g['keyTakeaway'])}", ST_SMALL))
        block.append(Spacer(1, 5))
        story.append(KeepTogether(block))
    doc.build(story, onFirstPage=on_page, onLaterPages=on_page)
    return path

def build_grammar_pdf(data):
    doc, path, on_page = make_doc("sakuran5-n5-grammar-handbook.pdf", "Complete Beginner Grammar Handbook")
    story = [
        Paragraph("SakuraN5 Complete Beginner Grammar Handbook", ST_TITLE),
        Paragraph(f"ぶんぽう ハンドブック — All {len(data['grammar'])} original lessons covering JLPT N5 &amp; essential beginner patterns.", ST_SUB),
        Paragraph("Note: Independently authored curriculum informed by high-level beginner concepts. Not copied from any textbook.", ST_SMALL),
        Spacer(1, 6),
    ]
    for i, g in enumerate(data["grammar"], 1):
        lvl = g.get("level", "JLPT N5")
        block = [
            Paragraph(f"{i}. {esc(g['title'])}  [{esc(g['category'])} · {esc(lvl)}]", ST_H2),
            Paragraph(f"<b>Formula:</b> {esc(g['formula'])}", ST_BODY),
            Paragraph(esc(g["summary"]), ST_BODY),
        ]
        for ex in g["examples"][:2]:
            block.append(Paragraph(f"・{esc(ex['jp'])} — {esc(ex['en'])}", ST_SMALL))
        block.append(Paragraph(f"<b>Key takeaway:</b> {esc(g['keyTakeaway'])}", ST_SMALL))
        block.append(Spacer(1, 3))
        story.append(KeepTogether(block))
    doc.build(story, onFirstPage=on_page, onLaterPages=on_page)
    return path

def build_vocab_pdf(data):
    doc, path, on_page = make_doc("sakuran5-n5-vocabulary-sheet.pdf", "Curated Vocabulary Revision Sheet")
    story = [
        Paragraph("Curated JLPT N5 Vocabulary Revision Sheet", ST_TITLE),
        Paragraph(f"ごい リスト — {len(data['vocab'])} verified beginner words. (Curated study list — JLPT publishes no exhaustive official list.)", ST_SUB),
    ]
    rows = [[Paragraph("Japanese", ST_CELL_HDR), Paragraph("Reading", ST_CELL_HDR), Paragraph("Romaji", ST_CELL_HDR), Paragraph("English Meaning", ST_CELL_HDR), Paragraph("Category", ST_CELL_HDR)]]
    for v in data["vocab"]:
        rows.append([
            Paragraph(esc(v["jp"]), ST_CELL_JP),
            Paragraph(esc(v["reading"]), ST_CELL),
            Paragraph(esc(v["romaji"]), ST_CELL),
            Paragraph(esc(v["en"]), ST_CELL),
            Paragraph(esc(v["category"]), ST_CELL),
        ])
    t = Table(rows, colWidths=[30*mm, 34*mm, 32*mm, 50*mm, 32*mm], repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), SAKURA_DEEP),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, CREAM]),
        ("GRID", (0, 0), (-1, -1), 0.35, BORDER),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 3),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
    ]))
    story.append(t)
    doc.build(story, onFirstPage=on_page, onLaterPages=on_page)
    return path

def build_kanji_pdf(data):
    doc, path, on_page = make_doc("sakuran5-n5-kanji-worksheet.pdf", "Printable Kanji Study Worksheet")
    story = [
        Paragraph("Printable Kanji Study &amp; Writing Grid Worksheet", ST_TITLE),
        Paragraph(f"かんじ れんしゅう — {len(data['kanji'])} curated beginner kanji with readings, strokes, mnemonics &amp; practice boxes.", ST_SUB),
    ]
    rows = [[Paragraph("Kanji", ST_CELL_HDR), Paragraph("Meaning / Strokes", ST_CELL_HDR), Paragraph("Readings (On / Kun)", ST_CELL_HDR), Paragraph("Example &amp; Practice Grid", ST_CELL_HDR)]]
    for k in data["kanji"]:
        on_s = "・".join(k.get("onyomi") or []) or "—"
        kun_s = "・".join(k.get("kunyomi") or []) or "—"
        ex = k["vocab"][0] if k.get("vocab") else {}
        rows.append([
            Paragraph(esc(k["char"]), ParagraphStyle("BigK", fontName="JP", fontSize=20, leading=24, alignment=1, textColor=INK)),
            Paragraph(f"<b>{esc(k['meaning'])}</b><br/>{k['strokes']} strokes · {esc(k['radical'])}", ST_CELL),
            Paragraph(f"On: {esc(on_s)}<br/>Kun: {esc(kun_s)}", ST_CELL),
            Paragraph(f"{esc(ex.get('word',''))} ({esc(ex.get('reading',''))}) = {esc(ex.get('meaning',''))}<br/>Practice: □  □  □  □  □  □", ST_CELL),
        ])
    t = Table(rows, colWidths=[22*mm, 42*mm, 44*mm, 70*mm], repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), MATCHA),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, BLUE_SOFT]),
        ("GRID", (0, 0), (-1, -1), 0.4, BORDER),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    story.append(t)
    doc.build(story, onFirstPage=on_page, onLaterPages=on_page)
    return path

# --- PPTX Generator ---
def add_sakura_slide(prs, title, bullets, subtitle="", accent=(226, 125, 155)):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = RGBColor(255, 250, 245)

    # Top accent bar
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), prs.slide_width, Inches(0.28))
    bar.fill.solid()
    bar.fill.fore_color.rgb = RGBColor(*accent)
    bar.line.fill.background()

    # Title
    tb = slide.shapes.add_textbox(Inches(0.65), Inches(0.55), Inches(12), Inches(1.0))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title
    p.font.name = "IPAPGothic"
    p.font.size = Pt(30)
    p.font.bold = True
    p.font.color.rgb = RGBColor(161, 61, 94)

    if subtitle:
        ps = tf.add_paragraph()
        ps.text = subtitle
        ps.font.name = "IPAPGothic"
        ps.font.size = Pt(14)
        ps.font.color.rgb = RGBColor(117, 102, 96)

    # Content card
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.65), Inches(1.75), Inches(12.0), Inches(4.9))
    card.fill.solid()
    card.fill.fore_color.rgb = RGBColor(255, 255, 255)
    card.line.color.rgb = RGBColor(230, 217, 206)

    cb = slide.shapes.add_textbox(Inches(0.95), Inches(2.05), Inches(11.4), Inches(4.35))
    ctf = cb.text_frame
    ctf.word_wrap = True
    for i, b in enumerate(bullets):
        para = ctf.paragraphs[0] if i == 0 else ctf.add_paragraph()
        para.text = f"•  {b}"
        para.font.name = "IPAPGothic"
        para.font.size = Pt(17)
        para.font.color.rgb = RGBColor(58, 48, 45)
        para.space_after = Pt(10)

    ft = slide.shapes.add_textbox(Inches(0.65), Inches(6.95), Inches(12), Inches(0.35))
    fp = ft.text_frame.paragraphs[0]
    fp.text = "SakuraN5 (さくらN5) · Original Japanese Self-Study Deck"
    fp.font.name = "IPAPGothic"
    fp.font.size = Pt(11)
    fp.font.color.rgb = RGBColor(140, 125, 118)

def make_prs():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    return prs

def build_decks(data):
    out = []
    # Deck 1: Foundations
    p1 = make_prs()
    add_sakura_slide(p1, "SakuraN5 · Deck 1: Foundations & Word Order", [
        "Welcome! This beginner deck introduces Japanese sounds, scripts, and your very first sentences.",
        "Goal: Read your first greetings, understand SOV word order, and avoid common pronunciation traps.",
        "All examples are original SakuraN5 teaching material."
    ], "はじめの一歩 · First Steps in Japanese")
    add_sakura_slide(p1, "The 5 Pure Vowels & Mora Rhythm", [
        "あ (a) as in father · い (i) as in meet · う (u) soft & unrounded",
        "え (e) as in pet · お (o) as in more — keep every vowel short and steady!",
        "Every character, small っ, long vowel, and ん takes ONE equal beat (mora).",
        "Example: に・ほ・ん (3 beats), き・っ・て (3 beats vs き・て 2 beats)."
    ], "Equal-beat timing makes your Japanese sound natural immediately.")
    add_sakura_slide(p1, "Japanese Writing Systems (3 Scripts)", [
        "Hiragana (ひらがな): 46 basic sounds for native words & grammar endings.",
        "Katakana (カタカナ): 46 matching sounds for loanwords like コーヒー & ノート.",
        "Kanji (かんじ): Meaning blocks borrowed historically (e.g., 水 water, 日 day/sun).",
        "Start with Hiragana → Katakana → essential N5 kanji!"
    ])
    add_sakura_slide(p1, "Japanese Word Order: Verb Always Last!", [
        "English: I (S) + drink (V) + water (O).",
        "Japanese: 私は (Topic) + 水を (Object) + 飲みます (Verb).",
        "Particles act like sticky labels so you never lose track of who did what.",
        "Add か at the end of ANY polite sentence to make a question!"
    ], "Think Subject → Object → Verb (just like Hindi/Korean).")
    add_sakura_slide(p1, "Must-Know Polite Greetings", [
        "おはようございます (ohayou gozaimasu) — Good morning",
        "こんにちは (konnichiwa) — Hello / Good afternoon",
        "ありがとうございます (arigatou gozaimasu) — Thank you very much",
        "すみません (sumimasen) — Excuse me / Sorry / Thank you",
        "はじめまして。どうぞよろしくお願いします。 — Nice to meet you!"
    ])
    f1 = os.path.join(OUT_DIR, "sakuran5-beginner-deck-foundations.pptx")
    p1.save(f1); out.append(f1)

    # Deck 2: Particles
    p2 = make_prs()
    particles = [g for g in data["grammar"] if g["category"] == "Particles"]
    add_sakura_slide(p2, "SakuraN5 · Deck 2: The 15 Essential Particles", [
        "Particles are the glue of Japanese sentences.",
        "Master: は が を に へ で と も の から まで か ね よ や",
        "Watch pronunciation exceptions: は→wa, へ→e, を→o!"
    ], "じょし · Particle Master Deck", accent=(106, 167, 217))
    for i in range(0, len(particles), 3):
        chunk = particles[i:i+3]
        bullets = []
        for g in chunk:
            ex = g["examples"][0]
            bullets.append(f"{g['title']}  |  {ex['jp']} → {ex['en']}")
        add_sakura_slide(p2, f"Particles Group {(i//3)+1}", bullets, "Practice reading each example aloud once!", accent=(106, 167, 217))
    add_sakura_slide(p2, "Quick Comparison Cheat Sheet", [
        "は (topic: As for X...) vs が (subject / 好き / わかる / ある・いる)",
        "に (time point / existence location) vs で (action location / transport / tool)",
        "と (complete list 'A and B' / with person) vs や (partial list 'A, B, etc.')",
        "ね (agreement 'isn't it?') vs よ (new info 'you know!')"
    ], "Revisit these 4 contrasts often!", accent=(104, 163, 120))
    f2 = os.path.join(OUT_DIR, "sakuran5-beginner-deck-particles.pptx")
    p2.save(f2); out.append(f2)

    # Deck 3: Verbs & te-form
    p3 = make_prs()
    add_sakura_slide(p3, "SakuraN5 · Deck 3: Verb Groups, Polite & て-Form", [
        "Every Japanese verb belongs to 1 of just 3 groups!",
        "Polite endings: ます (present/future) · ません (neg) · ました (past) · ませんでした (past neg).",
        "Master て-form once to unlock requests, permission, prohibition, and 〜ています!"
    ], "どうし · Verb Mastery Deck", accent=(104, 163, 120))
    add_sakura_slide(p3, "The 3 Verb Groups", [
        "Group 3 (Irregular — only 2!): する → します · 来る (くる) → きます",
        "Group 2 (Ru-verbs: -iru/-eru): 食べる → 食べます · 見る → 見ます (drop る!)",
        "Group 1 (U-verbs): 飲む → 飲みます · 書く → 書きます (shift u → i!)",
        "Watch trick Group 1 verbs: 帰る → かえります, 知る → しります, 入る → はいります!"
    ], accent=(104, 163, 120))
    add_sakura_slide(p3, "The て-Form Memory Chant (Group 1)", [
        "う・つ・る  →  って  (買う→買って · 待つ→待って · 帰る→帰って)",
        "む・ぶ・ぬ  →  んで  (飲む→飲んで · 遊ぶ→遊んで)",
        "く  →  いて  (書く→書いて)   |   ぐ  →  いで  (泳ぐ→泳いで)",
        "す  →  して  (話す→話して)   |   Exception: 行く → 行って!"
    ], "Group 2: drop る + て · Group 3: する→して, 来る→きて", accent=(148, 129, 200))
    add_sakura_slide(p3, "5 Power Patterns Built on て-Form", [
        "〜てください: Polite request (ここに書いてください)",
        "〜てもいいですか: Ask permission (座ってもいいですか)",
        "〜てはいけません: Prohibition (ここで食べてはいけません)",
        "〜ています: Ongoing action or state (雨がふっています / 東京に住んでいます)",
        "〜てから: After doing X (帰ってから勉強します)"
    ], accent=(104, 163, 120))
    f3 = os.path.join(OUT_DIR, "sakuran5-beginner-deck-verbs-teform.pptx")
    p3.save(f3); out.append(f3)
    return out

def main():
    with open("/tmp/sakura_export.json", "r", encoding="utf-8") as f:
        data = json.load(f)
    generated = [
        build_kana_pdf(data),
        build_particles_pdf(data),
        build_grammar_pdf(data),
        build_vocab_pdf(data),
        build_kanji_pdf(data),
    ] + build_decks(data)

    for p in generated:
        print(f"OK {os.path.basename(p)}: {os.path.getsize(p)//1024} KB")

if __name__ == "__main__":
    main()
