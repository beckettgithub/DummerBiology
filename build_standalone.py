"""Create a self-contained BioQuest HTML from the source folder (no install/network)."""
from pathlib import Path
import re,json,sys
root=Path(__file__).parent
# bank_clean.json is the canonical bank; regenerate browser-compatible classic script.
bank=json.loads((root/'bank_clean.json').read_text())
(root/'bank.js').write_text('const BANK='+json.dumps(bank,ensure_ascii=True,separators=(',',':'))+';\n')
html=(root/'bioquest_demo.html').read_text()
html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>\n'+(root/m[1]).read_text()+'\n</style>',html)
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>\n'+(root/m[1]).read_text().replace('</script','<\\/script')+'\n</script>',html)
# Preserve third-party MIT license in the standalone artifact.
html=html.replace('</head>','<!-- Bundled three.js MIT license:\n'+(root/'vendor/LICENSE').read_text()+'\n-->\n</head>')
dest=Path(sys.argv[1]) if len(sys.argv)>1 else root/'bioquest_standalone.html'
dest.write_text(html)
print(f'Wrote {dest} ({dest.stat().st_size:,} bytes)')
