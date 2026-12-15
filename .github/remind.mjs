// EHMCC भजन टीम — भजन वाले दिन सुबह 8 बजे (UK समय) सबको फ़ोन पर याद भेजता है.
// GitHub Actions हर दिन चलाता है। कोई पासवर्ड नहीं चाहिए: सदस्य और शेड्यूल Firebase से पढ़े जाते हैं.
// गुप्त चाबी (VAPID_PRIVATE_KEY) GitHub के Secrets में रखी जाती है, इस फ़ाइल में नहीं.
import webpush from "web-push";
const KEY="AIzaSyCecn3TSFYyzOuwzv3zHZYZc5v2SdeWqco",PROJ="ehmccbhajan";
const PUB="BOKZ-oWowcDb3sPiyUz2WXtEV7lnqpAnA6fiwBIWhHlp6wUYfNayvioNc9ORqZzsOSIVZoT5XRypI-YrP8SGn7Y";
const DB=`https://firestore.googleapis.com/v1/projects/${PROJ}/databases/(default)/documents/`;
const force=process.env.FORCE==="1",priv=process.env.VAPID_PRIVATE_KEY;
if(!priv){console.log("VAPID_PRIVATE_KEY secret is missing — nothing sent.");process.exit(0)}
const now=new Date(),parts=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/London",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hour12:false,weekday:"short"}).formatToParts(now).map(p=>[p.type,p.value]));
const today=`${parts.year}-${parts.month}-${parts.day}`,hour=+parts.hour,wd=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(parts.weekday);
if(!force&&hour!==8){console.log("London hour is",hour,"— not 8, skip");process.exit(0)}
const tok=(await (await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key="+KEY,{method:"POST",headers:{"Content-Type":"application/json"},body:"{\"returnSecureToken\":true}"})).json()).idToken;
const H={Authorization:"Bearer "+tok};
const val=v=>v==null?null:"stringValue" in v?v.stringValue:"integerValue" in v?+v.integerValue:"booleanValue" in v?v.booleanValue:"arrayValue" in v?(v.arrayValue.values||[]).map(val):"mapValue" in v?Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,x])=>[k,val(x)])):null;
const doc=d=>Object.fromEntries(Object.entries(d.fields||{}).map(([k,x])=>[k,val(x)]));
const sr=await fetch(DB+"config/sched",{headers:H});const S=sr.ok?doc(await sr.json()):{};
const days=Array.isArray(S.days)?S.days:[0,2],off=S.off||[],extra=S.extra||[];
const isDay=days.includes(wd)||extra.includes(today),cancelled=isDay&&off.includes(today);
if(!isDay){console.log(today,"is not a bhajan day");process.exit(0)}
const fmtT=t=>{if(!/^\d\d:\d\d$/.test(t||""))return "";const [h,m]=t.split(":").map(Number);return (h<4?"रात ":h<12?"सुबह ":h<16?"दोपहर ":h<20?"शाम ":"रात ")+((h%12)||12)+":"+String(m).padStart(2,"0")};
const tOf=v=>v&&v.t1?(v.t2?fmtT(v.t1)+" से "+fmtT(v.t2)+" बजे":fmtT(v.t1)+" बजे"):(v&&v.time)||"";
const di=S.def||{},ti=(S.info||{})[today]||{};
const inf={t:ti.t||"",alt:ti.alt||"",time:tOf(ti)||tOf(di),place:ti.place||di.place||""};
const line=[inf.t,inf.time,inf.place].filter(Boolean).join(" · "),title=inf.alt?"🙏 आज भजन की जगह: "+inf.alt:"🙏 आज भजन है";
let members=[],page="";do{const r=await (await fetch(DB+"members?pageSize=300"+(page?"&pageToken="+page:""),{headers:H})).json();members.push(...(r.documents||[]).map(doc));page=r.nextPageToken||""}while(page);
webpush.setVapidDetails("https://hinalbhogayata-create.github.io/ehmcc-bhajan/",PUB,priv);
let sent=0,fail=0;
for(const m of members){if(m.guest||!Array.isArray(m.push))continue;const going=Array.isArray(m.days)&&m.days.includes(today);
 const msg=cancelled?{title:"🙏 आज भजन नहीं है",body:"आज का भजन रद्द है। अगले भजन में मिलते हैं। जय श्री कृष्ण 🙏",tag:"ehmcc-"+today}
  :{title,body:(line?line+"\n":"")+(going?"आपकी उपस्थिति लगी है ✓":"आ रहे हैं? ऐप खोलकर ✓ \"मैं आऊँगा\" दबाएँ"),tag:"ehmcc-"+today,url:"./#attend"};
 for(const s of m.push){if(!s||!s.e)continue;try{await webpush.sendNotification({endpoint:s.e,keys:{p256dh:s.p,auth:s.a}},JSON.stringify(msg),{TTL:6*3600});sent++}catch(e){fail++;console.log("fail",e.statusCode||e.message)}}}
console.log(today,cancelled?"cancelled":"bhajan","— sent",sent,"failed",fail);
