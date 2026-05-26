"""Embed Sequel Sans font files into the generated PPTX.

PPTX font embedding works by:
1. Placing the raw TTF/OTF binary inside ppt/fonts/ (commonly with .fntdata extension)
2. Adding a content-type entry in [Content_Types].xml
3. Adding a relationship in ppt/_rels/presentation.xml.rels
4. Declaring <p:embeddedFontLst> inside ppt/presentation.xml

Each Sequel Sans weight registers as its own family name in the system, so we
embed all the weights actually referenced by the slides.
"""

import os
import shutil
import zipfile
from xml.etree import ElementTree as ET

PPTX_PATH = "Docnuvem_Parceria_Estrategica.pptx"
FONT_DIR = "/Users/fernando/Library/Fonts"

# (Family name as used in build.js, source font file)
FONTS = [
    ("Sequel Sans Black Disp",     "Sequel Sans Black Disp.otf"),
    ("Sequel Sans Semi Bold Disp", "Sequel Sans Semi Bold Disp.otf"),
    ("Sequel Sans Roman Disp",     "Sequel Sans Roman Disp.ttf"),
    ("Sequel Sans Bold Body",      "Sequel Sans Bold Body.ttf"),
    ("Sequel Sans Semi Bold Body", "Sequel Sans Semi Bold Body.ttf"),
    ("Sequel Sans Medium Body",    "Sequel Sans Medium Body.ttf"),
    ("Sequel Sans Roman Body",     "Sequel Sans Roman Body.otf"),
    ("Sequel Sans Light Body",     "Sequel Sans Light Body.ttf"),
]

WORK = "_pptx_unpacked"


def _write_tree(tree, path):
    """Write an ElementTree as XML with declaration in standard PPTX style."""
    import io
    buf = io.BytesIO()
    tree.write(buf, xml_declaration=True, encoding="UTF-8")
    data = buf.getvalue()
    # ElementTree writes <?xml version='1.0' encoding='utf-8'?> without standalone
    head = b'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    if data.startswith(b"<?xml"):
        # Strip existing decl
        end = data.index(b"?>") + 2
        data = data[end:].lstrip()
    with open(path, "wb") as f:
        f.write(head + data)

if os.path.isdir(WORK):
    shutil.rmtree(WORK)
os.makedirs(WORK, exist_ok=True)

# Unpack pptx
with zipfile.ZipFile(PPTX_PATH, "r") as z:
    z.extractall(WORK)

fonts_dir = os.path.join(WORK, "ppt", "fonts")
os.makedirs(fonts_dir, exist_ok=True)

# Copy font files
embedded = []  # list of (family, target_filename)
for i, (family, src_name) in enumerate(FONTS, start=1):
    src = os.path.join(FONT_DIR, src_name)
    if not os.path.exists(src):
        raise FileNotFoundError(src)
    target = f"font{i}.fntdata"
    shutil.copyfile(src, os.path.join(fonts_dir, target))
    embedded.append((family, target))

# ---- [Content_Types].xml ----
ct_path = os.path.join(WORK, "[Content_Types].xml")
with open(ct_path, "r", encoding="utf-8") as f:
    ct = f.read()
if 'Extension="fntdata"' not in ct:
    insertion = '<Default Extension="fntdata" ContentType="application/x-fontdata"/>'
    ct = ct.replace("<Types ", "<Types ", 1)
    ct = ct.replace("</Types>", insertion + "</Types>")
with open(ct_path, "w", encoding="utf-8") as f:
    f.write(ct)

# ---- ppt/_rels/presentation.xml.rels ----
rels_path = os.path.join(WORK, "ppt", "_rels", "presentation.xml.rels")
NS_PR = "http://schemas.openxmlformats.org/package/2006/relationships"
ET.register_namespace("", NS_PR)
tree = ET.parse(rels_path)
root = tree.getroot()
existing_ids = {r.attrib.get("Id") for r in root}

def next_rid(existing):
    n = 1
    while f"rId{n}" in existing:
        n += 1
    return f"rId{n}"

font_rels = {}  # family -> rid
FONT_REL_TYPE = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font"

for family, fname in embedded:
    rid = next_rid(existing_ids)
    existing_ids.add(rid)
    rel = ET.SubElement(root, f"{{{NS_PR}}}Relationship", {
        "Id": rid,
        "Type": FONT_REL_TYPE,
        "Target": f"fonts/{fname}",
    })
    font_rels[family] = rid
_write_tree(tree, rels_path)

# ---- ppt/presentation.xml ----
pres_path = os.path.join(WORK, "ppt", "presentation.xml")
NS_P = "http://schemas.openxmlformats.org/presentationml/2006/main"
NS_A = "http://schemas.openxmlformats.org/drawingml/2006/main"
NS_R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"

# Read file, parse with namespaces preserved
with open(pres_path, "r", encoding="utf-8") as f:
    pres_xml = f.read()

ET.register_namespace("p", NS_P)
ET.register_namespace("a", NS_A)
ET.register_namespace("r", NS_R)
# Other namespaces commonly present
for prefix, uri in {
    "mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
    "p14": "http://schemas.microsoft.com/office/powerpoint/2010/main",
    "p15": "http://schemas.microsoft.com/office/powerpoint/2012/main",
    "p16": "http://schemas.microsoft.com/office/powerpoint/2015/main",
}.items():
    ET.register_namespace(prefix, uri)

tree = ET.ElementTree(ET.fromstring(pres_xml))
proot = tree.getroot()

# Remove any pre-existing embeddedFontLst
for ef in proot.findall(f"{{{NS_P}}}embeddedFontLst"):
    proot.remove(ef)

# Build <p:embeddedFontLst>
eflist = ET.Element(f"{{{NS_P}}}embeddedFontLst")
for family, _ in embedded:
    ef = ET.SubElement(eflist, f"{{{NS_P}}}embeddedFont")
    font_el = ET.SubElement(ef, f"{{{NS_P}}}font", {"typeface": family})
    ET.SubElement(ef, f"{{{NS_P}}}regular", {f"{{{NS_R}}}id": font_rels[family]})

# Insert before <p:defaultTextStyle> if present, else append
inserted = False
children = list(proot)
for i, c in enumerate(children):
    if c.tag == f"{{{NS_P}}}defaultTextStyle":
        proot.insert(i, eflist)
        inserted = True
        break
if not inserted:
    proot.append(eflist)

_write_tree(tree, pres_path)

# ---- Re-pack pptx ----
out_path = PPTX_PATH
if os.path.exists(out_path):
    os.remove(out_path)

with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED) as zout:
    for folder, _, files in os.walk(WORK):
        for fname in files:
            full = os.path.join(folder, fname)
            arcname = os.path.relpath(full, WORK)
            # On Windows arc paths use forward slashes
            arcname = arcname.replace(os.sep, "/")
            zout.write(full, arcname)

shutil.rmtree(WORK)
size_mb = os.path.getsize(out_path) / (1024 * 1024)
print(f"Embedded {len(embedded)} fonts → {out_path} ({size_mb:.1f} MB)")
for family, fname in embedded:
    print(f"  • {family} → ppt/fonts/{fname}")
