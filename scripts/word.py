from docx import Document
from docx.shared import Mm,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from lxml import html
from pathlib import Path
for lang in ['en','fa']:
    root=html.fromstring(Path('resume.html').read_text(encoding='utf8'))
    for e in root.xpath('//*[@data-fa]'):
        e.text=e.get('data-'+lang)
    d=Document()
    s=d.sections[0]
    s.page_height,s.page_width=Mm(297),Mm(210)
    s.left_margin=s.right_margin=Mm(16)
    s.top_margin=s.bottom_margin=Mm(14)
    for e in root.xpath('//main/*[not(self::ul)] | //main/ul/li'):
        tag=e.tag
        title=tag=='h1'
        heading=tag=='h2'
        p=d.add_paragraph(style='Title' if title else 'Normal')
        fmt=p.paragraph_format
        fmt.space_before=Pt(5 if heading else 0)
        fmt.space_after=Pt(4)
        fmt.line_spacing=1.08
        if lang=='fa' and e.get('class')!='contact':
            p._p.get_or_add_pPr().append(OxmlElement('w:bidi'))
        for br in e.xpath('.//br'): br.tail=' | '+(br.tail or '')
        txt=e.text_content().strip()
        r=p.add_run(('• ' if tag=='li' else '')+txt)
        r.bold=tag in ['h1','h2','h3'] or e.get('class')=='role'
        r.font.name='Arial'
        size=19 if title else 12 if heading else 11
        r.font.size=Pt(size)
        r.font.color.rgb=RGBColor.from_string('453A75' if heading else '121726')
        prop=r._r.get_or_add_rPr()
        prop.rFonts.set(qn('w:cs'),'Arial')
        sz=OxmlElement('w:szCs')
        sz.set(qn('w:val'),str(size*2))
        prop.append(sz)
        if r.bold: prop.append(OxmlElement('w:bCs'))
    d.save('assets/MBZ-'+lang+'.docx')
    assert [p.text for p in Document('assets/MBZ-'+lang+'.docx').paragraphs]==[p.text for p in d.paragraphs]
