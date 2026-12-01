from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from pathlib import Path
import pypdfium2 as pdfium

OUT=Path('output/pdf/mulltiply-stock-intelligence-plan.pdf')
c=canvas.Canvas(str(OUT),pagesize=(900,650))
c.setTitle('Mulltiply | Stock Intelligence - Proposed Plan')
ink=HexColor('#172B40'); teal=HexColor('#007F79'); pale=HexColor('#EAF5F3')
style=ParagraphStyle('body',fontName='Helvetica',fontSize=11,leading=15,textColor=ink)
def txt(s,x,y,w=790,size=11,color=ink):
 st=ParagraphStyle('t',parent=style,fontSize=size,leading=size*1.32,textColor=color)
 p=Paragraph(s,st); aw,ah=p.wrap(w,300);p.drawOn(c,x,y-ah);return ah
def page(n,title,sub):
 c.setFillColor(HexColor('#F7F9FC'));c.rect(0,0,900,650,fill=1,stroke=0)
 txt('MULLTIPLY  /  PROPOSED STOCK INTELLIGENCE',40,622,size=10,color=teal)
 txt(title,40,592,size=25);txt(sub,40,551,size=11)
 txt('Concept proposal | 15 November 2026 | Capabilities and integrations require validation',40,25,size=8)
 txt(str(n),845,25,w=20,size=9)
def box(x,y,w,h,title,body='',accent=False):
 c.setFillColor(teal if accent else white);c.setStrokeColor(HexColor('#B8CFD6'))
 c.roundRect(x,y,w,h,9,fill=1,stroke=1)
 txt('<b>'+title+'</b>',x+12,y+h-12,w-24,12,white if accent else ink)
 if body:txt(body,x+12,y+h-36,w-24,10,white if accent else ink)
def arrow(x1,y1,x2,y2,label=''):
 c.setStrokeColor(teal);c.setLineWidth(1.5);c.line(x1,y1,x2,y2)
 import math
 a=math.atan2(y2-y1,x2-x1)
 for d in [-.5,.5]:c.line(x2,y2,x2-7*math.cos(a+d),y2-7*math.sin(a+d))
 if label:txt(label,(x1+x2)/2+5,(y1+y2)/2+14,160,9,teal)
def note(s,y=105):txt(s,40,y,810,11)
def end():c.showPage()

page(1,'A complete stock evidence loop','Objective: automate identification, quantity verification, reconciliation and authorized ERP updates.')
for x,t,b in [(40,'1. Capture','WhatsApp photo, video, scan, voice or supplier document'),(330,'2. Resolve evidence','Identify SKU, unit, quantity, condition, location and time'),(620,'3. Reconcile','Compare with compatible ERP records at a common cutoff')]:box(x,365,240,125,t,b)
arrow(280,427,330,427);arrow(570,427,620,427)
box(620,185,240,110,'4. Resolve exceptions','Gather missing evidence; investigate discrepancies')
box(330,185,240,110,'5. Authorize + post','Apply configured authority; post once and confirm ERP result')
box(40,185,240,110,'6. Maintain accuracy','Capture movements and trigger targeted recounts')
arrow(740,365,740,295);arrow(620,240,570,240);arrow(330,240,280,240)
note('<b>Design principle:</b> uncertainty triggers an evidence-gathering action. A model prediction alone is not proof of stock. Existing ERP remains the business system of record.')
end()

page(2,'Identify labelled, partial and unknown stock','An exact commercial identity includes the attributes that distinguish sellable variants.')
box(40,390,210,100,'Capture item evidence','Barcode / label / image / supplier document')
box(325,390,235,100,'Exact catalogue match?','Validate code, variant, selling unit and packaging')
box(635,390,225,100,'Known item','Link evidence to existing ERP SKU',True)
arrow(250,440,325,440);arrow(560,440,635,440,'Yes')
box(325,220,235,100,'No: resolve ambiguity','Close-up, scale reference, supplier lookup or worker confirmation')
arrow(442,390,442,320,'No / ambiguous')
box(635,220,225,100,'New item registration','Draft identity + attributes + unit + reference images; check duplicates')
arrow(560,270,635,270,'Still new')
box(635,85,225,85,'Approved identity','Create/map SKU; assign bin, bundle or item code')
arrow(748,220,748,170)
txt('<b>Unlabelled textiles:</b> establish design, colour and size. Visual similarity produces candidates, not a guaranteed SKU match.<br/><br/><b>HSN:</b> supports classification; it is not an exact product identifier.',40,315,235,11)
end()

page(3,'Choose how quantity will be established','Each stock group receives a counting method suited to its visibility, packaging and selling unit.')
box(320,425,260,70,'Assess physical stock','Visible? Occluded? Sealed? Measurable?')
paths=[(40,'Visible individual items','Detection / segmentation; mark each item; prevent duplicate capture'),(320,'Stacked or bundled items','Multiple views, exposed layers, confirmed pack structure or controlled passage'),(600,'Closed or bulk stock','Supplier mapping, opening, calibrated measurement or tagged contents')]
for x,t,b in paths:
 box(x,230,260,140,t,b);arrow(450,425,x+130,370)
box(320,95,260,85,'Quantity evidence sufficient?','Accept observed quantity; otherwise route to the next evidence action',True)
for x,_,_ in paths:arrow(x+130,230,450,180)
txt('<b>Eggs:</b> count occupied visible slots; record confirmed full-tray capacity separately.<br/><b>Fabric:</b> metres require measurement or trusted cutting history; roll appearance is insufficient.',40,66,810,10)
end()

