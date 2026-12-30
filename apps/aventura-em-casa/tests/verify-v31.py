"""Validate a rebuilt guide against the approved consolidated PDF. Requires PyMuPDF."""
import sys,fitz
a,b=(fitz.open(p) for p in sys.argv[1:3])
assert a.page_count==b.page_count==251
for i,(p,q) in enumerate(zip(a,b)):
 assert p.get_text()==q.get_text(),('text mismatch',i+1)
 assert p.get_pixmap(matrix=fitz.Matrix(.8,.8)).samples==q.get_pixmap(matrix=fitz.Matrix(.8,.8)).samples,('render mismatch',i+1)
assert a.get_toc()==b.get_toc() and len(b.get_toc())==32
assert [p['page'] for p in a[2].get_links()]==[p['page'] for p in b[2].get_links()] and len(b[2].get_links())==32
print('PASS: 251 identical page renders and texts; 32 index links and 32 outline entries.')
