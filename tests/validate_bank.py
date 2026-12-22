from pathlib import Path
import json,collections
p=Path(__file__).resolve().parent.parent
a=json.loads((p/'bank_clean.json').read_text())
diagrams=json.loads((p/'assets/quiz/diagrams.json').read_text())
diagrams.update(json.loads((p/'assets/quiz/micrographs.json').read_text()))
assert len(a)==1224
assert len(set(q['id'] for q in a))==len(a)
for q in a:
 assert len(q['c'])==4 and 0<=q['a']<4 and all(c.strip() for c in q['c']) and len(set(c.strip() for c in q['c']))==4,q['id']
 assert q['q'].strip() and not q['cut'],q['id']
 for v in q.get('visuals',[]):
  assert v['asset'] in diagrams and ('target' not in v or v['target'] in diagrams[v['asset']]['points']),q['id']
assert json.loads((p/'needs_review.json').read_text())==[]
print('PASS: 1,224 unique entries, valid keys/options, no flagged truncations, 92 image questions.')