page(4,'Resolve the hard case: 10 unopened boxes','Observed containers and declared contents are separate facts, even when the boxes look identical.')
box(40,385,240,110,'Observe 10 boxes','Capture arrival, container IDs where available, supplier and delivery reference')
box(330,385,240,110,'Contents mapped?','Match labels / advance shipment / packing list to product and pack size')
box(620,385,240,110,'Record declaration','Example: 10 boxes x 24 = 240 declared pieces; contents not yet verified')
arrow(280,440,330,440);arrow(570,440,620,440,'Yes')
box(330,210,240,110,'Obtain missing identity','Supplier confirmation or open representative/all boxes as required')
arrow(450,385,450,320,'No')
box(620,210,240,110,'Choose verification policy','Open and count; validated sensor process; or accept supplier declaration explicitly')
arrow(740,385,740,320)
box(620,70,240,90,'Post supported receipt','Store quantity, basis, discrepancies and verification status',True)
arrow(740,210,740,160)
txt('<b>Evidence limits</b><br/><br/>Weight can flag a shortage when item weights are stable; it cannot prove exact product identity.<br/><br/>RFID requires readable tags and trustworthy mappings.<br/><br/>Sampling supports risk assessment; it does not verify every box.',40,315,245,11)
end()

page(5,'Reconcile, investigate and update','Compare like-for-like: SKU + unit + location + condition + cutoff time. Account for movements during counting.')
box(40,390,240,105,'Build comparable balances','Physical observation + ERP snapshot + movements since snapshot')
box(330,390,240,105,'Difference found?','Keep total physical, saleable and available-to-sell balances distinct')
box(620,390,240,105,'No difference','Record verification and evidence; no adjustment needed',True)
arrow(280,442,330,442);arrow(570,442,620,442,'No')
box(330,220,240,105,'Investigate mismatch','Recount; unit conversion; pending receipt, dispatch, transfer or return')
arrow(450,390,450,325,'Yes')
box(40,220,240,105,'Resolve source transaction','Complete/correct original event when that explains the difference')
arrow(330,272,280,272);txt('Record issue',283,302,90,8,teal)
box(620,220,240,105,'Confirmed physical difference','Prepare shortage, excess or condition adjustment with evidence')
arrow(570,272,620,272);txt('Physical difference',573,302,95,8,teal)
box(330,70,530,90,'Authorize -> recheck -> post -> read back','Check intervening changes; use unique operation ID; verify ERP acceptance. Failed or uncertain posting stays pending, never silently retried as a new event.',True)
arrow(740,220,740,160);arrow(160,220,160,115);arrow(160,115,330,115)
end()

page(6,'How the proposed system fits together','Separate AI perception from stock arithmetic and transaction authority.')
layers=[('WhatsApp + guided capture','Photos, scans, voice, documents; guided camera page or station for complex capture'),('Evidence services','Barcode decoder, OCR, object counting, catalogue image retrieval; optional scales / RFID'),('Stock intelligence core','Identity mapping, unit conversions, observation ledger, reconciliation and exception routing'),('ERP connector + review','Read catalogue and balances; authorized event posting; duplicate prevention and read-back')]
for i,(t,b) in enumerate(layers):
 y=415-i*100;box(40,y,575,78,t,b, i==2)
 if i<3:arrow(327,y,327,y-22)
box(655,315,205,178,'Evidence record','SKU / provisional ID<br/>Quantity + unit<br/>Location + condition<br/>Capture time + cutoff<br/>Method + source<br/>Uncertainty + attachments')
box(655,115,205,165,'AI candidate evaluation','CountGD / task-trained detector for counting; OCR for labels; image matching for catalogue candidates. Select using real customer tests, latency, cost and licensing.')
note('Integration access is not yet established. Start with an ERP simulator; confirm real API semantics before live posting.',85)
end()

page(7,'Execution plan and acceptance gates','Ambition: maximum automation with exact stock outcomes. Universal zero-error performance is not a supported claim.')
stages=[('1. Define + collect','Select one customer workflow. Obtain permitted photos, catalogue, pack rules and verified counts.'),('2. Benchmark evidence','Compare counting and identification methods on unseen scenes, variants, stacks and partial packs.'),('3. Build full loop','WhatsApp capture -> evidence -> discrepancy -> review -> simulated ERP posting and read-back.'),('4. Pilot in shadow mode','Compare with independent physical counts; exercise arrivals, sales, damage, returns and retries.'),('5. Enable scoped automation','Allow only validated cases under agreed authority; monitor errors, coverage and data drift.')]
for i,(t,b) in enumerate(stages):
 y=430-i*76;box(40,y,535,61,t,b)
 if i<4:arrow(305,y,305,y-15)
box(615,300,245,190,'Measure separately','Exact SKU + variant correctness<br/>Exact count success rate<br/>Absolute quantity error<br/>Automatic acceptance correctness<br/>Automation coverage<br/>Worker time and cost<br/>Posting correctness')
box(615,100,245,175,'Pilot release gate','Proposed target: >=97% correct automatically accepted cases, with coverage disclosed. Agree sample size and confidence bounds. Zero duplicate or unauthorized postings in exercised tests; this is not a production guarantee.')
txt('Split evaluation by store/session and item family where appropriate; near-duplicate images must not leak between training and test sets. No custom-training accuracy is assumed in advance.',40,62,810,10)
end()
c.save()
doc=pdfium.PdfDocument(str(OUT))
from PIL import Image,ImageOps,ImageDraw
thumbs=[]
for i,p in enumerate(doc):
 im=p.render(scale=1).to_pil();im.save(f'tmp/pdfs/page-{i+1}.png');im.thumbnail((450,325));thumbs.append(im)
sheet=Image.new('RGB',(900,325*4),'#dddddd')
for i,im in enumerate(thumbs):sheet.paste(im,((i%2)*450,(i//2)*325))
sheet.save('tmp/pdfs/contact-sheet.png')
print(f'{OUT.resolve()} | {len(doc)} pages')

