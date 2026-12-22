// English mode: the app is written in Hebrew; in English mode every UI text on screen is swapped
// through this table as it appears. Only whole UI texts (or whole " · " segments) are swapped,
// so what the user typed is left as written.
(function(){
const EX={
'מעקב תקלות עמדות':'Station Fault Tracker','מעקב תקלות':'Fault Tracker','טוען…':'Loading…','→':'←',
'כלים':'Vehicles','תקלות':'Faults','ניתוח':'Analysis','הגדרות':'Settings','+ תקלה חדשה':'+ New fault',
'הכלים שלי':'My vehicles','+ כלי':'+ Vehicle','כל התקלות':'All faults','פרטי תקלה':'Fault details','עריכה':'Edit',
'סגירת תקלה':'Close fault','עריכת תקלה':'Edit fault','תקלה חדשה':'New fault','ניתוח תקלות':'Fault analysis','דוח':'Report','הגדרות וגיבוי':'Settings & backup',
'תקלות פתוחות':'Open faults','ממתינות לחלק':'Waiting for part','במעקב':'Follow-up','עדיין אין כלים.':'No vehicles yet.',
'הוסף את הכלי הראשון לפי צ\' הרכב.':'Add your first vehicle by its vehicle number.','+ הוספת כלי':'+ Add vehicle',
'חיפוש צ\' רכב…':'Search vehicle number…','לא נמצא':'Not found','תקין':'OK','עמדות':'Stations','עריכת צ\'':'Edit number','מחיקת כלי':'Delete vehicle',
'הכל':'All','אין תקלות פתוחות 👍':'No open faults 👍','אין עדיין':'None yet','חיפוש: פריט, מסד, מק״ט, תיאור…':'Search: item, serial, part no., description…',
'פתוחות':'Open','סגורות':'Closed','אין תקלות להצגה':'No faults to show','אין תקלות להצגה.':'No faults to show.','דורשת מעקב':'Needs follow-up','תיעוד':'Documentation',
'אין תמונות או סרטונים':'No photos or videos','פתוחה':'Open','סגורה':'Closed','בטיפול':'In progress','ממתינה לחלק':'Waiting for part','בהכנה':'In preparation','ללא':'None',
'צ\' רכב':'Vehicle no.','עמדה':'Station','מיקום':'Location','סטטוס':'Status','גילה / בחן':'Found / inspected by','טיפל':'Fixed by','סוג תקלה':'Fault type',
'פריט תקול':'Faulty item','מסד פריט':'Item serial','מק"ט':'Part no.','רוויזיה':'Revision','פירוט':'Details','מה בוצע':'Action taken','פירוט הטיפול':'Work details',
'מסד חלק חדש':'New part serial','רוויזיה חלק חדש':'New part revision','נפתחה':'Opened','נסגרה':'Closed on','זמן טיפול':'Time to fix','פתוחה כבר':'Open for','הערות':'Notes',
'צ\' רכב *':'Vehicle no. *','בחר…':'Choose…','+ כלי חדש…':'+ New vehicle…','מס\' עמדה':'Station no.','מה התקלה? (כותרת קצרה) *':'What is the fault? (short title) *',
'למשל: אין תנועה בציר הגובה':'e.g. No movement in elevation axis','כתוב בחופשיות':'Type freely','מיקום (בסיס / אזור)':'Location (base / area)','מי גילה / בחן':'Found / inspected by','מי טיפל':'Fixed by',
'📷 סרוק פלטה / מדבקה':'📷 Scan nameplate / label','פירוט מלא של התקלה':'Full fault details','תמונות / סרטונים':'Photos / videos','📷 צילום או בחירה מהגלריה':'📷 Take photo or choose from library',
'מצב התקלה':'Fault state','—':'—','מה עשיתי, איך סידרתי':'What I did, how I fixed it','מסד חלק חדש (אם הוחלף)':'New part serial (if replaced)','שמירה':'Save','מחיקת תקלה':'Delete fault',
'הוחלף':'Replaced','תוקן':'Repaired','כויל / סודר':'Calibrated / adjusted','נבדק - תקין':'Checked - OK','הועבר לגורם אחר':'Passed to another team','אחר':'Other',
'סה״כ תקלות':'Total faults','ימי טיפול בממוצע':'Avg. days to fix','תקלות חוזרות':'Recurring faults',
'פריט או תקלה שהופיעו יותר מפעם אחת. אדום = ב־3 כלים או יותר, כלומר בעיה רוחבית.':'Items or faults seen more than once. Red = in 3+ vehicles, i.e. a fleet-wide problem.',
'אין כרגע תקלות שחוזרות על עצמן. הכל חד פעמי.':'No recurring faults right now. Everything is one-off.','(פריט)':'(item)','(תקלה)':'(fault)',
'דוח לפי חלק':'Report by part','כל התקלות של חלק מסוים, באילו כלים ואילו סוגים.':'All faults of one part, which vehicles and which types.','למשל: CU':'e.g. CU','הצג':'Show',
'פריטים שמתקלקלים הכי הרבה':'Items that fail most','לחיצה על פריט פותחת את הדוח שלו.':'Tap an item to open its report.','מלא "פריט תקול" כדי לראות':'Fill in "Faulty item" to see this',
'לפי סוג תקלה':'By fault type','מלא "סוג תקלה" כדי לראות':'Fill in "Fault type" to see this','תקלות לפי כלי':'Faults by vehicle','תקלות לפי חודש':'Faults by month','דוח כללי להדפסה / PDF':'General report / PDF',
'אין עדיין נתונים לניתוח. אחרי שתרשום כמה תקלות, יופיעו כאן גרפים ותקלות חוזרות.':'No data to analyse yet. After you log a few faults, charts and recurring faults appear here.',
'כלים ':'Vehicles','באילו כלים':'Which vehicles','סוגי תקלות':'Fault types','דוח PDF לחלק הזה':'PDF report for this part','לא נמצאו תקלות עם פריט כזה':'No faults with this item',
'מכין דוח…':'Preparing report…','שמירת PDF':'Save PDF','טבלה לאקסל':'Table for Excel','מכין PDF…':'Preparing PDF…','דוח תקלות כללי':'General fault report',
'לפי כלי':'By vehicle','לפי פריט':'By item','צ\':':'Vehicle:','עמדה:':'Station:','מיקום:':'Location:','סוג:':'Type:','פריט:':'Item:','מסד:':'Serial:','מק"ט:':'Part no.:','רוויזיה:':'Revision:',
'גילה / בחן:':'Found by:','טיפל:':'Fixed by:','נפתחה:':'Opened:','נסגרה:':'Closed:','זמן טיפול:':'Time to fix:','פתוחה כבר:':'Open for:','פירוט:':'Details:','טיפול:':'Work:','מסד חלק חדש:':'New part serial:','הערות:':'Notes:',
'סורק את הפלטה…':'Scanning nameplate…','מכין זיהוי טקסט (בפעם הראשונה זה לוקח קצת יותר)':'Preparing text recognition (takes a bit longer the first time)','מזהה טקסט…':'Recognising text…','ביטול':'Cancel',
'הסריקה לא הצליחה. אם זו הפעם הראשונה, צריך קליטה כדי להכין את זיהוי הטקסט.':'Scan failed. The first time, you need reception to prepare text recognition.','סגירה':'Close',
'מה שזוהה':'What was recognised','בדוק ותקן לפני המילוי. אפשר גם להעתיק מהטקסט שזוהה למטה.':'Check and correct before filling in. You can also copy from the recognised text below.',
'מסד':'Serial','שם הפריט':'Item name','כל הטקסט שזוהה':'All recognised text','לצרף את התמונה לתיעוד':'Attach the photo to documentation','מילוי':'Fill in',
'סמן את המדבקה':'Mark the label','גרור אצבע סביב המדבקה בלבד. ככה הטקסט יוצא גדול וברור יותר.':'Drag a finger around the label only. That makes the text bigger and clearer.',
'↻ סיבוב':'↻ Rotate','כל התמונה':'Whole photo','סריקה':'Scan','מנסה שוב בדרך אחרת…':'Trying again another way…','אולי:':'Maybe:','קורא את המספרים מקרוב…':'Reading the numbers up close…','מספר שנכתב ביד לא תמיד נקרא. אפשר לסרוק שוב ולסמן רק את השורה שלו. שדות שכבר מילאת לא יימחקו.':'Hand-marked numbers are not always read. You can scan again and mark just that line. Fields you already filled stay as they are.',
'בדוק ותקן לפני המילוי. כדי להשלים שדה: לחץ עליו ואז על המילה הנכונה מהרשימה למטה.':'Check and correct before filling in. To complete a field, tap it and then the right word from the list below.',
'מילים שזוהו בתמונה (לחיצה מכניסה לשדה המסומן):':'Words found in the photo (tap to put into the marked field):',
'לא זוהה טקסט. נסה לצלם מקרוב, ישר מול המדבקה ועם אור טוב.':'No text found. Try a close-up, straight on to the label, in good light.',
'לא זוהה בוודאות, השלם ידנית':'Not recognised with certainty, fill in by hand',
'גיבוי':'Backup','כל הנתונים נשמרים רק בטלפון הזה. כדאי לגבות פעם בשבוע ולשמור את הקובץ ב"קבצים" או להעביר למחשב. אותו קובץ משמש להעברת כל הנתונים לטלפון אחר: פותחים שם את האפליקציה ובוחרים "ייבוא מקובץ".':'All data is stored only on this phone. Back up weekly and keep the file in Files or move it to a computer. The same file moves all data to another phone: open the app there and choose "Import from file".',
'שמירת גיבוי':'Save backup','ייבוא מקובץ':'Import from file','עוד לא בוצע גיבוי':'No backup yet','ייצוא לאקסל':'Export to Excel','טבלה של כל התקלות (בלי תמונות), נפתחת באקסל.':'A table of all faults (no photos) that opens in Excel.',
'ייצוא טבלה (CSV)':'Export table (CSV)','השם שלי (ממולא אוטומטית ב"מי גילה" וב"מי טיפל")':'My name (filled in automatically in "Found by" and "Fixed by")','סוגי תקלות שמורים':'Saved fault types',
'נשמרים לבד ממה שאתה כותב. אפשר להסיר כאן שגיאות הקלדה.':'Saved automatically from what you type. Remove typos here.','אין עדיין':'None yet','+ הוספה':'+ Add','מיקומים שמורים':'Saved locations',
'אנשי צוות שמורים':'Saved team members','פריטים שמורים':'Saved items','נוספים אוטומטית כשאתה רושם פריט חדש.':'Added automatically when you log a new item.','אין כלים':'No vehicles','ללא עמדות':'No stations',
'הנתונים לא יוצאים מהמכשיר':'Data never leaves the device','שפה':'Language',
'אישור':'OK','הוספה':'Add','מחיקה':'Delete','ייבוא':'Import','שיתוף / שמירה':'Share / save','הקובץ מוכן.':'The file is ready.','שחזור':'Restore',
'צ\' הרכב (מספר הכלי)':'Vehicle number','צ\' הרכב':'Vehicle number','שם חדש':'New name','למחוק את התקלה הזו לצמיתות?':'Delete this fault permanently?','למחוק את הכלי?':'Delete the vehicle?',
'נשמר ✓':'Saved ✓','נמחק':'Deleted','נוסף':'Added','הכלי כבר קיים':'Vehicle already exists','הכלי נמחק':'Vehicle deleted','יובא ✓':'Imported ✓','מולא ✓':'Filled in ✓','מכין גיבוי…':'Preparing backup…',
'קובץ גיבוי לא תקין':'Invalid backup file','יצירת PDF נכשלה':'PDF creation failed','בחר צ\' רכב':'Choose a vehicle number','פחות מיום':'less than a day','יום אחד':'1 day',
'הדפדפן לא מאפשר שמירת נתונים כאן. פתח את הקישור ב-Safari והוסף למסך הבית.':'This browser does not allow saving data here. Open the link in Safari and add it to the Home Screen.',
'תקלה':'Fault','חזרה':'Back','הסרה':'Remove',
'הפקת דוח לחלק הזה (PDF / אקסל)':'Create report for this part (PDF / Excel)','פריט או תקלה שהופיעו יותר מפעם אחת. אדום = נכשל 3 פעמים או יותר, או הופיע ב־3 כלים או יותר. לחיצה על פריט פותחת את הדוח שלו.':'Items or faults seen more than once. Red = failed 3+ times or seen in 3+ vehicles. Tap an item to open its report.',
'מס\' עמדה של הכלי (אפשר להשאיר ריק)':'Vehicle station no. (can be left empty)','מס\' עמדה של הכלי':'Vehicle station no.','עריכת כלי':'Edit vehicle',
'בחירה מהרשימה':'Choose from list','מק"ט מולא לפי הפריט':'Part no. filled in from the item',
'צבע האפליקציה':'App colour','ירוק זית':'Olive green','כחול נייבי':'Navy blue','אפור גרפיט':'Graphite grey','חום מדבר':'Desert brown','בורדו':'Burgundy','טורקיז':'Teal',
'🎤 הכתבה':'🎤 Dictate','⏹ עצור':'⏹ Stop','הכתבה קולית':'Voice dictation','אין הרשאה למיקרופון':'No microphone permission','ההכתבה לא זמינה כאן':'Dictation is not available here','פריט או תקלה שהופיעו יותר מפעם אחת. אדום = נכשל 3 פעמים או יותר, או הופיע ב־3 כלים או יותר.':'Items or faults seen more than once. Red = failed 3+ times or seen in 3+ vehicles.',
'תקופת הדוח':'Report period','חודש אחרון':'Last month','3 חודשים':'3 months','טווח תאריכים':'Date range','מתאריך':'From','עד תאריך':'To',
'30 יום':'30 days','90 יום':'90 days','שנה':'Year','מצב התקלות':'Fault status','אין תקלות בתקופה הזו':'No faults in this period','הכלים הבעייתיים ביותר':'Most problematic vehicles','לחיצה על כלי פותחת את כל התקלות שלו.':'Tap a vehicle to see all its faults.','כלי':'Vehicle','פריטים':'Items','ימי טיפול':'Days to fix','אין נתונים':'No data','לפי מק"ט':'By part number','אותו פריט יכול להופיע בכמה מק"טים. לחיצה מציגה את התקלות.':'The same item can have several part numbers. Tap to see the faults.','מלא "מק"ט" כדי לראות':'Fill in "Part no." to see this',
'📋 אותה תקלה בכלי אחר':'📋 Same fault on another vehicle','אותה תקלה בכלי אחר':'Same fault on another vehicle',
'סוג':'Type','פירוט טיפול':'Work details','מסד חדש':'New serial','רוויזיה חדשה':'New revision','מעקב':'Follow-up','כן':'Yes','גיבוי-תקלות':'fault-backup',
};
const SUBS={'בטיפול':'In progress','ממתינה לחלק':'Waiting for part','בהכנה':'In preparation'};
const d=v=>v==='פחות מיום'?'less than a day':v==='יום אחד'?'1 day':v.replace(/^(\d+) ימים$/,'$1 days');
const PAT=[
[/^צ' (.+) \((\d+) תקלות\)$/,(m,a,n)=>`Vehicle ${a} (${n} faults)`],
[/^\((\d+) תקלות\)$/,(m,n)=>`(${n} faults)`],
[/^צ' (.+): (\d+)$/,(m,a,n)=>`Vehicle ${a}: ${n}`],
[/^צ' (.+?)( ›)?$/,(m,a,b)=>`Vehicle ${a}${b||''}`],
[/^עמדה (.+) \((\d+)\)$/,(m,a,n)=>`Station ${a} (${n})`],
[/^עמדה (.+)$/,(m,a)=>`Station ${a}`],
[/^צ' (.+) · עמדה (.+)$/,(m,a,b)=>`Vehicle ${a} · station ${b}`],
[/^(\d+) תקלות בהיסטוריה$/,(m,n)=>`${n} faults in history`],
[/^(\d+) פתוחות$/,(m,n)=>`${n} open`],
[/^(\d+) כלים$/,(m,n)=>`${n} vehicles`],
[/^(\d+) פעמים$/,(m,n)=>`${n} times`],[/^(\d+) עמדות$/,(m,n)=>`${n} stations`],
[/^תקלות פתוחות \((\d+)\)$/,(m,n)=>`Open faults (${n})`],[/^היסטוריה \((\d+)\)$/,(m,n)=>`History (${n})`],[/^כל התקלות \((\d+)\)$/,(m,n)=>`All faults (${n})`],
[/^נפתחה (.+)$/,(m,a)=>`Opened ${a}`],[/^נסגרה (.+)$/,(m,a)=>`Closed ${a}`],
[/^פתוחה (פחות מיום|יום אחד|\d+ ימים)$/,(m,a)=>`Open ${d(a)}`],
[/^(\d+ ימים)$/,(m,a)=>d(a)],
[/^פתוחה · (.+)$/,(m,a)=>`Open · ${SUBS[a]||a}`],
[/^חלק: (.+)$/,(m,a)=>`Part: ${a}`],
[/^דוח תקלות – צ' (.+)$/,(m,a)=>`Fault report – vehicle ${a}`],[/^דוח תקלות – (.+)$/,(m,a)=>`Fault report – ${a}`],
[/^(\d+) תקלות שנפתחו בתקופה$/,(m,n)=>`${n} faults opened in this period`],
[/^תקופה: (.+)$/,(m,a)=>`Period: ${a.replace('היום','today')}`],
[/^הופק (.+)$/,(m,a)=>`Generated ${a}`],
[/^\+ (\d+) סרטונים \(באפליקציה\)$/,(m,n)=>`+ ${n} videos (in the app)`],
[/^· רוויזיה (.+)$/,(m,a)=>`· revision ${a}`],
[/^לכל התקלות של צ' (.+)$/,(m,a)=>`All faults of vehicle ${a}`],[/^לכל התקלות של (.+)$/,(m,a)=>`All faults of ${a}`],
[/^גיבוי אחרון: (.+)$/,(m,a)=>`Last backup: ${a}`],
[/^עדכון ([\d.]+) · הנתונים לא יוצאים מהמכשיר$/,(m,v)=>`Update ${v} · Data never leaves the device`],
[/^גרסה ([\d.]+) · נוצר על ידי תומר גולאק$/,(m,v)=>`Version ${v} · Created by Tomer Gulak`],
[/^לייבא (\d+) תקלות ו-(\d+) כלים מהקובץ\?.*$/,(m,a,b)=>`Import ${a} faults and ${b} vehicles from the file? They are added to what is already in the app and nothing is deleted. A vehicle with the same number is merged.`],
[/^למחוק את צ' (.+)\? יימחקו גם (\d+) התקלות.*$/,(m,a,n)=>`Delete vehicle ${a}? Its ${n} faults and their photos will also be deleted. This cannot be undone. If you have no recent backup, save one first.`],
[/^למחוק את צ' (.+)\?$/,(m,a)=>`Delete vehicle ${a}?`],
[/^לכלי יש (\d+) תקלות.*$/,(m,n)=>`The vehicle has ${n} faults.`],
];
function tr(s){
 const t=s.trim();if(!t||!/[\u0590-\u05FF→]/.test(t))return s;
 const one=x=>{if(EX[x]!==undefined)return EX[x];for(const [re,f] of PAT){const m=x.match(re);if(m)return f(...m)}return null};
 let tail='';let t2=t;if(/ ·$/.test(t2)){tail=' ·';t2=t2.slice(0,-2).trim()}
 let out=one(t2);if(out!==null)out+=tail;
 const t0=t;
 if(out===null&&t2.includes(' · ')){const parts=t2.split(' · ');const tp=parts.map(p=>one(p.trim())??p);if(tp.some((p,i)=>p!==parts[i]))out=tp.join(' · ')+tail}
 return out===null?s:s.replace(t,out);
}
const SKIP=new Set(['PRE','TEXTAREA','SCRIPT','STYLE','INPUT']);
function walk(root){
 if(root.nodeType===3){const p=root.parentNode;if(p&&!SKIP.has(p.nodeName)&&!p.closest?.('[data-raw]')){const v=tr(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v}return}
 if(root.nodeType!==1||SKIP.has(root.nodeName)&&root.nodeName!=='INPUT')return;
 const els=[root,...root.querySelectorAll('[placeholder],[aria-label],[title]')];
 for(const e of els)for(const a of['placeholder','aria-label','title']){const v=e.getAttribute?.(a);if(v){const n=tr(v);if(n!==v)e.setAttribute(a,n)}}
 if(root.nodeName==='INPUT')return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ns=[];while(tw.nextNode())ns.push(tw.currentNode);ns.forEach(walk);
}
let obs;
window.I18N={
 lang:()=>{try{return localStorage.getItem('ft-lang')||'he'}catch(e){return 'he'}},
 tr:s=>window.I18N.lang()==='en'?tr(s):s,
 set(l){try{localStorage.setItem('ft-lang',l)}catch(e){}location.reload()},
 start(){
  if(window.I18N.lang()!=='en')return;
  document.documentElement.lang='en';document.documentElement.dir='ltr';document.title='Station Fault Tracker';
  walk(document.body);
  obs=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')walk(m.target);else m.addedNodes.forEach(walk);if(m.type==='attributes')walk(m.target)}});
  obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']});
 }
};
})();
