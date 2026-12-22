{
const LINK=location.origin+location.pathname.replace(/index\.html$/,"");
const $=s=>document.querySelector(s);
let ui="hi";try{ui=localStorage.getItem("ehmccUi")||"hi";if(ui!=="en")ui="hi"}catch(e){}
const L=(h,e)=>ui==="en"?e:h;
const EN={"4 अंकों का PIN लिखें (जैसे 2580)।": "Please enter a 4-digit PIN (e.g. 2580).", "4 अंकों का PIN, जैसे 2580": "4-digit PIN, e.g. 2580", "Admin से बाहर निकलें": "Leave Admin mode", "EHMCC भजन टीम": "EHMCC Bhajan Team", "English letters (गाने के लिए)": "English letters (for singing)", "English meaning (अर्थ)": "English meaning", "English अर्थ अभी नहीं मिल पाया — इंटरनेट देखें, फिर दोबारा दबाएँ।": "Could not get the English meaning — check the internet and try again.", "PDF / फ़ोटो चुनें": "Choose PDF / photo", "PDF पढ़ रहे हैं…": "Reading the PDF…", "PDF पढ़ने का हिस्सा लोड नहीं हुआ। पन्ने की फ़ोटो लें।": "The PDF reader did not load. Please take a photo of the page.", "PIN गलत है।": "Wrong PIN.", "QR / जोड़ें": "QR / Invite", "QR कोड और लिंक": "QR codes and links", "QR कोड लोड नहीं हुआ": "QR code did not load", "अ+": "A+", "अ−": "A−", "अंदर जाएँ": "Enter", "अक्षर छोटे": "Smaller text", "अक्षर बड़े": "Bigger text", "अतिथि": "Guests", "अतिथि (Guest)": "Guest", "अतिथि / Guest": "Guest", "अतिथि के रूप में आगे बढ़ें": "Continue as a guest", "अतिथि के रूप में जुड़ें": "Join as a guest", "अतिथि भजन": "Guest bhajans", "अतिथि स्कैन करें → बिना पासवर्ड अतिथि भजन में अपना भजन डालें": "Guests scan → add their bhajan to Guest bhajans, no password needed", "अनुमति नहीं दी गई।": "Permission not given.", "अपना गुप्त PIN (याद रखें — नए फ़ोन पर अपना फ़ोल्डर वापस पाने के काम आएगा)": "Your secret PIN (remember it — you will need it to get your folder back on a new phone)", "अपना नाम चुनें": "Choose your name", "अपने आप बदला गया — गलती हो सकती है": "Changed automatically — may contain mistakes", "अभी कोई अतिथि भजन नहीं है।": "No guest bhajans yet.", "अभी कोई भजन नहीं है। नीचे अपना भजन पेस्ट करें — आपका नाम और फ़ोटो अपने आप साथ आएँगे।": "No bhajans yet. Paste your bhajan below — your name and photo are added automatically.", "अभी कोई सदस्य नहीं है। ऊपर अपना नाम और फ़ोटो डालकर पहले सदस्य बनें।": "No members yet. Add your name and photo to become the first member.", "अभी गाया जा रहा है": "Singing now", "अभी जाँच नहीं हो पाई — इंटरनेट देखें।": "Could not check right now — please check the internet.", "अभी डेटा से नहीं जुड़ पाए — इंटरनेट देखें।": "Not connected yet — please check the internet.", "अभी नहीं हो पाया — इंटरनेट देखें।": "Could not do it now — please check the internet.", "अभी यह गा रहे हैं": "Singing this now", "अभी सीमा पूरी हो गई है, थोड़ी देर बाद कोशिश करें।": "Limit reached for now, please try again later.", "आगे बढ़ें": "Continue", "आज की सूची में जोड़ें": "Add to today's bhajans", "आज की सूची से हटाएँ": "Remove from today's bhajans", "आप आयोजक (Admin) के रूप में खुले हैं": "You are in organiser (Admin) mode", "आप किसी का भी भजन / फ़ोल्डर सुधार या हटा सकते हैं, पासवर्ड, बैनर और लोगो बदल सकते हैं।": "You can edit or delete any bhajan / folder, and change the password, banner and logo.", "आप कैसे आना चाहते हैं?": "How would you like to enter?", "आपका PIN": "Your PIN", "आपका नाम": "Your name", "आपका नाम, फ़ोटो और भजन मंडली के सभी सदस्य देख सकेंगे।": "Your name, photo and bhajans will be visible to everyone in the group.", "आपका फ़ोल्डर इस फ़ोन पर वापस आ गया 🙏": "Your folder is back on this phone 🙏", "आपकी फ़ोटो": "Your photo", "आयोजक (Admin)": "Organiser (Admin)", "आयोजक का दिया हुआ पासवर्ड डालें। अंदर आकर अपनी फ़ोटो और नाम से प्रोफ़ाइल बनाएँ और अपने भजन डालें।": "Enter the password given by the organiser. Then create your profile with your photo and name, and add your bhajans.", "आयोजक के लिए": "For the organiser", "आयोजक पासवर्ड": "Organiser password", "आयोजक पासवर्ड गलत है।": "Wrong organiser password.", "इंग्लिश अक्षरों वाला भजन अभी हिंदी में नहीं बदल पाया (इंटरनेट देखें)। चाहें तो 'जैसा है वैसा रखें' दबाएँ।": "Could not convert the English-letter bhajan to Hindi (check the internet). You can press 'Keep as it is'.", "इंटरनेट धीमा है — डेटा नहीं जुड़ पाया। पेज दोबारा खोलें।": "Slow internet — could not connect. Please reopen the page.", "इस उत्सव में भजन टीम के सदस्य भजन डालते हैं। आप सभी भजन पढ़ सकते हैं।": "Bhajan team members add bhajans to this festival. You can read all of them.", "इस फ़ोल्डर में अभी कोई भजन नहीं है।": "No bhajans in this folder yet.", "इसमें भजन के बोल नहीं मिले। साफ़ फ़ोटो लें या बोल पेस्ट करें।": "No lyrics found. Take a clearer photo or paste the lyrics.", "उत्सव भजन": "Festival bhajans", "ऊपर": "Up", "एक बार जाँच लें, गलती हो तो यहीं सुधारें। सेव होते ही भजन को अपने आप नंबर मिल जाएगा।": "Please check once and correct any mistakes here. The bhajan gets its number automatically when saved.", "एक बार में 10 पन्नों तक की PDF डालें।": "Please add a PDF of up to 10 pages at a time.", "ऐप अभी जुड़ रहा है": "The app is connecting", "ऐप की सेटिंग अभी पूरी नहीं हुई है (डेटाबेस नहीं जुड़ा)। आयोजक से संपर्क करें।": "The app setup is not complete (database not connected). Please contact the organiser.", "ऐप जुड़ नहीं पाया (पहचान चालू नहीं)। आयोजक से संपर्क करें।": "The app could not connect. Please contact the organiser.", "कम से कम 4 अक्षर का पासवर्ड रखें।": "Use a password of at least 4 characters.", "किसी और का फ़ोल्डर बनाएँ": "Make a folder for someone else", "कॉपी नहीं हो सका।": "Could not copy.", "कॉपी हो गया": "Copied", "कॉपी हो गया — WhatsApp में पेस्ट करें": "Copied — paste it in WhatsApp", "कोई भजन नहीं मिला।": "No bhajans found.", "खुल रहा है…": "Opening…", "खोजें": "Search", "खोलें": "Open", "गाना पूरा हुआ": "Finished singing", "गेस्ट लिंक कॉपी करें": "Copy guest link", "गैलरी से चुनें": "Choose from gallery", "जैसा है वैसा रखें": "Keep as it is", "टीम के नए सदस्य स्कैन करें → पासवर्ड डालें → अपनी फ़ोटो और नाम से प्रोफ़ाइल बनाएँ": "New team members scan → enter the password → create a profile with photo and name", "टीम पासवर्ड": "Team password", "टीम पासवर्ड बदलना हो तो नया लिखें (पुराने सदस्य अंदर ही रहेंगे):": "To change the team password, type a new one (existing members stay in):", "टीम में आएँ": "Join the team", "टीम लिंक कॉपी करें": "Copy team link", "डेटा नहीं जुड़ पाया।": "Could not connect.", "डेटा से जुड़ नहीं पाया। इंटरनेट चालू करके पेज दोबारा खोलें।": "Could not connect. Turn on the internet and reopen the page.", "डेटा से नहीं जुड़ पाया — इंटरनेट देखें।": "Not connected — please check the internet.", "डेटा से नहीं जुड़े।": "Not connected.", "नया टीम पासवर्ड": "New team password", "नया पासवर्ड": "New password", "नया पासवर्ड सेव हो गया। यह पासवर्ड सिर्फ़ टीम को बताएँ।": "New password saved. Share it only with the team.", "नया भजन जोड़ें": "Add a new bhajan", "नहीं हो पाया। फिर कोशिश करें, या साफ़ फ़ोटो लें।": "That did not work. Try again, or take a clearer photo.", "नाम": "Name", "नाम / फ़ोटो बदलें": "Change name / photo", "नीचे": "Down", "पक्का? दोबारा दबाएँ": "Sure? Press again", "पढ़कर हिंदी (देवनागरी) में लिख रहे हैं…": "Reading and writing in Hindi (Devanagari)…", "पहले अपना नाम चुनें।": "First choose your name.", "पहले नाम लिखें।": "Please write your name first.", "पहले बोल पेस्ट करें।": "Please paste the lyrics first.", "पहले बोल लिखें।": "Please write the lyrics first.", "पहले से प्रोफ़ाइल बनी है? (नया फ़ोन / ऐप दोबारा लगाया) — PIN से वापस पाएँ": "Already have a profile? (new phone / reinstalled) — get it back with your PIN", "पासवर्ड": "Password", "पासवर्ड की ज़रूरत नहीं। अतिथि भजन में अपना भजन डालें और सभी भजन पढ़ें।": "No password needed. Add your bhajan to Guest bhajans and read all bhajans.", "पासवर्ड गलत है। आयोजक से सही पासवर्ड लें।": "Wrong password. Please get the right password from the organiser.", "पासवर्ड लिखें।": "Please enter the password.", "पासवर्ड सेव करें": "Save password", "पासवर्ड सेव नहीं हुआ।": "Password not saved.", "पूरी सूची कॉपी करें": "Copy the whole list", "पूरी स्क्रीन भजन": "Full-screen bhajan", "फ़ोटो खींचें": "Take a photo", "फ़ोटो पढ़ने का हिस्सा लोड नहीं हुआ। इंटरनेट देखें, या बोल पेस्ट करें।": "The photo reader did not load. Check the internet, or paste the lyrics.", "फ़ोटो पढ़ने का हिस्सा लोड हो रहा है (पहली बार थोड़ा समय लगेगा)…": "Loading the photo reader (takes a little time the first time)…", "फ़ोन की होम स्क्रीन पर ऐप की तरह लगाएँ": "Add it to your phone's home screen like an app", "फ़ोल्डर खुल रहा है…": "Opening folder…", "फ़ोल्डर में सेव करें": "Save to folder", "फ़ोल्डर वापस पाएँ": "Get my folder back", "बैनर बदल गया।": "Banner changed.", "बैनर बदलें": "Change banner", "बैनर सेव नहीं हुआ।": "Banner not saved.", "भजन": "Bhajans", "भजन किसका है": "Whose bhajan is it", "भजन किसका है?": "Which deity is this bhajan for?", "भजन के बोल यहाँ पेस्ट करें — गुजराती, हिंदी, इंग्लिश, किसी भी भाषा में": "Paste the bhajan lyrics here — Gujarati, Hindi, English, any language", "भजन गुजराती, पंजाबी, बंगाली या इंग्लिश अक्षरों में हो — 'हिंदी में बदलें' दबाते ही देवनागरी में बदल जाएगा। फ़ोटो / PDF के अक्षर भी अपने आप पढ़े जाएँगे। पढ़ते समय हर कोई हिंदी, ગુજરાતી या English (ABC) चुन सकता है।": "If the bhajan is in Gujarati, Punjabi, Bengali or English letters, press 'Convert to Hindi' to change it to Devanagari. Text in photos / PDFs is read automatically. Readers can choose English.", "भजन जोड़ने के लिए पहले अपना नाम और फ़ोटो डालें — फिर आपका हर भजन आपकी फ़ोटो के साथ यहाँ दिखेगा।": "To add a bhajan, first add your name and photo — then every bhajan of yours shows here with your photo.", "भजन टीम": "Bhajan team", "भजन टीम में अपनी प्रोफ़ाइल बनाएँ": "Create your Bhajan Team profile", "भजन टीम सदस्य": "Bhajan team member", "भजन टीम सदस्य हैं? पासवर्ड से अंदर जाएँ": "Are you a bhajan team member? Enter with the password", "भजन सुधारें": "Edit bhajan", "भजन, नंबर या गायक खोजें": "Search bhajan, number or singer", "भाषा": "Language", "भाषा नहीं बदल सकी, फिर कोशिश करें।": "Could not change the language, please try again.", "भाषा बदल रहे हैं…": "Changing language…", "मंदिर का अपना बैनर लगाएँ — ऊपर की तस्वीर बदल जाएगी।": "Add the temple's own banner — the picture at the top will change.", "मेरा नाम / फ़ोटो बदलें": "Change my name / photo", "मेरा फ़ोल्डर": "My folder", "मेरी प्रोफ़ाइल बनाएँ": "Create my profile", "मेरी प्रोफ़ाइल हटाएँ": "Delete my profile", "यह प्रोफ़ाइल हटाएँ (आयोजक)": "Delete this profile (organiser)", "यह फ़ोटो नहीं खुली, दूसरी चुनें।": "This photo did not open, please choose another.", "यह बदलने की अनुमति नहीं है।": "You are not allowed to change this.", "यह भजन उपलब्ध नहीं है।": "This bhajan is not available.", "रद्द करें": "Cancel", "लोगो लग गया।": "Logo added.", "लोगो लगाएँ": "Add logo", "लोगो सेव नहीं हुआ।": "Logo not saved.", "वापस": "Back", "शेयर के लिए कॉपी करें": "Copy to share", "सदस्य": "Members", "सभी": "All", "सभी भजन": "All bhajans", "समझ गए": "Got it", "सिर्फ़ आयोजक के लिए — टीम पासवर्ड, बैनर, लोगो बदलने और किसी का भी भजन सुधारने के लिए।": "Only for the organiser — to change the team password, banner, logo and edit any bhajan.", "सुधारें": "Edit", "सूची खाली करें": "Clear the list", "सूची बदलने की अनुमति नहीं है।": "You are not allowed to change the list.", "सेव करें": "Save", "सेव नहीं हुआ।": "Not saved.", "सेव नहीं हुआ। फिर दबाएँ।": "Not saved. Please press again.", "सेव नहीं हुआ। शायद लिखने की अनुमति नहीं है — आयोजक से कहें।": "Not saved. You may not have permission — please ask the organiser.", "स्वागत है 🙏": "Welcome 🙏", "स्वागत है": "Welcome", "हटाएँ": "Delete", "हटाने की अनुमति नहीं है।": "You are not allowed to delete this.", "हाँ, पूरी प्रोफ़ाइल हटाएँ": "Yes, delete the whole profile", "हिंदी में बदल रहे हैं…": "Converting to Hindi…", "हिंदी में बदलें": "Convert to Hindi", "हिंदी/गुजराती अक्षर पहचानना सीख रहे हैं…": "Preparing to read Hindi/Gujarati letters…", "← सदस्य": "← Home", "⛶ पूरी स्क्रीन": "⛶ Full screen", "✕ बंद करें": "✕ Close", "⬇ एक टैप में ऐप लगाएँ": "⬇ Install the app in one tap", "⬇ ऐप लगाएँ": "⬇ Install app", "हिंदी": "हिंदी"};
const SKIP=".lyr,.ttl,.uc,textarea,script,style";
function trNode(root){if(ui!=="en"||!root)return;
 if(root.nodeType===3){const p=root.parentElement;if(p&&!p.closest(SKIP)){const k=root.data.trim();if(k&&EN[k])root.data=root.data.replace(k,EN[k]);if(/(^|\D)1 (bhajan|singer|guest)s\b/.test(root.data))root.data=root.data.replace(/(^|\D)1 (bhajan|singer|guest)s\b/g,"$11 $2")}return}
 if(root.nodeType!==1||root.closest(SKIP))return;
 for(const a of ["placeholder","aria-label","alt"]){const v=root.getAttribute(a);if(v&&EN[v.trim()])root.setAttribute(a,EN[v.trim()])}
 root.querySelectorAll("[placeholder],[aria-label],[alt]").forEach(x=>{if(x.closest(SKIP)&&x.tagName!=="TEXTAREA"&&x.tagName!=="INPUT")return;for(const a of ["placeholder","aria-label","alt"]){const v=x.getAttribute(a);if(v&&EN[v.trim()])x.setAttribute(a,EN[v.trim()])}});
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const list=[];while(n=w.nextNode())list.push(n);list.forEach(trNode)}
new MutationObserver(ms=>{if(ui!=="en")return;for(const m of ms){for(const n of m.addedNodes)trNode(n);if(m.type==="characterData")trNode(m.target)}}).observe(document.body,{childList:true,subtree:true});

function el(tag,props,...kids){const n=document.createElement(tag);for(const k in props||{}){if(k.startsWith("on"))n[k]=props[k];else if(k==="class")n.className=props[k];else if(k==="style")n.style.cssText=props[k];else if(props[k]!=null)n.setAttribute(k,props[k])}for(const c of kids.flat())if(c!=null&&c!==false)n.append(c);return n}
const svgI=d=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("fill","none");s.setAttribute("stroke","currentColor");s.setAttribute("stroke-width","2");s.setAttribute("stroke-linecap","round");s.setAttribute("stroke-linejoin","round");s.setAttribute("width","1.2em");s.setAttribute("height","1.2em");s.style.verticalAlign="-0.2em";s.style.flex="none";s.innerHTML=d;return s};
const IC={
 cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 gal:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>',
 pdf:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 14h6M9 17h4"/>',
 ppl:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c1-4 4-6 7-6s6 2 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.5 2 5 5"/>',
 book:'<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
 add:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
 home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c1-4 4-6 7-6s6 2 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.5 2 5 5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4.5-7 8-7s7 2 8 7"/>',
 music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 folder:'<path d="M3 6a2 2 0 012-2h4l2 2h8a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',
 bell:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',
 tick:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>',
 srch:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
 share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>',
 tool:'<path d="M14.5 6.5a4 4 0 00-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 005.3-5.3l-2.6 2.6-2.4-.6-.6-2.4z"/>',
 bellx:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4M3 3l18 18"/>',
 wand:'<path d="M4 20L16 8M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM19 11l.7 1.3L21 13l-1.3.7L19 15l-.7-1.3L17 13l1.3-.7z"/>'
};
const ico=(k,t)=>[svgI(IC[k]),t];

const CATS=[["ganesh","श्री गणेश जी","गणेश जी","#d9531e","श्री"],["krishna","श्री कृष्ण जी","कृष्ण जी","#1d5a9e","कृ"],["ram","श्री राम जी","राम जी","#b86e06","रा"],["hanuman","श्री हनुमान जी","हनुमान जी","#c8321b","ह"],["shiv","श्री शिव जी","शिव जी","#434d92","ॐ"],["mata","माता जी","माता जी","#ad1240","मा"],["saraswati","माँ सरस्वती जी","सरस्वती जी","#7d6512","स"],["stotra","संस्कृत स्तोत्र","स्तोत्र","#6a3d8f","ॐ"],["general","सामान्य भजन","सामान्य","#6d4b3c","भ"],["janmashtami","जन्माष्टमी उत्सव","जन्माष्टमी","#0b6e7f","कृ",1],["shivratri","महाशिवरात्रि उत्सव","शिवरात्रि","#2c2a6b","ॐ",1],["guest","अतिथि भजन","अतिथि","#4f6b2a","अ",2]].map(([k,n,s,c,g,f],i)=>{const e=[["Shri Ganesh Ji","Ganesh Ji"],["Shri Krishna Ji","Krishna Ji"],["Shri Ram Ji","Ram Ji"],["Shri Hanuman Ji","Hanuman Ji"],["Shri Shiv Ji","Shiv Ji"],["Mata Ji","Mata Ji"],["Maa Saraswati Ji","Saraswati Ji"],["Sanskrit Stotra","Stotra"],["General bhajans","General"],["Janmashtami Utsav","Janmashtami"],["Maha Shivratri Utsav","Shivratri"],["Guest bhajans","Guest"]][i];
 return {k,c,g,f:f||0,em:{ganesh:"🐘",krishna:"🦚",ram:"🏹",hanuman:"🚩",shiv:"🔱",mata:"🦁",saraswati:"🦢",general:"🙏",janmashtami:"🦚",shivratri:"🔱",guest:"🌿"}[k]||"🙏",get n(){return ui==="en"?e[0]:n},get s(){return ui==="en"?e[1]:s}}});
const FESTS=CATS.filter(c=>c.f===1),TCATS=CATS.filter(c=>c.f!==2);
const UPAL=["#4d5f6e","#7a4e2d","#2f6b5e","#6b3f6e","#8a5a12","#3d5a8a","#7d2f3f","#55642a"];
const isU=k=>/^u_[a-z0-9]{4,16}$/.test(k||"");
const uCats=()=>members.flatMap(m=>(Array.isArray(m.folders)?m.folders:[]).filter(f=>f&&isU(f.k)&&typeof f.n==="string"&&f.n.trim()).map(f=>({k:f.k,n:f.n.trim().slice(0,30),s:f.n.trim().slice(0,30),e:f.n,se:f.n,c:UPAL[[...f.k].reduce((a,ch)=>a+ch.charCodeAt(0),0)%UPAL.length],g:[...f.n.trim()][0],u:1,owner:m.id})));
const allCats=()=>[...CATS,...uCats()];
const cat=k=>k==="nitya"?NCAT:CATS.find(c=>c.k===k)||(isU(k)&&uCats().find(c=>c.k===k))||CATS.find(c=>c.k==="general");
async function saveFolders(m,f){if(db)await db.doc("members/"+m.id).update({folders:f});else{m.folders=f;render(true)}}
async function newFolder(m){const n=(prompt(L("नए फ़ोल्डर का नाम लिखें (जैसे: आरती, गुरु भजन, नवरात्रि)","Name of the new folder"))||"").trim().slice(0,30);if(!n)return null;
 const old=Array.isArray(m.folders)?m.folders:[];if(old.some(f=>f.n===n)||CATS.some(c=>c.n===n||c.s===n)){alertBox(L("इस नाम का फ़ोल्डर पहले से है।","A folder with this name already exists."));return null}
 const k="u_"+Math.random().toString(36).slice(2,10);try{await saveFolders(m,[...old,{k,n}]);return k}catch(e){alertBox(L("फ़ोल्डर नहीं बन पाया। फिर कोशिश करें।","Could not create the folder."));return null}}
const APPV="102";
const NCAT={k:"nitya",n:"नित्य स्तुति",s:"नित्य स्तुति",c:"#8e1b2a",g:"ॐ"};
let NIT=[];// नित्य स्तुति texts load in the background after the app opens (they are large)
const useNit=()=>{if(!NIT.length&&window.NITYA){NIT=window.NITYA.map(b=>({...b,cat:"nitya",nitya:1}));render(true);const r=document.querySelector(".reader");r&&r._lv&&r._lv()}};
let nitP=null;const loadNit=()=>nitP||(nitP=window.NITYA?Promise.resolve(useNit()):new Promise((ok,no)=>{const s=document.createElement("script");s.src="nitya.js";s.onload=ok;s.onerror=no;document.head.append(s)}).then(useNit,()=>{nitP=null}));
const findB=id=>byId(bhajans,id)||NIT.find(x=>x.id===id);
const tag=b=>cat(b.cat).s+" #"+(b.no||"?");

let uid="",admin=false;
let mLoaded=false,db=null,members=[],bhajans=[],delM=[],delB=[],live=null,liveRaw=null,liveAt=0,prog=[],view={p:"home"},fs=22,loaded=0,lang="hi";try{lang=localStorage.getItem("ehmccLang")||"hi";if(!["hi","gu","ro","te","ta","kn","ml","bn","pa","or"].includes(lang))lang="hi"}catch(e){}
const trMem={};
// keep the words exactly as the person pasted them: only drop characters that can never be real text (invisible marks, replacement / dotted-circle signs)
const cleanT=t=>String(t||"").normalize("NFC").replace(/[\u200b\u2060\ufeff\ufffd\ufffc\u25cc\u0000-\u0008\u000e-\u001f\u007f-\u0084\u0086-\u009f]/g,"");
const normT=t=>cleanT(t).replace(/\r\n?|[\u2028\u2029\u0085\v\f]/g,"\n").replace(/[\u00a0\t]/g," ").split("\n").map(l=>l.replace(/ {2,}/g," ").trim()).join("\n").replace(/\n{3,}/g,"\n\n").trim();
const cleanTitle=(t,x)=>{let s=normT(t).split("\n")[0]||normT(x).split("\n")[0]||"भजन";s=s.replace(/[।॥|,.\s]+$/,"");return s.length>60?s.slice(0,58)+"…":s};
const normB=b=>({...b,title:cleanTitle(b.title,b.text),text:normT(b.text)});
const SLBL=/^(दोहा|चौपाई|छंद|श्लोक|सोरठा)$/;
const LBLINE=/^\s*[\(\[]?\s*(मुखड़ा|मुखडा|मुखडुं|मुखड़ुं|મુખડું|મુખડા|टेक|ध्रुव|अंतरा|अन्तरा|અંતરા|chorus|antara|stanza|verse|refrain)[^\n]{0,18}[:：]\s*$/i;
// भजन को सुंदर ढंग से सजाना (सिर्फ़ दिखाने में — सेव किया पाठ वैसा ही रहता है)
const LBASE=s=>(String(s).match(/[ऄ-हॐक़-ॡઅ-હૠૡA-Za-z0-9]/g)||[]).length;
const NUMLINE=/^\s*[(\[]?[\d०-९૦-૯]+\s*[.)\]:]?\s*$/,DEND=/[।॥|]\s*[\d०-९૦-૯]*\s*[।॥|]?\s*$/,VEND=/॥\s*[\d०-९૦-૯]*\s*[कख]?\s*॥?\s*$/;
const lnz=l=>toDeva(l).replace(/[^ऀ-ॣ०-ॿA-Za-z]/g,"");
const lclean=l=>l.replace(/^[\u0900-\u0903\u093A-\u094F\u0951-\u0954\s]+(?=\S)/,"").replace(/\u0951/g,"ं").replace(/॥[।॥|]+/g,"॥").replace(/।[।|]+/g,"॥").replace(/\s+[\u0900-\u0903]\s*$/,"").trim();
const mwid=(()=>{let c;return t=>{if(typeof document==="undefined")return LBASE(t)*17;c=c||document.createElement("canvas").getContext("2d");c.font='500 30px "Noto Sans Devanagari","Noto Sans Gujarati",Hind,sans-serif';return c.measureText(t).width}})();
function layoutV(vs,title,mj){mj=mj||38;const fits=(a,b)=>mj>100?mwid(a+" "+b)<=mj:LBASE(a)<=mj*.6&&LBASE(b)<=mj*.65&&LBASE(a)+LBASE(b)<=mj;
 const tz=title&&lnz(title);vs=vs.map(v=>v.split("\n").map(lclean).filter(Boolean).join("\n")).filter(Boolean);
 if(tz&&vs[0]){const f=vs[0].split("\n");if(f.length>1&&lnz(f[0])===tz&&!/[,،]\s*$/.test(f[0])&&(lnz(f[1]).startsWith(tz.slice(0,8))||/आरत|आरति|स्तुति|स्तोत्र|स्तुती|चालीसा|अष्टक|aarti|stuti/i.test(toDeva(f[0])))){f.shift();vs[0]=f.join("\n")}}
 let out=vs.flatMap(v=>v.split("\n").reduce((a,l)=>{if(NUMLINE.test(l))a.push([]);else a[a.length-1].push(l);return a},[[]]).filter(x=>x.length));
 // टूटी हुई छोटी पंक्तियाँ जोड़कर एक पंक्ति (4 छोटी → 2 पूरी)
 out=out.map(ls=>{if(ls.some((l,i)=>i&&lnz(l)===lnz(ls[i-1])))return ls;const r=[];for(let i=0;i<ls.length;i++){const a=ls[i],b=ls[i+1];
  if(b!=null&&!(tz&&i===0&&lnz(a)===tz&&ls===out[0]&&!/[,،]\s*$/.test(a))&&!/[।॥|!]/.test(a)&&!/\s[1१]\s*$/.test(a)&&!NUMLINE.test(b)&&LBASE(a)>=3&&LBASE(b)>=3&&LBASE(a)<=26&&LBASE(b)<=28&&fits(a,b)&&lnz(a)!==lnz(b)){r.push(a.replace(/[\s]+$/,"")+" "+b.trim());i++}else r.push(a)}return r});
 // बहुत लंबा एक ही बॉक्स हो तो ॥ या मुखड़े की वापसी पर अलग-अलग बॉक्स
 const c0=out[0]&&(tz&&lnz(out[0][0])===tz&&out[0][1]?out[0][1]:out[0][0]),ch=c0&&lnz(c0.split(/[,،।॥|]/)[0]);
 out=out.flatMap(ls=>{if(ls.length<=6)return [ls];const res=[];let cur=[];const byCh=ch&&ch.length>=4&&ls.slice(1).filter(l=>lnz(l).startsWith(ch)).length>=2;ls.forEach((l,j)=>{cur.push(l);if(cur.length>=2&&j<ls.length-1&&(byCh?j>0&&lnz(l).startsWith(ch)&&!(ls[j+1]&&lnz(ls[j+1]).startsWith(ch)):VEND.test(l))){res.push(cur);cur=[]}});
  if(cur.length){if(cur.length<2&&res.length)res[res.length-1].push(...cur);else res.push(cur)}
  return res.flatMap(c=>{if(c.length<=8)return [c];const q=[];for(let i=0;i<c.length;i+=4)q.push(c.slice(i,i+4));if(q.length>1&&q[q.length-1].length<2)q[q.length-2].push(...q.pop());return q})});
 return out.map(ls=>ls.join("\n"))}
const INFOLINE=/^\s*[\(\[]?\s*(राग|रागः|ताल|तालः|raag|raga|taal|tala)\s*[:：\-–]/i;
function paintLyr(node,text,k,plain,ttl){if(plain)return paintStuti(node,text,k);const info=[];const vs=layoutV(normT(text).split(/\n\n+/).map(v=>v.split("\n").filter(l=>{if(INFOLINE.test(toDeva(l))||INFOLINE.test(l)){info.push(l.replace(/[,،\s]+$/,""));return false}return !LBLINE.test(toDeva(l))&&!LBLINE.test(l)}).join("\n")).filter(Boolean),ttl,joinW()),mk=new Set((vs[0]||"").split("\n").map(x=>x.replace(/[।॥\s]+$/,"")));
 node.style.setProperty("--k",k||"var(--acc)");
 const sl=vs.length>1&&vs.filter(v=>/॥\s*[\d०-९૦-૯]+\s*[कख]?\s*॥\s*$/.test(v)).length>=vs.length*.6;
 const dh=sl?"":(vs[0]||"").split("\n")[0].replace(/[।॥|\s\d]+$/,"").trim(),isRep=v=>mk.has(v.split("\n").pop().replace(/[।॥\s]+$/,""));
 node.replaceChildren(...(info.length?[el("div",{class:"rinfo"},info.join(" · "))]:[]),...vs.map((v,i)=>el("div",{class:"verse"+(i===0&&!sl?" tek":"")+" n"+Math.min(v.split("\n").length,5)},vs.length>1?el("span",{class:"vl"},sl?L("श्लोक ","Verse ")+(i+1):i===0?L("मुखड़ा / ध्रुव पंक्ति","Chorus"):L("अंतरा ","Verse ")+i):null,
  ...v.split("\n").map((ln,j)=>{const d=el("div",{class:"ln"+(j===0?" first":"")+(i>0&&!sl&&mk.has(ln.replace(/[।॥\s]+$/,""))?" rep":"")});ln=ln.replace(/([।॥])\s*([\d०-९૦-૯]+(?:\s*[कख])?)\s*([।॥])/g,"$1$2$3").replace(/\s+(?=[।॥|!]\S*$)/,"\u00a0");
   const put=(tg,x)=>x.split(/([।॥|]+)/).forEach(p=>{if(!p)return;tg.append(/^[।॥|]+$/.test(p)?el("span",{class:"dd"},p):p)});const tm=ln.match(/^(.*?)(\S+\u00a0[।॥|!]\S*)$/);if(tm){put(d,tm[1]);const w=el("span",{class:"nw"});put(w,tm[2]);d.append(w)}else put(d,ln);return d}),
  i>0&&dh&&!isRep(v)?el("div",{class:"dhr","aria-label":L("ध्रुव पंक्ति दोहराएँ","Repeat chorus")},el("span",{class:"dhi"},"↻"),dh+" …"):null)))}
const SAMPUT="मंगल भवन अमंगल हारी। द्रवउ सो दसरथ अजिर बिहारी॥";
function paintStuti(node,text,k){node.style.setProperty("--k",k||"var(--acc)");const gu=/[\u0A80-\u0AFF]/.test(text),sk=/सुन्दरकाण्ड|સુન્દરકાણ્ડ/.test(text);
 node.replaceChildren(...normT(text).split(/\n\n+/).filter(Boolean).flatMap(v=>{const ls=v.split("\n");const lb=SLBL.test(toDeva(ls[0]))?ls.shift():"",lbd=toDeva(lb);
  return [el("div",{class:"verse st n"+Math.min(ls.length,5)+(!lb&&ls.length===1?" hd":"")},lb?el("span",{class:"vl"},lb):null,...ls.map(ln=>{const d=el("div",{class:"ln"}),m=ln.match(/^(.*?)(\S+)\s*॥\s*(\d+\s*[कख]?)\s*॥\s*$/),body=m?m[1]:ln;body.split(/([।॥|]+)/).forEach(p=>{if(!p)return;d.append(/^[।॥|]+$/.test(p)?el("span",{class:"dd"},p):p)});if(m)d.append(el("span",{class:"nw"},m[2],el("span",{class:"dd"},"॥"),el("span",{class:"vn"},m[3].replace(/\s+/g," ")),el("span",{class:"dd"},"॥")));return d})),sk&&(lbd==="दोहा"||lbd==="सोरठा")?el("div",{class:"smp"},gu?toGu(SAMPUT):SAMPUT):null]}).filter(Boolean))}
try{fs=+localStorage.getItem("ehmccFs")||22}catch(e){}
const setFs=v=>{fs=Math.max(14,Math.min(64,Math.round(v)));document.documentElement.style.setProperty("--fs",fs+"px");try{localStorage.setItem("ehmccFs",fs)}catch(e){}};
setFs(fs);
// keep the screen on while a bhajan is open
let wl=null,vid=null,awakeOn=false;
async function awake(on){awakeOn=on;
 if(!on){if(wl){try{wl.release()}catch(e){}wl=null}if(vid)vid.pause();return}
 if(wl)return;
 try{if(navigator.wakeLock){wl=await navigator.wakeLock.request("screen");wl.addEventListener("release",()=>{wl=null});return}}catch(e){}
 if(!vid){vid=document.createElement("video");vid.muted=true;vid.loop=true;vid.playsInline=true;vid.setAttribute("playsinline","");vid.setAttribute("muted","");vid.setAttribute("aria-hidden","true");vid.style.cssText="position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none";vid.src="data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAANzbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAB9AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAp10cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAB9AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAfQAAAAAAABAAAAAAIVbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAAoAAAAUABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABwG1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAYBzdGJsAAAAuHN0c2QAAAAAAAAAAQAAAKhhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAALmF2Y0MBQsAK/+EAFmdCwArZHsBEAAADAAQAAAMAUDxImSABAAVoy4PLIAAAABBwYXNwAAAAAQAAAAEAAAAUYnRydAAAAAAAAAy8AAAMvAAAABhzdHRzAAAAAAAAAAEAAAAUAAAEAAAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAAUAAAAAQAAAGRzdHN6AAAAAAAAAAAAAAAUAAACgwAAAAkAAAAKAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAUc3RjbwAAAAAAAAABAAADowAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNjAuMTYuMTAwAAAACGZyZWUAAAM3bWRhdAAAAnEGBf//bdxF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNjQgcjMxMDggMzFlMTlmOSAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMjMgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0wIHJlZj0zIGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDE6MHgxMTEgbWU9aGV4IHN1Ym1lPTcgcHN5PTEgcHN5X3JkPTEuMDA6MC4wMCBtaXhlZF9yZWY9MSBtZV9yYW5nZT0xNiBjaHJvbWFfbWU9MSB0cmVsbGlzPTEgOHg4ZGN0PTAgY3FtPTAgZGVhZHpvbmU9MjEsMTEgZmFzdF9wc2tpcD0xIGNocm9tYV9xcF9vZmZzZXQ9LTIgdGhyZWFkcz0xIGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBjb25zdHJhaW5lZF9pbnRyYT0wIGJmcmFtZXM9MCB3ZWlnaHRwPTAga2V5aW50PTI1MCBrZXlpbnRfbWluPTEwIHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NDAgcmM9Y3JmIG1idHJlZT0xIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAACmWIhA/yYoAAw+4AAAAFQZo4H+oAAAAGQZpUB/qAAAAABUGaYD/UAAAABUGagD/UAAAABUGaoD/UAAAABUGawD/UAAAABUGa4D/UAAAABUGbAD/UAAAABUGbID/UAAAABUGbQD/UAAAABUGbYD/UAAAABUGbgD/UAAAABUGboD/UAAAABUGbwD/UAAAABUGb4D/UAAAABUGaAD/UAAAABUGaID/UAAAABUGaQDvUAAAABUGaYDfU";document.body.append(vid)}
 try{await vid.play()}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&awakeOn){wl=null;awake(true)}});
document.addEventListener("pointerdown",()=>{if(awakeOn&&!wl&&vid&&vid.paused)awake(true)},{passive:true});
// pinch with two fingers to resize lyrics
const pinch0=n=>n;
function pinch(node){let d0=0,f0=fs;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 node.addEventListener("touchstart",e=>{if(e.touches.length===2){d0=dist(e.touches);f0=fs}},{passive:true});
 node.addEventListener("touchmove",e=>{if(e.touches.length===2&&d0){e.preventDefault();setFs(f0*dist(e.touches)/d0)}},{passive:false});
 node.addEventListener("touchend",()=>{d0=0},{passive:true});return node}
let rz=1;try{rz=+localStorage.getItem("ehmccRz")||1}catch(e){}
const joinW=()=>Math.min(innerWidth,1100)-110;
function fitSize(t,x){x=layoutV(normT(x).split(/\n\n+/),t,joinW()).join("\n");const c=document.createElement("canvas").getContext("2d");c.font='500 100px "Noto Sans Devanagari","Noto Sans Gujarati",Hind,sans-serif';
 const w=Math.max(1,...normT(x).split("\n").map(l=>c.measureText(l).width));return Math.max(28,Math.min(80,(Math.min(innerWidth,1100)-110)/w*100))}
// full-screen singing view: big letters, big back button, next/previous through a list
function reader(t,x,k,ro,list,idx,more){const ov=el("div",{class:"reader",role:"dialog","aria-label":"पूरी स्क्रीन भजन"});let base=24;
 const body=el("div",{class:"rbody"}),pos=el("b",{style:"color:var(--mut);font-size:15px"});
 const apply=()=>ov.style.setProperty("--rfs",Math.round(base*rz)+"px");
 const zoom=f=>{rz=Math.max(.5,Math.min(2.5,rz*f));try{localStorage.setItem("ehmccRz",rz)}catch(e){}apply()};
 const show=(t,x,k,ro,pl)=>{base=fitSize(t,x);apply();const n=el("div",{class:"lyr"+(ro?" "+(ro===true?"ro":ro):"")});paintLyr(n,x,k,pl,t);const bb=(list||more)&&findB(list?list[idx]:more);body.replaceChildren(el("div",{class:"ttl"},t),bb?stLine(bb):null,n);ov.scrollTo(0,0)};
 {let d0=0,z0=1;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);ov.addEventListener("touchstart",e=>{if(e.touches.length===2){d0=dist(e.touches);z0=rz}},{passive:true});ov.addEventListener("touchmove",e=>{if(e.touches.length===2&&d0){e.preventDefault();rz=Math.max(.5,Math.min(2.5,z0*dist(e.touches)/d0));apply()}},{passive:false});ov.addEventListener("touchend",e=>{if(d0&&e.touches.length<2){d0=0;try{localStorage.setItem("ehmccRz",rz)}catch(x){}}},{passive:true});ov.addEventListener("gesturestart",e=>e.preventDefault())}
 const open=i=>{const b=findB(list[i]);if(!b)return;idx=i;pos.textContent=(i+1)+" / "+list.length;applyLang();lv();prev.disabled=i<=0;next.disabled=i>=list.length-1};
 const prev=el("button",{class:"btn o",onclick:()=>open(idx-1)},L("← पिछला","← Previous")),next=el("button",{class:"btn",onclick:()=>open(idx+1)},L("अगला भजन →","Next bhajan →"));
 const lbtn=el("button",{class:"btn sm lvb",hidden:""});const curId=()=>list?list[idx]:more;
 const as=autoScroll(()=>ov).attach(ov);let asId=null;
 const lv=()=>{const id=curId();if(id&&live===id){if(asId!==id){asId=id;as.arm(4000)}}else{asId=null;as.stop()}if(!isTeam()||!id){lbtn.hidden=true;return}lbtn.hidden=false;const on=live===id;lbtn.classList.toggle("on",on);lbtn.replaceChildren(el("span",{class:"rdot"}),el("span",{class:"lvt"},on?L("भजन LIVE चल रहा · बंद करें","Bhajan LIVE · stop"):L("भजन LIVE करें","Go LIVE with bhajan")));
  lbtn.onclick=async()=>{lbtn.disabled=true;mySet=on?"":id;await setLive(on?"":id);lbtn.disabled=false;lv()}};ov._lv=lv;
 let rl="hi";try{rl=localStorage.getItem("ehmccLang")||"hi"}catch(e){}if(!LCODES.includes(rl))rl="hi";
 const lch=el("span");
 const drawL=()=>lch.replaceChildren(langPick(()=>rl,k=>{rl=k;try{localStorage.setItem("ehmccLang",k)}catch(e){}applyLang()}));
 async function applyLang(){const b=findB(curId());if(!b)return;lch.hidden=!!bImgs(b).length;if(bImgs(b).length){body.replaceChildren(el("div",{class:"ttl"},b.title),photoLyr(b));ov.scrollTo(0,0);return}const k=cat(b.cat).c,pl=!!b.nitya;if(rl==="hi"&&!needsConv(b)){show(b.title,b.text,k,false,pl);return}
  body.replaceChildren(el("p",{class:"note"},L("भाषा बदल रहे हैं…","Changing language…")));const want=rl,id=b.id;
  try{const r=await translated(b,want);if(want!==rl||curId()!==id)return;show(r.title,r.text,k,want,pl)}catch(e){if(want!==rl)return;show(b.title,b.text,k,false,pl);body.prepend(el("p",{class:"note"},e.user||L("भाषा नहीं बदल सकी — इंटरनेट देखें।","Could not change language — check internet.")))}}
 let popped=false;const close=()=>{if(!ov.isConnected)return;ov.remove();awake(view.p==="bhajan");if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});if(!popped){try{history.back()}catch(e){}}};
 ov._close=()=>{popped=true;close()};
 ov.append(el("div",{class:"rbar"},el("button",{class:"rback",onclick:close,"aria-label":L("वापस","Back")},"‹ "+L("वापस","Back")),el("span",{style:"flex:1"}),lch,tpBtn(),lbtn),
  pinch0(body),as.el,list&&list.length>1?el("div",{class:"rnav"},prev,pos,next):"");
 document.querySelectorAll(".reader").forEach(r=>r.remove());document.body.append(ov);ov.tabIndex=-1;ov.focus();ov.onkeydown=e=>{if(e.key==="Escape")close();if(list&&e.key==="ArrowRight"&&idx<list.length-1)open(idx+1);if(list&&e.key==="ArrowLeft"&&idx>0)open(idx-1)};
 try{history.pushState({v:view,rd:1},"")}catch(e){}
 drawL();if(list)open(idx||0);else if(more)applyLang();else{lch.hidden=true;show(t,x,k,ro)}lv();awake(true);if(ui==="en")trNode(ov);
 try{ov.requestFullscreen&&ov.requestFullscreen().catch(()=>{})}catch(e){}}
function sing(id,list){const b=findB(id);if(!b)return;if(b.nitya)list=NIT.map(x=>x.id);list=(list||[]).filter(x=>findB(x));if(!list.includes(id))list=[id];reader(b.title,b.text,cat(b.cat).c,false,list,list.indexOf(id),id)}
const uidNew=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const owns=m=>!!(m&&uid&&(Array.isArray(m.uids)?m.uids.includes(uid):m.uid===uid));
const mine=m=>owns(m);
const canManage=m=>mine(m)||admin;
const myMember=g=>members.find(m=>owns(m)&&!!m.guest===!!g&&!(m.forOther&&m.uids&&m.uids[0]===uid));
const team=()=>members.filter(m=>!m.guest);
let role="";try{role=localStorage.getItem("ehmccRole")||""}catch(e){}
const setRole=v=>{role=v;try{localStorage.setItem("ehmccRole",v)}catch(e){}};
const isTeam=()=>admin||role==="team";
const byId=(a,id)=>a.find(x=>x.id===id);
const nextNo=k=>bhajans.filter(b=>b.cat===k).reduce((a,b)=>Math.max(a,b.no||0),0)+1;

async function save(col,id,data){if(col==="bhajans"&&data.text!=null)data={...data,title:cleanTitle(data.title,data.text),text:normT(data.text)};if(db){await db.doc(col+"/"+id).set(data)}else{const a=col==="members"?members:bhajans;const i=a.findIndex(x=>x.id===id);const v=col==="bhajans"?normB({id,...data}):{id,...data};i<0?a.push(v):a[i]=v;render(true)}}
const BINKEEP=30*864e5;
async function remove(col,id,hard){if(db){if(hard)await db.doc(col+"/"+id).delete();else await db.doc(col+"/"+id).update({del:Date.now()})}else{if(col==="members")members=members.filter(x=>x.id!==id);else bhajans=bhajans.filter(x=>x.id!==id);render(true)}}
const LIVE_MS=15*60e3;let mySet=null,liveSeen=false;
function liveTick(f){const n=liveRaw&&liveAt&&Date.now()-liveAt<LIVE_MS?liveRaw:null;const was=live;if(n!==live||f){live=n;render();const r=document.querySelector(".reader");r&&r._lv&&r._lv();
  if(n&&n!==was&&liveSeen&&n!==mySet&&view.p!=="watch")liveToast(n);liveSeen=true}}
// LIVE alert: temple-bell chime (made in the browser, no file) + phone notification when the app is in the background
let actx=null;const unlockA=()=>{try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();if(actx.state!=="running")actx.resume()}catch(e){}};
addEventListener("pointerdown",unlockA,{passive:true});
const alertOn=()=>{try{return localStorage.getItem("ehmccAlert")!=="0"}catch(e){return true}};
const canNote=()=>"Notification" in window&&"serviceWorker" in navigator;
function chime(){unlockA();if(!actx)return;const t=actx.currentTime+.05;[[880,0],[1319,.4]].forEach(([f,d])=>[[1,.07],[2.76,.012]].forEach(([h,v])=>{const o=actx.createOscillator(),g=actx.createGain();o.type="sine";o.frequency.value=f*h;g.gain.setValueAtTime(0,t+d);g.gain.linearRampToValueAtTime(v,t+d+.01);g.gain.exponentialRampToValueAtTime(.0003,t+d+1.2);o.connect(g);g.connect(actx.destination);o.start(t+d);o.stop(t+d+1.3)}))}
function liveAlert(b,m){if(!alertOn())return;chime();
 if(canNote()&&Notification.permission==="granted"&&document.visibilityState!=="visible")navigator.serviceWorker.ready.then(r=>r.showNotification(L("LIVE भजन चल रहा है","LIVE bhajan now"),{body:b.title+(m?" — "+m.name:""),tag:"ehmcc-live",renotify:true,vibrate:[200,100,200,100,200],icon:"img/icon-192.png",badge:"img/favicon.png",data:{id:b.id}})).catch(()=>{})}
function paintBell(){const b=$("#hbell");if(!b)return;const on=alertOn(),need=on&&canNote()&&Notification.permission==="default";
 b.className="hbell"+(on?" on":"")+(need?" need":"");b.innerHTML=svgI(on?IC.bell:IC.bellx).outerHTML;b.setAttribute("aria-label",on?L("LIVE घंटी चालू — बंद करने के लिए दबाएँ","LIVE bell on — tap to turn off"):L("LIVE घंटी बंद — चालू करने के लिए दबाएँ","LIVE bell off — tap to turn on"));b.title=b.getAttribute("aria-label")}
async function bellTap(){unlockA();const on=alertOn(),need=on&&canNote()&&Notification.permission==="default";
 if(need){try{await Notification.requestPermission()}catch(e){}}else{try{localStorage.setItem("ehmccAlert",on?"0":"1")}catch(e){}if(!on)chime()}
 paintBell();document.querySelectorAll(".btoast").forEach(x=>x.remove());const t=el("div",{class:"btoast",role:"status"},alertOn()?L("🔔 LIVE घंटी चालू — कोई भजन LIVE करेगा तो घंटी बजेगी","Bell on — rings when someone goes LIVE"):L("LIVE घंटी बंद","LIVE bell off"));document.body.append(t);setTimeout(()=>t.remove(),2600)}
// Attendance: each member ticks "present today"; stored as ISO dates in their own member doc (from 1 Jan for yearly %)
const dayISO=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
// भजन के दिन: हर हफ़्ते तय दिन (default रविवार + मंगलवार), आयोजक किसी दिन को रद्द कर सकता है या अलग दिन जोड़ सकता है (config/sched)
let SCH={days:[0,2],off:[],extra:[],info:{},def:{}};
const WDH=["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"],WDE=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const isoD=x=>{const [y,m,d]=x.split("-").map(Number);return new Date(y,m-1,d)};
const fmtS=x=>{const d=isoD(x);return d.toLocaleDateString(ui==="en"?"en-GB":"hi-IN",{weekday:"long",day:"numeric",month:"long"})};
const relS=x=>{const t=new Date(),n=Math.round((isoD(x)-new Date(t.getFullYear(),t.getMonth(),t.getDate()))/864e5);return n===0?L("आज","Today"):n===1?L("कल","Tomorrow"):L(WDH[isoD(x).getDay()],WDE[isoD(x).getDay()])};
function sessions(n=8){const out=[],t=new Date();for(let i=0;i<460&&out.length<n;i++){const d=new Date(t.getFullYear(),t.getMonth(),t.getDate()+i),x=dayISO(d),reg=SCH.days.includes(d.getDay()),ex=SCH.extra.includes(x);if(reg||ex)out.push({s:x,off:SCH.off.includes(x),ex:ex&&!reg})}return out}
const nextSess=()=>sessions(12).find(x=>!x.off)||null;
// रद्द भजन की लाल पट्टी: सिर्फ़ 3 दिन पहले से दिखे
const offSoon=()=>{const t=new Date(),d0=new Date(t.getFullYear(),t.getMonth(),t.getDate());return sessions(6).filter(x=>x.off&&isoD(x.s)-d0<=3*864e5)};
const presOn=x=>x?team().filter(m=>Array.isArray(m.days)&&m.days.includes(x)):[];
const presToday=()=>presOn((nextSess()||{}).s);
async function saveSch(n){const keep=x=>x>=dayISO(new Date(Date.now()-864e5)),info={};Object.entries(n.info||{}).forEach(([k,v])=>{if(keep(k)&&v&&Object.values(v).some(Boolean))info[k]=v});
 n={days:[...new Set(n.days)].filter(d=>d>=0&&d<7).sort(),off:[...new Set(n.off)].filter(keep).sort(),extra:[...new Set(n.extra)].filter(keep).sort(),info,def:n.def||{}};
 if(!db){SCH=n;render(true);return}try{await db.doc("config/sched").set({...n,at:Date.now()});SCH=n;render(true);alertBox(L("✓ सेव हो गया","✓ Saved"))}catch(e){alertBox(L("भजन के दिन सेव नहीं हो पाए। दोबारा कोशिश करें।","Could not save the bhajan days."))}}
// विवरण: शीर्षक, समय, जगह, नोट (आयोजक लिखते हैं) — हर बार का समय/जगह SCH.def से
const tOf=v=>v&&v.t1?tRange(v.t1,v.t2):(v&&v.time)||"";
const sInfo=x=>{const i=(SCH.info||{})[x]||{},d=SCH.def||{};return {t:i.t||"",alt:i.alt||"",time:tOf(i)||tOf(d),place:i.place||d.place||"",note:i.note||""}};
const sLine=x=>{const i=sInfo(x);return [i.alt?L("🔄 भजन की जगह: ","🔄 Instead of bhajan: ")+i.alt:"",i.t,i.time,i.place].filter(Boolean).join(" · ")};
async function markDay(m,on,x){x=x||(nextSess()||{}).s||dayISO();let d=(Array.isArray(m.days)?m.days:[]).filter(y=>typeof y==="string"&&/^\d{4}-\d\d-\d\d$/.test(y)&&y!==x);if(on)d.push(x);d.sort();
 if(db){try{await db.doc("members/"+m.id).update({days:d})}catch(e){alertBox(L("उपस्थिति सेव नहीं हो पाई। दोबारा कोशिश करें।","Could not save attendance. Please try again."))}}else{m.days=d;render(true)}}
function attendCard(){const me=myMember(),n=nextSess(),p=presOn(n&&n.s),here=!!(me&&p.includes(me)),o=offSoon();
 const due=n&&me&&!here&&isoD(n.s)-new Date(new Date().toDateString())<=864e5;
 return el("div",{class:"hcard attc"+(due?" due":"")},
  o.map(x=>el("div",{class:"aoff"},"🚫 ",fmtS(x.s),L(" को भजन नहीं है"," — no bhajan"))),
  n?[el("div",{class:"ahd",onclick:()=>go("attend")},el("div",{style:"flex:1"},el("small",null,L("आगामी भजन","Next bhajan")),el("b",null,relS(n.s)+" · "+fmtS(n.s).replace(/^[^,]*,\s*/,""))),el("span",{class:"acnt"},el("b",null,String(p.length)),el("small",null,L("आ रहे हैं","coming")))),
   el("div",{class:"arow2"},el("span",{class:"stack",onclick:()=>go("attend")},p.slice(0,5).map(m=>avatar(m)),p.length>5?el("i",null,"+"+(p.length-5)):null,!p.length?el("small",null,L("अभी किसी ने ✓ नहीं किया","Nobody yet")):null),
    me&&el("button",{class:"agoing"+(here?" on":""),"aria-pressed":String(here),onclick:()=>markDay(me,!here,n.s)},here?L("✓ मैं आऊँगा","✓ I'm coming"):L("मैं आऊँगा?","I'll come?"))),
   due&&el("small",{class:"adue"},L("🔔 याद दिलाना: ","🔔 Reminder: ")+relS(n.s)+L(" भजन है — आ रहे हैं तो ✓ दबाएँ"," is bhajan — tap ✓ if you're coming"))]
  :el("small",null,L("अभी कोई भजन का दिन तय नहीं है","No bhajan day set yet")))}
// सुबह 8 बजे की याद: फ़ोन की सूचना (web push). भेजने का काम GitHub पर रोज़ चलने वाला छोटा प्रोग्राम करता है.
const VAPID="BOKZ-oWowcDb3sPiyUz2WXtEV7lnqpAnA6fiwBIWhHlp6wUYfNayvioNc9ORqZzsOSIVZoT5XRypI-YrP8SGn7Y";
const pushOK=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent),isApp=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone;
let pushEp=null,pushChk=false;
function pushCheck(){if(pushChk||!pushOK())return;pushChk=true;navigator.serviceWorker.ready.then(r=>r.pushManager.getSubscription()).then(x=>{pushEp=x?x.endpoint:null;render(true)}).catch(()=>{})}
const pushMine=me=>!!(me&&pushEp&&Array.isArray(me.push)&&me.push.some(x=>x&&x.e===pushEp));
const b64u=t=>{const p="=".repeat((4-t.length%4)%4),r=atob((t+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(r,c=>c.charCodeAt(0))};
async function pushSub(me,quiet){const r=await navigator.serviceWorker.ready;let x=await r.pushManager.getSubscription();
 x=x||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID)});const j=x.toJSON(),list=(Array.isArray(me.push)?me.push:[]).filter(y=>y&&y.e);
 if(!list.some(y=>y.e===j.endpoint))await db.doc("members/"+me.id).update({push:[...list,{e:j.endpoint,p:j.keys.p256dh,a:j.keys.auth,at:Date.now()}].slice(-5)});pushEp=j.endpoint;render(true)}
// सभी सदस्यों के लिए याद अपने-आप चालू: अनुमति पहले से है तो चुपचाप जुड़ जाए, नहीं तो होम पर एक बार "ठीक है" पूछे
let pushAutoDone=false;
function pushAuto(me){if(pushAutoDone||!me||me.guest||!db||!pushOK()||(isIOS()&&!isApp()))return;pushAutoDone=true;
 navigator.serviceWorker.ready.then(r=>r.pushManager.getSubscription()).then(x=>{pushEp=x?x.endpoint:null;pushChk=true;
  let off="";try{off=localStorage.getItem("ehmccPushOff")||""}catch(e){}
  if(off)return render(true);
  if(Notification.permission==="granted"&&!pushMine(me))return pushSub(me,true).catch(()=>{});render(true)}).catch(()=>{})}
const pushAskNow=me=>{if(!me||me.guest||!pushOK()||Notification.permission!=="default"||pushMine(me))return false;let off="",later=0;try{off=localStorage.getItem("ehmccPushOff")||"";later=+localStorage.getItem("ehmccPushLater")||0}catch(e){}return !off&&Date.now()>later};
function pushAskCard(me){if(!pushAskNow(me)||(isIOS()&&!isApp()))return null;
 return el("div",{class:"card pask"},el("b",null,"🔔 ",L("भजन की याद","Bhajan reminder")),el("p",null,L("भजन वाले दिन सुबह 8 बजे आपके फ़ोन पर याद आएगी। नीचे 'ठीक है' दबाएँ, फिर फ़ोन पूछे तो 'Allow' दबाएँ।","On bhajan days you'll get a reminder at 8 am. Tap OK, then Allow.")),
  el("div",{class:"row",style:"gap:8px"},el("button",{class:"btn",onclick:async()=>{try{if(await Notification.requestPermission()!=="granted"){render(true);return alertBox(L("अनुमति नहीं मिली। बाद में उपस्थिति पेज के 🔔 बटन से चालू कर सकते हैं।","Not allowed. You can turn it on later from the 🔔 button on the Attendance page."))}await pushSub(me);alertBox(L("✓ चालू हो गया। भजन वाले दिन सुबह 8 बजे याद आएगी।","✓ On. You'll get a reminder at 8 am on bhajan days."))}catch(e){alertBox(L("याद चालू नहीं हो पाई। दोबारा कोशिश करें।","Could not turn on the reminder."))}}},L("ठीक है","OK")),
   el("button",{class:"btn o",onclick:()=>{try{localStorage.setItem("ehmccPushLater",String(Date.now()+3*864e5))}catch(e){}render(true)}},L("बाद में","Later"))))}
async function pushToggle(me){if(!me)return;if(!pushOK()||(isIOS()&&!isApp()))return alertBox(isIOS()?L("iPhone पर सूचना के लिए पहले ऐप को होम स्क्रीन पर लगाएँ: Safari में नीचे Share (⬆) → 'Add to Home Screen'। फिर होम स्क्रीन वाले आइकन से ऐप खोलकर यह बटन दबाएँ।","On iPhone, first add the app to the Home Screen (Share ⬆ → Add to Home Screen), open it from there and tap this again."):L("इस फ़ोन/ब्राउज़र में सूचना नहीं आ सकती। Chrome में खोलकर देखें।","This browser cannot show notifications. Try Chrome."));
 try{if(pushMine(me)){const r=await navigator.serviceWorker.ready,x=await r.pushManager.getSubscription();await db.doc("members/"+me.id).update({push:(me.push||[]).filter(y=>y&&y.e!==pushEp)});if(x)await x.unsubscribe().catch(()=>{});pushEp=null;try{localStorage.setItem("ehmccPushOff","1")}catch(e){}render(true);return alertBox(L("सुबह की याद बंद कर दी।","Morning reminder turned off."))}
  try{localStorage.removeItem("ehmccPushOff")}catch(e){}
  if(Notification.permission!=="granted"&&await Notification.requestPermission()!=="granted")return alertBox(L("सूचना की अनुमति नहीं मिली। फ़ोन की सेटिंग में इस ऐप के लिए Notifications चालू करें।","Notifications are blocked. Allow them in the phone settings."));
  await pushSub(me);alertBox(L("✓ चालू हो गया। भजन वाले दिन सुबह 8 बजे इस फ़ोन पर याद आएगी।","✓ On. On bhajan days you'll get a reminder at 8 am."))}catch(e){alertBox(L("याद चालू नहीं हो पाई। दोबारा कोशिश करें।","Could not turn on the reminder. Please try again."))}}
// समय: "19:00" → "शाम 7:00"
const fmtT=t=>{if(!/^\d\d:\d\d$/.test(t||""))return "";const [h,m]=t.split(":").map(Number),h12=(h%12)||12,mm=":"+String(m).padStart(2,"0");
 return ui==="en"?h12+mm+(h<12?" am":" pm"):(h<4?"रात ":h<12?"सुबह ":h<16?"दोपहर ":h<20?"शाम ":"रात ")+h12+mm};
const tRange=(a,b)=>a&&b?fmtT(a)+L(" से "," – ")+fmtT(b)+L(" बजे",""):a?fmtT(a)+L(" बजे",""):"";
// mode: "event" = तारीख़ + सब; "full" = एक दिन का विवरण; "def" = हर बार का समय/जगह
function infoForm(v,save,mode){const f=(k,ph)=>el("input",{type:"text",class:"dinp",maxlength:"120",placeholder:ph,value:v[k]||"","data-k":k});
 const lab=(t,x)=>el("label",{class:"ilab"},el("span",null,t),x);
 const d=mode==="event"?el("input",{type:"date",class:"dinp",min:dayISO(),value:v.date||""}):null;
 const t1=el("input",{type:"time",class:"dinp",value:v.t1||""}),t2=el("input",{type:"time",class:"dinp",value:v.t2||""});
 const alt=mode==="full"?f("alt",L("जैसे: सुंदरकांड पाठ / मंदिर सेवा / सत्संग","e.g. Sundar Kand path / temple seva")):null;
 const ins=[mode!=="def"&&f("t",L("जैसे: 108 हनुमान चालीसा पाठ","e.g. 108 Hanuman Chalisa path")),f("place",L("जैसे: मंदिर हॉल / किसी का घर","e.g. Mandir hall / a home")),mode!=="def"&&f("note",L("जैसे: सभी परिवार सहित आएँ","Note"))].filter(Boolean);
 return el("div",{class:"iform"},d&&lab(L("📅 तारीख़","📅 Date"),d),ins[0]&&mode!=="def"&&lab(mode==="event"?L("✨ कार्यक्रम का नाम","✨ Programme"):L("✨ शीर्षक (चाहें तो)","✨ Title (optional)"),ins[0]),
  el("div",{class:"row",style:"gap:8px"},lab(L("🕖 समय से","🕖 From"),t1),lab(L("तक","To"),t2)),
  alt&&lab(L("🔄 इस दिन भजन की जगह क्या है? (भजन ही है तो खाली छोड़ें)","🔄 Instead of bhajan this day? (leave empty if bhajan)"),alt),
  lab(L("📍 जगह","📍 Place"),ins[mode==="def"?0:1]),mode!=="def"&&lab(L("📝 नोट","📝 Note"),ins[2]),
  v.time&&!v.t1?el("small",{class:"note"},L("अभी का समय: ","Current time: ")+v.time):null,
  el("button",{class:"btn sm",onclick:()=>{const o={};[...ins,alt].filter(Boolean).forEach(i=>o[i.dataset.k]=i.value.trim().slice(0,120));o.t1=t1.value;o.t2=t2.value;o.time=tRange(t1.value,t2.value)||(v.t1?"":v.time||"");
   if(t1.value&&t2.value&&t2.value<=t1.value)return alertBox(L("'तक' वाला समय 'से' के बाद का होना चाहिए।","End time must be after start time."));
   if(d){if(!/^\d{4}-\d\d-\d\d$/.test(d.value))return alertBox(L("पहले तारीख़ चुनें।","Pick a date first."));if(!o.t)return alertBox(L("कार्यक्रम का नाम लिखें।","Write the programme name."));o.date=d.value}
   save(o)}},L("सेव करें","Save")))}
// सदस्यों की राय: ⭐ 1–5, छोटा रिव्यू, सुझाव — हर सदस्य की अपनी प्रोफ़ाइल में (fb) सेव
const fbOf=m=>m&&m.fb&&typeof m.fb==="object"&&m.fb.s>=1&&m.fb.s<=5?m.fb:null;
const stars=(n,sz)=>el("span",{class:"stars",style:sz?"font-size:"+sz:""},"★".repeat(n),el("i",null,"★".repeat(5-n)));
function rateCard(me){if(!me)return null;const old=fbOf(me);let sel=old?old.s:0;
 const all=members.map(fbOf).filter(Boolean),avg=all.length?(all.reduce((a,x)=>a+x.s,0)/all.length):0;
 const head=el("div",{class:"rhd"},el("b",null,"⭐ ",L("यह ऐप कैसा लगा?","How do you like the app?")),all.length?el("small",null,avg.toFixed(1)+" ★ · "+all.length+L(" सदस्यों की राय"," ratings")):null);
 if(!hOpen.rate)return pill("ratep",el("span",{style:"font-size:22px;margin-inline-start:4px"},"⭐"),L("यह ऐप कैसा लगा?","How do you like the app?"),old?[L("आपकी राय: ","Your rating: "),"★".repeat(old.s)+"☆".repeat(5-old.s)].join(""):(all.length?avg.toFixed(1)+" ★ · "+all.length+L(" सदस्यों की राय · आप भी दें"," ratings · add yours"):L("सितारे, रिव्यू और सुझाव दें","Give stars, a review and a suggestion")),()=>hTog("rate"),hArrow("rate"));
 if(false)return el("div",{class:"card rate"},head,el("div",{class:"row",style:"gap:8px;align-items:center;margin-top:4px"},el("span",{style:"flex:1"},L("आपकी राय: ","Your rating: "),stars(old.s)),el("button",{class:"btn o sm",onclick:()=>hTog("rate")},L("बदलें","Change"))),
  admin&&el("button",{class:"hlink",onclick:()=>go("reviews")},L("सभी रिव्यू और सुझाव देखें ›","See all reviews ›")));
 const sb=[1,2,3,4,5].map(i=>el("button",{class:"sbtn"+(i<=sel?" on":""),"aria-label":i+" star",onclick:()=>{sel=i;sb.forEach((b,j)=>b.classList.toggle("on",j<i))}},"★"));
 const r=el("textarea",{class:"dinp",rows:"2",maxlength:"300",placeholder:L("छोटा सा रिव्यू — क्या अच्छा लगा?","A short review — what do you like?")},old?old.r||"":"");
 const g=el("textarea",{class:"dinp",rows:"2",maxlength:"300",placeholder:L("सुझाव — क्या और होना चाहिए?","Suggestion — what should be added?")},old?old.g||"":"");
 return el("div",{class:"card rate"},head,el("div",{class:"srow2"},sb),r,g,el("div",{class:"row",style:"gap:8px"},el("button",{class:"btn sm",onclick:async()=>{if(!sel)return alertBox(L("पहले सितारे चुनें (1 से 5)।","Pick the stars first (1–5)."));
  try{await db.doc("members/"+me.id).update({fb:{s:sel,r:r.value.trim().slice(0,300),g:g.value.trim().slice(0,300),at:Date.now()}});hOpen.rate=false;render(true);alertBox(L("🙏 धन्यवाद! आपकी राय सेव हो गई।","🙏 Thank you! Saved."))}catch(e){alertBox(L("राय सेव नहीं हो पाई। दोबारा कोशिश करें।","Could not save. Please try again."))}}},L("भेजें","Send")),
  el("button",{class:"btn o sm",onclick:()=>hTog("rate")},L("बंद करें","Close"))),admin&&el("button",{class:"hlink",onclick:()=>go("reviews")},L("सभी रिव्यू और सुझाव देखें ›","See all reviews ›")))}
function remindText(){const n=nextSess(),o=offSoon(),u=location.origin+location.pathname;
 return "🙏 जय श्री कृष्ण — EHMCC भजन टीम\n\n"+o.map(x=>"🚫 "+fmtS(x.s)+" को भजन नहीं है।\n").join("")+(n?"🪔 "+relS(n.s)+", "+fmtS(n.s)+" को भजन है।\n"+(()=>{const i=sInfo(n.s);return (i.alt?"🔄 इस दिन भजन की जगह: "+i.alt+"\n":"")+(i.t?"✨ "+i.t+"\n":"")+(i.time?"🕖 "+i.time+"\n":"")+(i.place?"📍 "+i.place+"\n":"")+(i.note?"📝 "+i.note+"\n":"")})()+"आ रहे हैं तो ऐप में ✓ \"मैं आऊँगा\" दबाएँ:\n"+u:"")}
async function sendRemind(){const t=remindText();try{if(navigator.share){await navigator.share({text:t});return}}catch(e){if(e&&e.name==="AbortError")return}window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank")}
function attBox(onPage){const me=myMember(),n=nextSess();if(!n)return el("div",{class:"attbox"},el("small",null,L("अभी कोई भजन का दिन तय नहीं है","No bhajan day set yet")));
 const p=presOn(n.s),here=!!(me&&p.includes(me)),i=sInfo(n.s),cols=["#e8c77a","#ffb3c1","#a0e7e5","#c3b1e1","#ffd6a5","#b5ead7"];
 const f0=sessions(1)[0],ni=sInfo(n.s);
 // nearest day is cancelled: show it big; the next bhajan only small below (it moves up by itself after that day)
 if(!onPage&&f0&&f0.off&&offSoon().some(x=>x.s===f0.s)){const ci=sInfo(f0.s);
  return el("div",{class:"attbox abcan",onclick:()=>go("attend")},
   el("div",{class:"abtop"},el("div",{style:"flex:1;min-width:0"},el("small",null,"🚫 ",L("इस दिन भजन नहीं है","No bhajan on this day")),el("b",null,relS(f0.s)+" · "+fmtS(f0.s).replace(/^[^,]*,\s*/,"")),ci.note?el("small",{class:"abln"},ci.note):null),el("div",{class:"abx"},L("रद्द","Cancelled"))),
   el("div",{class:"abnext"},L("अगला भजन: ","Next bhajan: "),el("b",null,relS(n.s)+" · "+fmtS(n.s).replace(/^[^,]*,\s*/,"")),[ni.time,ni.place].filter(Boolean).length?" · "+[ni.time,ni.place].filter(Boolean).join(" · "):""))}
 return el("div",{class:"attbox",onclick:onPage?null:()=>go("attend")},
  el("div",{class:"abtop"},el("div",{style:"flex:1;min-width:0"},el("small",null,L("आगामी भजन","Next bhajan")),el("b",null,relS(n.s)+" · "+fmtS(n.s).replace(/^[^,]*,\s*/,"")),
    i.alt&&el("div",{class:"abalt"},L("🔄 भजन की जगह: ","🔄 Instead of bhajan: ")+i.alt),[i.t,i.time,i.place].filter(Boolean).length?el("small",{class:"abln"},[i.t,i.time,i.place].filter(Boolean).join(" · ")):null),
   el("div",{class:"abnum"},el("b",null,String(p.length)),el("small",null,L("आ रहे हैं","coming")))),
  el("div",{class:"abfaces"},p.length?[...p.slice(0,9).map((m,k)=>{const a=avatar(m);a.classList.add("abav");a.style.borderColor=cols[k%cols.length];a.title=m.name;return a}),p.length>9?el("span",{class:"abmore"},"+"+(p.length-9)):null,
    el("span",{class:"abnames"},p.slice(0,3).map(m=>m.name).join(", ")+(p.length>3?L(" और "+(p.length-3)," +"+(p.length-3)):""))]:el("span",{class:"abnames"},L("अभी किसी ने ✓ नहीं किया — आप पहले बनें!","Nobody yet — be the first!"))),
  me&&el("button",{class:"abbtn"+(here?" on":""),onclick:e=>{e.stopPropagation();markDay(me,!here,n.s)}},here?L("✓ मैं आ रहा/रही हूँ","✓ I'm coming"):L("मैं आऊँगा ✓ दबाएँ","Tap — I'll come ✓")))}
function specialCard(){const n=nextSess(),l=sessions(80).filter(x=>!x.off&&(!n||x.s!==n.s)&&(x.ex||sInfo(x.s).t||sInfo(x.s).alt)&&isoD(x.s)-new Date()<90*864e5).slice(0,3);if(!l.length)return null;
 return el("div",{class:"card spc",onclick:()=>go("attend")},el("b",{class:"spch"},"⭐ ",L("आने वाले विशेष कार्यक्रम","Upcoming special programmes")),
  l.map(x=>{const i=sInfo(x.s),d=isoD(x.s);return el("div",{class:"spr"},el("span",{class:"spd"},el("b",null,String(d.getDate())),el("small",null,d.toLocaleDateString(ui==="en"?"en-GB":"hi-IN",{month:"short"}))),
   el("span",{class:"spt"},el("b",null,i.alt||i.t||L("भजन","Bhajan")),el("small",null,[relS(x.s),i.alt&&i.t?i.t:"",i.time,i.place].filter(Boolean).join(" · "))))}))}
function attendPill(){const me=myMember(),n=nextSess(),p=presOn(n&&n.s),here=!!(me&&p.includes(me));
 return pill("attend",svgI(IC.tick),n?L("आगामी भजन: ","Next bhajan: ")+relS(n.s)+" — "+p.length+L(" आ रहे हैं"," coming"):L("उपस्थिति","Attendance"),n?(sLine(n.s)||fmtS(n.s))+(p.length?" · "+p.map(m=>m.name).join(", "):L(" · आ रहे हैं? ✓ दबाएँ"," · Coming? Tap ✓")):"",()=>go("attend"),
  me&&n?el("button",{class:"bellt"+(here?" on":""),"aria-pressed":String(here),onclick:e=>{e.stopPropagation();markDay(me,!here,n.s)}},svgI(IC.tick),el("span",null,here?L("आऊँगा ✓","Coming ✓"):L("मैं आऊँगा","I'll come"))):(p.length?el("span",{class:"pfaces"},p.slice(0,4).map(m=>avatar(m))):undefined))}
function alertCard(){const on=alertOn(),need=on&&canNote()&&Notification.permission==="default";
 const tg=async()=>{unlockA();if(need){try{await Notification.requestPermission()}catch(e){}}else{try{localStorage.setItem("ehmccAlert",on?"0":"1")}catch(e){}if(!on)chime()}render(true)};
 return pill("bellrow",svgI(IC.bell),L("LIVE भजन की घंटी","LIVE bhajan bell"),L("कोई भजन LIVE करे तो आपके फ़ोन पर घंटी बजेगी","Rings on your phone when someone goes LIVE"),null,
  el("button",{class:"bellt"+(on?" on":""),"aria-label":on?L("घंटी बंद करें","Turn bell off"):L("घंटी चालू करें","Turn bell on"),onclick:tg},svgI(on?IC.bell:IC.bellx),el("span",null,need?L("अनुमति दें","Allow"):on?L("चालू","On"):L("बंद","Off"))))}
function liveToast(id){const b=findB(id);if(!b)return;const m=byId(members,b.memberId);liveAlert(b,m);document.querySelectorAll(".ltoast").forEach(x=>x.remove());
 const t=el("div",{class:"ltoast",role:"alert"},el("span",{class:"dot"},"LIVE"),el("div",{style:"flex:1;min-width:0"},el("b",{class:"uc",style:"display:block"},b.title),el("small",null,(m?m.name+" · ":"")+L("अभी गाया जा रहा है","now being sung"))),
  el("button",{class:"btn sm",style:"background:#fff;color:#b3121f;border-color:#fff",onclick:()=>{t.remove();sing(id,todayIds())}},L("खोलें","Open")),el("button",{class:"btn sm o",style:"color:#fff;border-color:#fff8;background:none","aria-label":"बंद",onclick:()=>t.remove()},"✕"));
 (document.querySelector(".reader")||document.body).append(t);try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}setTimeout(()=>t.remove(),12000)}setInterval(()=>liveTick(false),30e3);
function liveBar(){const lb=live&&findB(live);if(!lb)return null;const lm=byId(members,lb.memberId);
 return el("button",{class:"lbar",onclick:()=>sing(lb.id,todayIds())},el("span",{class:"dot"},"LIVE"),el("span",{style:"flex:1;min-width:0;text-align:start"},el("b",{class:"uc",style:"display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"},lb.title),el("small",null,(lm?lm.name+" · ":"")+L("अभी गाया जा रहा है","now being sung"))),el("span",{style:"font-size:22px"},"⛶"))}
async function setLive(id){try{if(db)await db.doc("live/now").set({bhajanId:id||"",at:Date.now()});else{live=id;render(true)}}catch(e){alertBox("यह बदलने की अनुमति नहीं है।")}}
const todayKey=()=>{const d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
let progDay="",progStart=0;const KEEP=2*864e5;const progAlive=()=>progStart?Date.now()-progStart<KEEP:progDay===todayKey();const todayIds=()=>progAlive()?prog.filter(id=>byId(bhajans,id)):[];
async function setMyToday(m,chosen){const mine=new Set(bhajans.filter(b=>b.memberId===m.id).map(b=>b.id));
 await db.runTransaction(async tx=>{const r=db.doc("program/today");const x=await tx.get(r);const d=x.exists?x.data():{};
  const alive=d.start?Date.now()-d.start<KEEP:d.day===todayKey();let ids=alive?(d.ids||[]).filter(id=>!mine.has(id)):[];
  ids=ids.concat(chosen.filter(id=>mine.has(id)));
  tx.set(r,{ids,day:alive?(d.day||todayKey()):todayKey(),start:alive&&d.start?d.start:Date.now(),at:Date.now()})})}
function tickList(m,after){const ids=todayIds();const mine=bhajans.filter(b=>b.memberId===m.id).sort((a,b)=>(a.cat>b.cat?1:a.cat<b.cat?-1:(a.no||0)-(b.no||0)));
 if(!mine.length)return el("p",{class:"note"},L("आपके फ़ोल्डर में अभी कोई भजन नहीं है। पहले भजन जोड़ें।","Your folder has no bhajans yet. Add bhajans first."));
 const sel=new Set(mine.filter(b=>ids.includes(b.id)).map(b=>b.id));
 const btn=el("button",{class:"btn",style:"width:100%;background:#2e7d32;border-color:#2e7d32;margin-top:10px;color:#fff"});
 const lab=()=>btn.textContent=L("आज के भजन में भेजें ("+sel.size+")","Send to Today's bhajans ("+sel.size+")");lab();
 btn.onclick=async()=>{btn.disabled=true;try{await setMyToday(m,[...sel]);btn.dataset.tick="0";alertBox(L("आपके भजन 'आज के भजन' में चले गए ✓","Your bhajans are now in Today's bhajans ✓"));after&&after();render(true)}catch(e){alertBox(L("सूची बदलने की अनुमति नहीं है।","You are not allowed to change the list."))}btn.disabled=false};
 return el("div",{class:"card",style:"border:2px solid #2e7d32"},el("h3",{style:"margin:0 0 4px;color:#2e7d32"},L("आज कौन से भजन गाएँगे? टिक करें","Which bhajans will you sing today? Tick them")),
  el("p",{class:"sample",style:"margin:0 0 6px"},L("टिक करके नीचे हरा बटन दबाएँ। सूची 2 दिन बाद अपने आप खाली हो जाएगी।","Tick, then press the green button below. The list empties by itself after 2 days.")),
  mine.map(b=>{const c=el("input",{type:"checkbox",style:"width:26px;height:26px;accent-color:#2e7d32;flex:none",...(sel.has(b.id)?{checked:""}:{})});c.onchange=()=>{c.checked?sel.add(b.id):sel.delete(b.id);btn.dataset.tick="1";lab()};
   return el("label",{class:"pick",style:"cursor:pointer"},c,noBox(b),el("span",{class:"uc",style:"flex:1"},b.title))}),btn)}
async function toggleToday(id){if(!db)return;try{const FV=firebase.firestore.FieldValue;if(todayIds().includes(id))await db.doc("program/today").set({ids:FV.arrayRemove(id),at:Date.now()},{merge:true});else if(!progAlive())await db.doc("program/today").set({ids:[id],day:todayKey(),start:Date.now(),at:Date.now()});else await db.doc("program/today").set({ids:FV.arrayUnion(id),at:Date.now()},{merge:true})}catch(e){alertBox(L("सूची बदलने की अनुमति नहीं है।","You are not allowed to change the list."))}}
async function setProg(ids){try{if(db)await db.doc("program/today").set({ids,day:todayKey(),start:ids.length?Date.now():0,at:Date.now()});else{prog=ids;render(true)}}catch(e){alertBox("सूची बदलने की अनुमति नहीं है।")}}
function alertBox(t){const n=el("p",{class:"note",role:"status"},t);$("#app").prepend(n);scrollTo(0,0);setTimeout(()=>n.remove(),6000)}

const hue=s=>{let h=0;for(const ch of s||"")h=(h*31+ch.charCodeAt(0))%360;return h};
function avatar(m){if(m&&/^data:image\/jpeg;base64,/.test(m.photo||""))return el("img",{class:"av",src:m.photo,alt:m.name});const n=(m&&m.name)||"?";return el("span",{class:"av",style:"background:hsl("+hue(n)+" 55% 38%)","aria-hidden":"true"},[...n][0])}
function go(p,o){view={p,...o};try{history.pushState({v:view},"")}catch(e){}render(true);scrollTo(0,0)}
function back(){if(history.state&&history.state.v&&history.length>1)history.back();else go("home")}
addEventListener("popstate",e=>{const r=document.querySelector(".reader");if(r&&r._close){r._close();return}view=(e.state&&e.state.v)||{p:"home"};render(true);scrollTo(0,0)});
async function copy(t,b,ok){try{await navigator.clipboard.writeText(t);if(b){const o=b.lastChild.textContent;b.lastChild.textContent=ok||"कॉपी हो गया";setTimeout(()=>b.lastChild.textContent=o,2500)}}catch(e){alertBox("कॉपी नहीं हो सका।")}}

function noBox(b){const c=cat(b.cat);return el("div",{class:"no",style:"background:"+c.c},c.s,el("span",null,"#"+(b.no||"?")))}
function bhajanRow(b,showSinger=true){const m=byId(members,b.memberId);const main=el("button",{class:"card row item",onclick:()=>sing(b.id)},noBox(b),el("div",{style:"flex:1"},el("b",null,b.title||"भजन"),el("small",null,showSinger&&m?m.name:cat(b.cat).n)),showSinger?avatar(m):null);
 if(b.nitya||!isTeam())return main;const sh=el("button",{class:"bico","aria-label":L("शेयर के लिए कॉपी करें","Copy to share"),onclick:async()=>{try{await navigator.clipboard.writeText(shareText(b));sh.classList.add("ok");setTimeout(()=>sh.classList.remove("ok"),1800);alertBox(L("कॉपी हो गया — WhatsApp में पेस्ट करें","Copied — paste in WhatsApp"))}catch(e){alertBox("कॉपी नहीं हो सका।")}}},svgI(IC.share));
 return el("div",{class:"brow"},main,el("div",{class:"bcol"},sh,...(canManage(m)?[el("button",{class:"bico","aria-label":L("भजन एडिट करें","Edit bhajan"),onclick:()=>go("bhajan",{id:b.id,edit:1})},svgI(IC.pen)),delIco(b)]:[])))}
function delIco(b){let t=0;const d=el("button",{class:"bico del","aria-label":L("भजन हटाएँ","Delete bhajan"),onclick:async()=>{if(!d.classList.contains("sure")){d.classList.add("sure");alertBox(L("“"+(b.title||"भजन")+"” हटाना है? लाल बटन फिर से दबाएँ।","Delete “"+(b.title||"bhajan")+"”? Press the red button again."));clearTimeout(t);t=setTimeout(()=>d.classList.remove("sure"),6000);return}
  clearTimeout(t);d.disabled=true;try{await remove("bhajans",b.id);alertBox(L("भजन हटा दिया। भूल हुई हो तो 30 दिन तक फ़ोल्डर के नीचे ‘हटाए गए भजन’ से वापस ला सकते हैं।","Bhajan deleted. Restore it within 30 days from ‘Deleted bhajans’ at the bottom of the folder."))}catch(e){d.disabled=false;alertBox("हटाने की अनुमति नहीं है।")}}},svgI(IC.trash));return d}

async function shrink(f,max,square){const bm=await createImageBitmap(f);const c=document.createElement("canvas");
 if(square){const s=Math.min(bm.width,bm.height);c.width=c.height=max;c.getContext("2d").drawImage(bm,(bm.width-s)/2,(bm.height-s)/2,s,s,0,0,max,max)}
 else{const k=Math.min(1,max/Math.max(bm.width,bm.height));c.width=bm.width*k;c.height=bm.height*k;c.getContext("2d").drawImage(bm,0,0,c.width,c.height)}return c}
const toBlob=c=>new Promise(r=>c.toBlob(r,"image/jpeg",.85));
// photo adjust / crop screen. aspect: fixed ratio (drag + zoom the photo), or null: free box with corner handles
function cropper(file,o){o={aspect:null,max:2000,round:false,title:L("फ़ोटो ठीक करें","Adjust photo"),...o};
 return new Promise(async res=>{let bm;try{bm=await createImageBitmap(file)}catch(e){alertBox(L("यह फ़ोटो नहीं खुली, दूसरी चुनें।","This photo did not open, choose another."));return res(null)}
  let src=document.createElement("canvas");{const k=Math.min(1,2600/Math.max(bm.width,bm.height));src.width=Math.round(bm.width*k);src.height=Math.round(bm.height*k);src.getContext("2d").drawImage(bm,0,0,src.width,src.height)}
  const cv=el("canvas",{class:"crc"}),ctx=cv.getContext("2d"),dpr=Math.min(2,devicePixelRatio||1);let W=0,H=0,s=1,x=0,y=0,smin=1,F={},R={};
  const zoom=el("input",{type:"range",min:"1",max:"4",step:"0.01",value:"1","aria-label":L("ज़ूम","Zoom")});
  const done=v=>{ov.remove();removeEventListener("resize",size);res(v)};
  const ov=el("div",{class:"crop",role:"dialog"},el("div",{class:"crt"},el("b",null,o.title),el("small",null,o.aspect?L("फ़ोटो को उँगली से खिसकाएँ, दो उँगलियों या नीचे की पट्टी से छोटा-बड़ा करें","Drag the photo; pinch or use the slider to zoom"):L("कोनों के गोले खींचकर सिर्फ़ भजन वाला हिस्सा चुनें","Drag the corner dots to keep only the bhajan part"))),cv,
   el("div",{class:"crb"},o.aspect?el("div",{class:"crz"},"−",zoom,"+"):"",el("div",{class:"row",style:"justify-content:space-between;gap:8px"},
    el("button",{class:"btn o",style:"background:#fff",onclick:()=>done(null)},L("रद्द करें","Cancel")),el("button",{class:"btn o",style:"background:#fff",onclick:rot},L("↻ घुमाएँ","↻ Rotate")),
    el("button",{class:"btn",style:"background:#2e7d32;border-color:#2e7d32;color:#fff",onclick:()=>done(out())},L("✓ ठीक है","✓ Done")))));
  function rot(){const c=document.createElement("canvas");c.width=src.height;c.height=src.width;const t=c.getContext("2d");t.translate(c.width,0);t.rotate(Math.PI/2);t.drawImage(src,0,0);src=c;fit()}
  function size(){W=cv.width=Math.round(cv.clientWidth*dpr);H=cv.height=Math.round(cv.clientHeight*dpr);fit()}
  function fit(){const sw=src.width,sh=src.height;
   if(o.aspect){let fw=W*.86,fh=fw/o.aspect;if(fh>H*.86){fh=H*.86;fw=fh*o.aspect}F={x:(W-fw)/2,y:(H-fh)/2,w:fw,h:fh};smin=Math.max(fw/sw,fh/sh);s=smin;x=F.x+(fw-sw*s)/2;y=F.y+(fh-sh*s)/2;zoom.value="1"}
   else{s=Math.min(W*.92/sw,H*.92/sh);x=(W-sw*s)/2;y=(H-sh*s)/2;const iw=sw*s,ih=sh*s;R={x:x+iw*.03,y:y+ih*.03,w:iw*.94,h:ih*.94}}draw()}
  function clamp(){if(!o.aspect)return;s=Math.max(s,smin);const iw=src.width*s,ih=src.height*s;x=Math.min(F.x,Math.max(F.x+F.w-iw,x));y=Math.min(F.y,Math.max(F.y+F.h-ih,y))}
  function draw(){ctx.clearRect(0,0,W,H);ctx.drawImage(src,x,y,src.width*s,src.height*s);const b=o.aspect?F:R;
   ctx.save();ctx.fillStyle="rgba(0,0,0,.6)";ctx.beginPath();ctx.rect(0,0,W,H);if(o.round)ctx.ellipse(b.x+b.w/2,b.y+b.h/2,b.w/2,b.h/2,0,0,Math.PI*2,true);else{ctx.moveTo(b.x,b.y);ctx.lineTo(b.x,b.y+b.h);ctx.lineTo(b.x+b.w,b.y+b.h);ctx.lineTo(b.x+b.w,b.y);ctx.closePath()}ctx.fill("evenodd");
   ctx.strokeStyle="#fff";ctx.lineWidth=2*dpr;ctx.beginPath();if(o.round)ctx.ellipse(b.x+b.w/2,b.y+b.h/2,b.w/2,b.h/2,0,0,Math.PI*2);else ctx.rect(b.x,b.y,b.w,b.h);ctx.stroke();
   if(!o.aspect){ctx.fillStyle="#fff";for(const [hx,hy] of [[b.x,b.y],[b.x+b.w,b.y],[b.x,b.y+b.h],[b.x+b.w,b.y+b.h]]){ctx.beginPath();ctx.arc(hx,hy,11*dpr,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#c2410c";ctx.lineWidth=3*dpr;ctx.stroke()}}ctx.restore()}
  function out(){let sx,sy,sw,sh,ow,oh;if(o.aspect){sx=(F.x-x)/s;sy=(F.y-y)/s;sw=F.w/s;sh=F.h/s;ow=Math.round(Math.min(o.max,sw));oh=Math.round(ow/o.aspect)}
   else{sx=(R.x-x)/s;sy=(R.y-y)/s;sw=R.w/s;sh=R.h/s;const k=Math.min(1,o.max/Math.max(sw,sh));ow=Math.round(sw*k);oh=Math.round(sh*k)}
   const c=document.createElement("canvas");c.width=Math.max(1,ow);c.height=Math.max(1,oh);const t=c.getContext("2d");t.fillStyle="#fff";t.fillRect(0,0,c.width,c.height);t.imageSmoothingQuality="high";t.drawImage(src,sx,sy,sw,sh,0,0,c.width,c.height);return c}
  const P=new Map();let mode=null,start=null;
  const pt=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*dpr,y:(e.clientY-r.top)*dpr}};
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);const q=pt(e);P.set(e.pointerId,q);
   if(o.aspect){start={x,y,s,P:new Map(P)};return}
   const hs=[[R.x,R.y,"tl"],[R.x+R.w,R.y,"tr"],[R.x,R.y+R.h,"bl"],[R.x+R.w,R.y+R.h,"br"]].find(([hx,hy])=>Math.hypot(hx-q.x,hy-q.y)<34*dpr);
   mode=hs?hs[2]:(q.x>R.x&&q.x<R.x+R.w&&q.y>R.y&&q.y<R.y+R.h?"move":null);start={q,R:{...R}}};
  cv.onpointermove=e=>{if(!P.has(e.pointerId))return;const q=pt(e);P.set(e.pointerId,q);
   if(o.aspect){const ps=[...P.values()],ss=[...start.P.values()];
    if(ps.length>=2&&ss.length>=2){const d0=Math.hypot(ss[0].x-ss[1].x,ss[0].y-ss[1].y)||1,d1=Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y);const m={x:(ps[0].x+ps[1].x)/2,y:(ps[0].y+ps[1].y)/2},m0={x:(ss[0].x+ss[1].x)/2,y:(ss[0].y+ss[1].y)/2};
     const ns=Math.max(smin,Math.min(smin*6,start.s*d1/d0));x=m.x-(m0.x-start.x)*ns/start.s;y=m.y-(m0.y-start.y)*ns/start.s;s=ns}
    else if(ss.length){const a=ss.find(Boolean);x=start.x+q.x-a.x;y=start.y+q.y-a.y}clamp();zoom.value=String(s/smin);draw();return}
   if(!mode)return;const dx=q.x-start.q.x,dy=q.y-start.q.y,a=start.R,ix=x,iy=y,ix2=x+src.width*s,iy2=y+src.height*s,mn=50*dpr;let l=a.x,t=a.y,r=a.x+a.w,b=a.y+a.h;
   if(mode==="move"){const w=a.w,h=a.h;l=Math.min(ix2-w,Math.max(ix,a.x+dx));t=Math.min(iy2-h,Math.max(iy,a.y+dy));r=l+w;b=t+h}
   else{if(mode[1]==="l")l=Math.min(r-mn,Math.max(ix,a.x+dx));else r=Math.max(l+mn,Math.min(ix2,a.x+a.w+dx));if(mode[0]==="t")t=Math.min(b-mn,Math.max(iy,a.y+dy));else b=Math.max(t+mn,Math.min(iy2,a.y+a.h+dy))}
   R={x:l,y:t,w:r-l,h:b-t};draw()};
  cv.onpointerup=cv.onpointercancel=e=>{P.delete(e.pointerId);if(o.aspect)start={x,y,s,P:new Map(P)};mode=null};
  zoom.oninput=()=>{const cx=F.x+F.w/2,cy=F.y+F.h/2,ns=smin*+zoom.value;x=cx-(cx-x)*ns/s;y=cy-(cy-y)*ns/s;s=ns;clamp();draw()};
  cv.onwheel=e=>{if(!o.aspect)return;e.preventDefault();zoom.value=String(Math.max(1,Math.min(4,+zoom.value*(e.deltaY<0?1.08:.92))));zoom.oninput()};
  document.body.append(ov);addEventListener("resize",size);requestAnimationFrame(size)})}


let dbErr="";
function roNote(){if(!loaded)return el("p",{class:"note"},"खुल रहा है…");
 if(!db)return el("div",{class:"card warn"},el("b",null,"ऐप अभी जुड़ रहा है"),el("p",{style:"margin:4px 0 0"},dbErr||"डेटा से जुड़ नहीं पाया। इंटरनेट चालू करके पेज दोबारा खोलें।"));
 return null}
function claimBox(guest){const list=members.filter(m=>!!m.guest===!!guest&&!owns(m));if(!list.length)return null;
 const sel=el("select",{id:"cm"},el("option",{value:""},"अपना नाम चुनें"),...list.map(m=>el("option",{value:m.id},m.name)));
 const p=el("input",{type:"text",inputmode:"numeric",maxlength:"8",placeholder:"आपका PIN",id:"cp",autocomplete:"off"});
 const b=el("button",{class:"btn o",onclick:async()=>{const m=byId(members,sel.value);if(!m)return alertBox("पहले अपना नाम चुनें।");b.disabled=true;
  try{await db.doc("claims/"+uid).set({memberId:m.id,pin:p.value.trim()});await db.doc("members/"+m.id).set({...strip(m),uids:[...(m.uids||[]),uid]});alertBox("आपका फ़ोल्डर इस फ़ोन पर वापस आ गया 🙏");guest?go("guest"):go("folder",{id:m.id})}
  catch(e){b.disabled=false;alertBox(e&&e.code==="permission-denied"?"PIN गलत है।":"अभी नहीं हो पाया — इंटरनेट देखें।")}}},"फ़ोल्डर वापस पाएँ");
 return el("details",{style:"margin-top:10px"},el("summary",{style:"cursor:pointer;color:var(--acc);font-weight:700"},"पहले से प्रोफ़ाइल बनी है? (नया फ़ोन / ऐप दोबारा लगाया) — PIN से वापस पाएँ"),sel,p,b)}
function joinForm(edit,guest){const ro=roNote();if(ro)return ro;
 let photo=edit?edit.photo||"":"";const name=el("input",{type:"text",placeholder:"आपका नाम",maxlength:"40",id:"jname"});if(edit)name.value=edit.name;
 const prev=el("div",{class:"center"},edit?avatar(edit):el("span",{class:"av",style:"background:var(--soft);color:var(--mut)"},svgI(IC.cam)));
 const take=el("input",{type:"file",accept:"image/*",capture:"user",hidden:""}),pick=el("input",{type:"file",accept:"image/*",hidden:""});
 const got=async f=>{if(!f)return;try{const c0=await cropper(f,{aspect:1,round:true,max:960,title:L("फ़ोटो ठीक करें — चेहरा गोले के बीच में रखें","Adjust — keep the face inside the circle")});if(!c0)return;const c=document.createElement("canvas");c.width=c.height=480;const g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(c0,0,0,480,480);photo=c.toDataURL("image/jpeg",.82);adj.hidden=false;prev.replaceChildren(el("img",{class:"av",src:photo,alt:"आपकी फ़ोटो"}))}catch(e){alertBox("यह फ़ोटो नहीं खुली, दूसरी चुनें।")}};
 take.onchange=()=>{const f=take.files[0];take.value="";got(f)};pick.onchange=()=>{const f=pick.files[0];pick.value="";got(f)};
 const adj=el("button",{class:"btn o",...(photo?{}:{hidden:""}),onclick:async()=>{try{got(await (await fetch(photo)).blob())}catch(e){}}},L("फ़ोटो एडजस्ट करें","Adjust photo"));
 const pin=el("input",{type:"text",inputmode:"numeric",maxlength:"8",placeholder:"4 अंकों का PIN, जैसे 2580",id:"jpin",autocomplete:"off"});
 const ok=el("button",{class:"btn",onclick:async()=>{if(!name.value.trim())return alertBox("पहले नाम लिखें।");ok.disabled=true;
  try{if(edit){await save("members",edit.id,{...strip(edit),name:name.value.trim(),photo});edit.guest?go("guest"):go("folder",{id:edit.id});return}
   const p=guest&&!edit?String(100000+Math.floor(Math.random()*900000)):pin.value.trim();if(!/^\d{4,8}$/.test(p)){ok.disabled=false;return alertBox("4 अंकों का PIN लिखें (जैसे 2580)।")}const id=uidNew(),mine0=myMember(guest);await save("members",id,{name:name.value.trim(),photo,uids:[uid],...(mine0?{forOther:true}:{}),...(guest?{guest:true}:{}),at:Date.now()});await db.doc("members/"+id+"/private/pin").set({pin:p});guest?go("guest"):view.p==="fest"?render(true):go("folder",{id})}
  catch(e){ok.disabled=false;alertBox("सेव नहीं हुआ। शायद लिखने की अनुमति नहीं है — आयोजक से कहें।")}}},edit?"सेव करें":guest?"आगे बढ़ें":"मेरी प्रोफ़ाइल बनाएँ");
 return el("div",null,el("div",{class:"card"},el("h2",{class:"center"},edit?"नाम / फ़ोटो बदलें":guest?"🙏 अतिथि — अपना भजन जोड़ें":"भजन टीम में अपनी प्रोफ़ाइल बनाएँ"),!(guest&&!edit)&&prev,
  !(guest&&!edit)&&[el("div",{class:"center"},el("button",{class:"btn o",onclick:()=>take.click()},...ico("cam","फ़ोटो खींचें")),el("button",{class:"btn o",onclick:()=>pick.click()},...ico("gal","गैलरी से चुनें")),adj),take,pick],
  guest&&!edit&&el("p",{class:"note",style:"margin-top:0"},L("बस अपना नाम लिखें और आगे बढ़ें — फिर अपना भजन पेस्ट कर दें। कोई पासवर्ड या प्रोफ़ाइल नहीं चाहिए।","Just write your name and continue — then paste your bhajan. No password or profile needed.")),
  el("label",{for:"jname"},"नाम"),name,!edit&&!guest&&[el("label",{for:"jpin"},"अपना गुप्त PIN (याद रखें — नए फ़ोन पर अपना फ़ोल्डर वापस पाने के काम आएगा)"),pin],ok,!edit&&!guest&&claimBox(guest),!edit&&el("p",{class:"note"},"आपका नाम, फ़ोटो और भजन मंडली के सभी सदस्य देख सकेंगे।")),edit&&delCard(edit))
}

async function pdfImages(f){await loadPdf();if(!window.pdfjsLib)throw{user:"PDF पढ़ने का हिस्सा लोड नहीं हुआ। पन्ने की फ़ोटो लें।"};
 pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
 const doc=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;if(doc.numPages>10)throw{user:"एक बार में 10 पन्नों तक की PDF डालें।"};
 const out=[];for(let i=1;i<=doc.numPages;i++){const pg=await doc.getPage(i);const v=pg.getViewport({scale:1});const vp=pg.getViewport({scale:2400/Math.max(v.width,v.height)});const c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;out.push(await toBlob(c))}return out}

// ---- language tools (no login needed) ----
const IND=[[0x0A80,"gu"],[0x0980,"bn"],[0x0A00,"pa"],[0x0B00,"or"]];
function toDeva(t){let s="";for(const ch of String(t||"")){const c=ch.codePointAt(0);let o=ch;
  for(const [b,k] of IND)if(c>=b&&c<b+128){const off=c-b;
   if(k==="pa"){if(off===0x70){o="ं";break}if(off===0x71){o="";break}if(off===0x72||off===0x73){o="";break}}
   if(k==="bn"&&off===0x30){o="र";break}
   if(k==="bn"&&off===0x70){o="र";break}
   o=String.fromCodePoint(0x0900+off);break}
  s+=o}return s}
const GUFIX={0x090E:"ए",0x0912:"ओ",0x0946:"े",0x094A:"ो",0x0929:"ऩ",0x0931:"ऱ",0x0934:"ऴ",0x0958:"क़",0x0959:"ख़",0x095A:"ग़",0x095B:"ज़",0x095C:"ड़",0x095D:"ढ़",0x095E:"फ़",0x095F:"य़"};
function toGu(t){let s="";for(const ch of String(t||"")){const c=ch.codePointAt(0);if(c<0x0900||c>0x097F||c===0x0964||c===0x0965){s+=ch;continue}
  const src=GUFIX[c]||ch;for(const x of src){const y=x.codePointAt(0);if(y<0x0900||y>0x097F){s+=x;continue}const g=String.fromCodePoint(y+0x180);s+=/\p{sc=Gujr}/u.test(g)?g:x}}return s}
const latinShare=t=>{const L=(t.match(/[A-Za-z]/g)||[]).length,D=(t.match(/[ऀ-ॿ]/g)||[]).length;return L/(L+D||1)};
async function gt(text,sl,tl){const parts=[],chunks=[];let cur="";
 for(const v of text.split(/\n\n+/)){if((cur+"\n\n"+v).length>1400&&cur){chunks.push(cur);cur=v}else cur=cur?cur+"\n\n"+v:v}if(cur)chunks.push(cur);
 for(const c of chunks){const r=await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl="+sl+"&tl="+tl+"&q="+encodeURIComponent(c));if(!r.ok)throw{};
  const j=await r.json();parts.push((j[0]||[]).map(x=>x[0]||"").join(""))}
 return parts.join("\n\n")}
async function toHindi(text){let t=normT(toDeva(text));
 if(latinShare(t)>.5){try{t=normT(await gt(t,"auto","hi"))}catch(e){throw{user:"इंग्लिश अक्षरों वाला भजन अभी हिंदी में नहीं बदल पाया (इंटरनेट देखें)। चाहें तो 'जैसा है वैसा रखें' दबाएँ।"}}}
 return t}
// Devanagari -> Roman letters for singing
const RV={"अ":"a","आ":"aa","इ":"i","ई":"ee","उ":"u","ऊ":"oo","ऋ":"ri","ए":"e","ऐ":"ai","ओ":"o","औ":"au","ऑ":"o"};
const RM={"ा":"aa","ि":"i","ी":"ee","ु":"u","ू":"oo","ृ":"ri","े":"e","ै":"ai","ो":"o","ौ":"au","ॉ":"o"};
const RC={"क":"k","ख":"kh","ग":"g","घ":"gh","ङ":"n","च":"ch","छ":"chh","ज":"j","झ":"jh","ञ":"n","ट":"t","ठ":"th","ड":"d","ढ":"dh","ण":"n","त":"t","थ":"th","द":"d","ध":"dh","न":"n","प":"p","फ":"ph","ब":"b","भ":"bh","म":"m","य":"y","र":"r","ल":"l","ळ":"l","व":"v","श":"sh","ष":"sh","स":"s","ह":"h","क़":"q","ख़":"kh","ग़":"g","ज़":"z","ड़":"d","ढ़":"rh","फ़":"f"};
function romanWord(w){w=w.normalize("NFC").replace(/([कखगजडढफ])़/g,(m,c)=>({"क":"क़","ख":"ख़","ग":"ग़","ज":"ज़","ड":"ड़","ढ":"ढ़","फ":"फ़"})[c]);
 const ch=[...w];const U=[];
 for(let i=0;i<ch.length;i++){const c=ch[i],nx=ch[i+1];
  if(RC[c]){const u={c:RC[c],v:"a",inh:1};if(nx==="्"){u.v="";u.inh=0;i++}else if(nx&&RM[nx]){u.v=RM[nx];u.inh=0;i++}U.push(u);continue}
  if(RV[c]){U.push({c:"",v:RV[c]});continue}
  const L=U[U.length-1];
  if(c==="ं"||c==="ँ"){const n2=ch[i+1];if(L)L.n=(n2&&/[पफबभम]/.test(n2))||(!n2&&L.inh&&c==="ं")?"m":"n";else U.push({c:"n",v:""});continue}
  if(c==="ः"){if(L)L.n=(L.n||"")+"h";else U.push({c:"h",v:""});continue}
  if(c==="ॐ"){U.push({c:"Om",v:""});continue}
  if(/[०-९]/.test(c)){U.push({c:String(c.charCodeAt(0)-0x966),v:""});continue}
  U.push({c,v:""})}
 // बोलने जैसा: शब्द के अंत का 'अ' और बीच का (स्वर-व्यंजन-[अ]-व्यंजन-स्वर) 'अ' नहीं बोलते
 const last=U.length-1;if(U.length>1&&U[last].inh&&!U[last].n&&U[last-1].v)U[last].v="";
 for(let j=last-1;j>=1;j--){const u=U[j],pv=U[j-1],nx=U[j+1];if(u.inh&&!u.n&&pv.v&&!pv.n&&nx.c&&nx.v&&!(j+1===last&&nx.inh&&nx.n))u.v=""}
 let s=U.map(u=>u.c+u.v+(u.n||"")).join("");
 return s.replace(/ee(?=[aeiou])/g,"i").replace(/oo(?=[aeiou])/g,"u")}
const toRoman=t=>t.split("\n").map(l=>l.replace(/[ऀ-ॿ]+/g,w=>/^[।॥]+$/.test(w)?w:romanWord(w)).replace(/^(.)/,m=>m.toUpperCase())).join("\n");
let tessW=null;
const loadPdf=()=>window.pdfjsLib?Promise.resolve():loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js").catch(()=>{});
function loadScript(u){return new Promise((ok,no)=>{const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=no;document.head.append(s)})}
let tessCur="";
async function tessLang(l,say){if(tessCur===l)return;say(L("अक्षर पहचानना सीख रहे हैं…","Learning the letters…"));
 if(!tessW)tessW=await Tesseract.createWorker(l.split("+"));else await tessW.reinitialize(l.split("+"));tessCur=l}
// make a phone photo clean: grey, even light, strong contrast, big enough letters
async function prepImg(b){const bm=await createImageBitmap(b);const m=Math.max(bm.width,bm.height),k=m<1000?Math.min(3,1000/m):m>2600?2600/m:1;
 const W=Math.round(bm.width*k),H=Math.round(bm.height*k),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(bm,0,0,W,H);
 let s=c;for(let k2=0;k2<5;k2++){const t2=document.createElement("canvas");t2.width=Math.max(1,s.width>>1);t2.height=Math.max(1,s.height>>1);const tx=t2.getContext("2d");tx.imageSmoothingQuality="high";tx.drawImage(s,0,0,t2.width,t2.height);s=t2}
 const bg=document.createElement("canvas");bg.width=W;bg.height=H;const bx=bg.getContext("2d");bx.drawImage(s,0,0,W,H);
 const id=x.getImageData(0,0,W,H),d=id.data,bd=bx.getImageData(0,0,W,H).data,n=W*H,bl=new Float32Array(n);
 for(let p=0,q=0;q<n;p+=4,q++)bl[q]=.3*bd[p]+.59*bd[p+1]+.11*bd[p+2];
 const med=Float32Array.from(bl).sort()[n>>1];
 for(let p=0,q=0;q<n;p+=4,q++){const v=.3*d[p]+.59*d[p+1]+.11*d[p+2];d[p]=d[p+1]=d[p+2]=bl[q]<med*.5?255:Math.min(255,v/Math.max(bl[q],1)*235);d[p+3]=255}
 x.putImageData(id,0,0);return c}
async function ocr(images,say){if(!window.Tesseract){say("फ़ोटो पढ़ने का हिस्सा लोड हो रहा है (पहली बार थोड़ा समय लगेगा)…");try{await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js")}catch(e){throw{user:"फ़ोटो पढ़ने का हिस्सा लोड नहीं हुआ। इंटरनेट देखें, या बोल पेस्ट करें।"}}}
 let all=[],lg="";for(let i=0;i<images.length;i++){const pg=images.length>1?L("पन्ना ","Page ")+(i+1)+"/"+images.length+" — ":"";say(pg+L("पढ़ रहे हैं…","reading…"));
  const bm=await createImageBitmap(images[i]),W=bm.width,H=bm.height,k1=Math.min(1.5,1400/Math.max(W,H));
  // 1st pass: which script, and how big the letters are
  await tessLang(lg||"hin+guj+eng",say);const r1=(await tessW.recognize(ocrCanvas(bm,k1))).data;
  if(!lg){const t1=r1.text||"",G=(t1.match(/[઀-૿]/g)||[]).length,D=(t1.match(/[ऀ-ॿ]/g)||[]).length,E=(t1.match(/[A-Za-z]/g)||[]).length;
   if(G+D<E*.7){all.push(cleanOcr(r1,"eng"));continue}lg=G>=D?"guj":"hin";await tessLang(lg,say)}
  const hs=(r1.lines||[]).filter(l=>l.confidence>30&&l.bbox).map(l=>(l.bbox.y1-l.bbox.y0)/k1).sort((a,b)=>a-b),lh=hs.length?hs[hs.length>>1]:Math.max(W,H)/30;
  // read 3 times (2 letter sizes + cleaned photo); for every line keep the most complete, surest reading
  const got=[],runs=[[46,0],[32,0],[46,1]];
  for(let j=0;j<runs.length;j++){say(pg+L("ध्यान से पढ़ रहे हैं… ","Reading carefully… ")+(j+1)+"/"+runs.length);const [t,pre]=runs[j],k=Math.max(.15,Math.min(2.5,t/lh,3600/Math.max(W,H)));
   let c=ocrCanvas(bm,k),kk=k;if(pre){const w0=c.width;c=await prepImg(await toBlob(c));kk=k*c.width/w0}const r=(await tessW.recognize(c)).data;
   for(const l of r.lines||[])if(l.bbox&&String(l.text||"").trim()){const g=ocrBox(l);got.push({l,x0:g.x0/kk,x1:g.x1/kk,y0:g.y0/kk,y1:g.y1/kk,n:((l.text||"").match(/[ऀ-ॿ઀-૿]/g)||[]).length})}}
  all.push(cleanOcr({lines:mergeOcr(got)},lg))}
 return all.join("\n\n")}
// where a line really is: from its words (the line box can be huge on a bent page)
const ocrBox=l=>{const ws=(l.words||[]).filter(w=>w.bbox&&/[ऀ-ॿ઀-૿]{2}/.test(w.text||""));if(!ws.length)return l.bbox;const md=a=>a.sort((x,y)=>x-y)[a.length>>1];
 const cy=md(ws.map(w=>(w.bbox.y0+w.bbox.y1)/2)),h=md(ws.map(w=>w.bbox.y1-w.bbox.y0));return {x0:Math.min(...ws.map(w=>w.bbox.x0)),x1:Math.max(...ws.map(w=>w.bbox.x1)),y0:cy-h/2,y1:cy+h/2}};
const ocrCanvas=(bm,k)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(bm.width*k));c.height=Math.max(1,Math.round(bm.height*k));const x=c.getContext("2d");x.imageSmoothingQuality="high";x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0,c.width,c.height);return c};
function mergeOcr(got){const ov=(a0,a1,b0,b1)=>Math.max(0,Math.min(a1,b1)-Math.max(a0,b0))/Math.max(1,Math.min(a1-a0,b1-b0));const cl=[];
 for(const g of got.sort((a,b)=>(a.y0+a.y1)-(b.y0+b.y1))){if(!g.n)continue;const c=cl.find(c=>ov(c.y0,c.y1,g.y0,g.y1)>.5&&ov(c.x0,c.x1,g.x0,g.x1)>.3);if(c)c.m.push(g);else cl.push({y0:g.y0,y1:g.y1,x0:g.x0,x1:g.x1,m:[g]})}
 return cl.sort((a,b)=>(a.y0+a.y1)/2-(b.y0+b.y1)/2||a.x0-b.x0).map(c=>{const mx=Math.max(...c.m.map(g=>g.n));return c.m.filter(g=>g.n>=mx*.75).sort((a,b)=>b.l.confidence-a.l.confidence)[0].l})}
// drop page-edge noise; never drop a real line just because the reader was unsure
function cleanOcr(r,lg){const lines=(r.lines&&r.lines.length)?r.lines:(r.text||"").split("\n").map(t=>({text:t,confidence:100,words:[]}));const out=[];
 for(const ln of lines){let t=String(ln.text||"").replace(/\n/g," ").trim();if(!t){out.push("");continue}
  const ws=(ln.words||[]).filter(w=>w.text&&w.text.trim()),conf=ws.length?ws.reduce((a,w)=>a+w.confidence,0)/ws.length:ln.confidence;
  if(lg==="eng"){if(conf<40||!/[A-Za-z]{2}/.test(t))continue;out.push(t);continue}
  if(ws.length>1){const ed=w=>{const s=w.text.trim(),d=(s.match(/[ऀ-ॿ઀-૿]/g)||[]).length;return !d||(d<=1&&w.confidence<60)};while(ws.length&&ed(ws[0]))ws.shift();while(ws.length&&ed(ws[ws.length-1])&&!/[।॥|]/.test(ws[ws.length-1].text))ws.pop();if(ws.length)t=ws.map(w=>w.text.trim()).join(" ")}
  t=t.split(/\s+/).filter(w=>!/[A-Za-z]/.test(w)||/[ऀ-૿]/.test(w)).join(" ").replace(/[A-Za-z]/g,"");
  t=t.replace(/[^ऀ-૿0-9\s,!?'"()\-–—:;।॥|]/g," ").replace(/\|{2}|।।|॥\s*[|।!]+/g,"॥").replace(/[|]/g,"।").replace(/(^|\s)[!:;,'"()\-–—]+(?=\s|$)/g," ").replace(/[!:;,'"()]+$/,"").replace(/^[!:;,'"()।॥\s]+/,"").replace(/\s{2,}/g," ").trim();
  t=t.replace(/^(?:[0-9०-९૦-૯]+\s+)+/,"").trim();t=t.replace(/।\s+(?=[।॥])/g,"").replace(/([^\s\-–—])[-–—]+(?=\s|$)/g,"$1").replace(/ं?\u0951/g,"ं").replace(/ં?\u0951/g,"ં").replace(/[\u0952\u0953\u0954]/g,"");
  const dv=(t.match(/[अ-ह઀-૿ऀ-ॿ]/g)||[]).length,nonsp=t.replace(/\s/g,"").length;
  if(!/[क-हઅ-હअ-औ][ऀ-ॿ઀-૿]/.test(t)||dv<nonsp*.5)continue;
  out.push(t)}
 return out.join("\n").replace(/\n{3,}/g,"\n\n").trim()}
async function pdfText(f){await loadPdf();if(!window.pdfjsLib)return "";pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
 const doc=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;let out=[];
 for(let i=1;i<=Math.min(doc.numPages,10);i++){const tc=await(await doc.getPage(i)).getTextContent();let s="",y=null;
  for(const it of tc.items){const yy=it.transform?it.transform[5]:null;if(y!==null&&yy!==null&&Math.abs(yy-y)>4)s+="\n";s+=it.str;if(it.hasEOL)s+="\n";y=yy}out.push(s)}
 return out.join("\n\n")}
const splitBhajans=t=>{t=normT(t);return t?[{title:cleanTitle("",t),text:t}]:[]};

const CATKW={"krishna": ["जगदीश","हरि","मुकुंद","मुकुन्द","कृष्ण", "किशन", "कान्हा", "कन्हैया", "कान्ह", "श्याम", "स्याम", "गोविंद", "गोविन्द", "मोहन", "मुरारी", "मुरारि", "मुरली", "बंसी", "बांसुरी", "बाँसुरी", "वांसळी", "वाँसळी", "राधा", "राधे", "राधिका", "गिरधर", "गिरधारी", "गिरिधर", "नंदलाल", "नन्दलाल", "यशोदा", "जसोदा", "वृंदावन", "वृन्दावन", "बिहारी", "माधव", "केशव", "गोकुल", "गोकुळ", "मथुरा", "द्वारका", "द्वारिका", "ब्रज", "गोपी", "कानुडो", "कानुडा", "सांवरा", "साँवरा", "सांवरे", "साँवरे", "सांवरिया", "साँवरिया", "सांवलिया", "नारायण", "विष्णु", "गिरिराज", "गोवर्धन", "जगन्नाथ", "विट्ठल", "श्रीनाथ", "रणछोड़", "ठाकोर", "ठाकुर", "नंदकिशोर", "बालकृष्ण", "मनमोहन", "कुंजबिहारी", "ग्वाल", "माखन", "माखण", "नंद", "गोपाल", "नंद किशोर", "लड्डू गोपाल"], "ram": ["राम", "रघु", "रघुवर", "रघुनंदन", "रघुनन्दन", "रघुपति", "राघव", "सीता", "सिया", "सियाराम", "जानकी", "अवध", "अयोध्या", "दशरथ", "कौशल्या", "लक्ष्मण", "लखन", "भरत", "रामचंद्र", "रामचन्द्र", "रामजी"], "hanuman": ["हनुमान", "हनुमंत", "हनुमत", "बजरंग", "बजरंगी", "बजरंगबली", "पवनसुत", "पवन", "अंजनी", "अंजनि", "केसरी", "मारुति", "मारुती", "महावीर", "कपि", "संकटमोचन", "बालाजी", "सालासर", "मेहंदीपुर", "रामदूत", "संकट मोचन", "संकटमोचन"], "shiv": ["शिव", "शिवा", "शंकर", "शंभु", "शम्भु", "शंभो", "भोले", "भोला", "भोलेनाथ", "महादेव", "नीलकंठ", "कैलाश", "कैलास", "त्रिपुरारी", "उमापति", "नटराज", "डमरू", "गंगाधर", "सोमनाथ", "जटा", "त्रिशूल", "नंदी", "भस्म", "विश्वनाथ", "महाकाल", "रुद्र", "गिरिजापति", "शिवाय", "हर हर", "बम बम", "बम भोले"], "mata": ["माँ", "मां", "माता", "मैया", "मइया", "अम्बे", "अंबे", "अम्बा", "अंबा", "जगदंबा", "जगदम्बा", "दुर्गा", "काली", "भवानी", "शेरावाली", "वैष्णो", "ज्योतावाली", "पहाड़ावाली", "लक्ष्मी", "संतोषी", "चामुंडा", "गरबा", "जोगमाया", "खोडियार", "बहुचर", "मेलडी", "नवरात्रि", "नवरात्र", "चुनरी", "चुनरिया", "जगजननी", "महिषासुर", "कुलदेवी", "विंध्यवासिनी", "शेरोंवाली", "मातारानी", "माडी"], "ganesh": ["गणेश", "गणपति", "गजानन", "विनायक", "लंबोदर", "लम्बोदर", "एकदंत", "गणराज", "मोदक", "विघ्न", "विघ्नहर्ता", "सिद्धिविनायक", "गौरीसुत", "गणनायक", "मूषक", "गजवदन"], "saraswati": ["सरस्वती", "शारदा", "शारदे", "वीणा", "वीणावादिनी", "हंसवाहिनी", "विद्यादायिनी"]},CATEN={"krishna": ["krishna", "krishn", "kanha", "kanhaiya", "shyam", "govind", "gopal", "mohan", "murari", "radha", "radhe", "giridhar", "vrindavan", "bihari", "madhav", "keshav", "gokul", "mathura", "dwarka", "sanwariya"], "ram": ["ram", "sita", "siya", "raghu", "raghuvar", "ayodhya", "lakshman", "janaki"], "hanuman": ["hanuman", "bajrang", "bajrangi", "pavan", "anjani", "maruti", "balaji"], "shiv": ["shiv", "shiva", "shankar", "shambhu", "bhole", "mahadev", "neelkanth", "kailash", "namah", "shivaya", "mahakal"], "mata": ["mata", "maa", "maiya", "ambe", "durga", "kali", "bhavani", "sherawali", "vaishno", "jagdamba", "garba"], "ganesh": ["ganesh", "ganpati", "ganapati", "gajanan", "vinayak", "lambodar", "ekdant"], "saraswati": ["saraswati", "sharda", "veena"]},CATW={"krishna": 1, "ram": 1, "hanuman": 1.6, "shiv": 1.2, "mata": 1, "ganesh": 1.4, "saraswati": 1.4};
// guess the folder from the words of the bhajan (title counts 3x)
const SKW=/स्तोत्र|stotra|stotram|अष्टकम्|कवचम्|सहस्रनाम|सूक्तम्|स्तवः/i;
function isStotra(t,x){if(SKW.test(t||"")||/स्तोत्रम्|इति श्री/.test(x||""))return true;
 const w=((t||"")+" "+(x||"")).split(/[^\u0900-\u0963\u0966-\u097F]+/).filter(z=>z.length>1);if(w.length<16)return false;
 return w.filter(z=>/[्ः]$/.test(z)).length/w.length>=0.15}
/* स्तोत्र मात्रा-सुधार: अक्षर (व्यंजन) वही रहते हैं, सिर्फ़ मात्रा / हलन्त / अनुस्वार शुद्ध पाठ से मिलाए जाते हैं */
const stBase=c=>/[ऄ-हॐक़-ॡॲ-ॿ]/.test(c),stMark=c=>/[ऀ-ःऺ-ॏ॑-ॗॢॣ‌‍]/.test(c);
const STG={"आ":"अ","ई":"इ","ऊ":"उ","ऐ":"ए","औ":"ओ","ॠ":"ऋ"},stNas=t=>/[ंँ]/.test(t.m)||!!t.n;
function stU(x){const T=[];for(const c of x){const l=T[T.length-1];if(stBase(c))T.push({b:c,m:"",n:""});else if((stMark(c)||c===":")&&l&&l.b&&!l.n)l.m+=c;else if(l&&!l.b)l.s+=c;else T.push({s:c})}
 const R=[];for(const t of T){const p=R[R.length-1];if(t.b&&/[ङञणनम]/.test(t.b)&&t.m==="्"&&p&&p.b)p.n+=t.b+t.m;else R.push(t)}
 for(const t of R)if(t.b)t.k=String.fromCharCode((STG[t.b]||t.b).charCodeAt(0)+(stNas(t)?0xD700:0));return R}
let STP=null;
const loadSt=()=>STP||(STP=new Promise((ok,no)=>{if(window.STOTRA)return ok();const s=document.createElement("script");s.src="stotra.js?v="+APPV;s.onload=ok;s.onerror=no;document.head.append(s)}).then(()=>loadNit().catch(()=>{})).then(()=>window.STOTRA.concat((window.NITYA||[]).map(b=>[b.title,b.text])).map(([t,x])=>{const u=stU(x).filter(k=>k.b);return {t,x,u,s:u.map(k=>k.k).join("")}})).catch(e=>{STP=null;throw e}));
const stRe=(u,r)=>stNas(u)&&stNas(r)&&!/ँ/.test(r.m)?r.b+r.m.replace(/[ंँ]/g,"")+u.m.replace(/[^ंँ]/g,"")+u.n:r.b+r.m+r.n;
const stLoose=s=>stU(s).filter(k=>k.b&&k.b!=="ॐ").map(k=>String.fromCharCode((STG[k.b]||k.b).charCodeAt(0))).join("");
function stLev(a,b,max){if(Math.abs(a.length-b.length)>max)return max+1;let p=Array.from({length:b.length+1},(_,j)=>j);for(let i=1;i<=a.length;i++){const c=[i];let lo=i;for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(c[j]<lo)lo=c[j]}if(lo>max)return max+1;p=c}return p[b.length]}
const stLcs=(a,b)=>{let p=new Array(b.length+1).fill(0);for(let i=1;i<=a.length;i++){const c=[0];for(let j=1;j<=b.length;j++)c[j]=a[i-1]===b[j-1]?p[j-1]+1:Math.max(p[j],c[j-1]);p=c}return p[b.length]};
const stTol=n=>Math.max(1,Math.floor(n/4));
async function stFix(text){const S=await loadSt();let n=0,src="";
 S.forEach(s=>{if(!s.G){s.G=s.x.split("\n").flatMap(l=>l.split(/(?<=।)\s*/)).map(l=>({l:l.trim(),k:stLoose(l)})).filter(x=>x.k.length>=3)}});
 const lines=String(text).split("\n").map(l=>{const t=stU(l),us=t.filter(k=>k.b);return {l,t,us,k:us.map(k=>k.k).join(""),q:stLoose(l)}});
 const big=lines.filter(L=>L.q.length>=6);if(!big.length)return {text,n:0,src:""};
 /* पंक्ति को शुद्ध पाठ के 1 या 2 टुकड़ों (आधी/पूरी पंक्ति) से मिलाएँ; ¼ तक अंतर चलेगा */
 const near=(L,s,tol,from)=>{from=from||0;const T=tol||stTol(L.q.length);let b=null;const scan=(i0,i1,t)=>{for(let i=i0;i<i1;i++){let k="",l="";for(let w=0;w<2&&i+w<s.G.length;w++){k+=s.G[i+w].k;l+=(w?" ":"")+s.G[i+w].l;if(k.length>L.q.length+t)break;const d=stLev(L.q,k,t);if(d<=t&&(!b||d<b.d))b={d,l,g:i,e:i+w}}}};scan(from,s.G.length,T);if(!b&&from)scan(0,from,Math.floor(T/2));return b};
 const quick=(L,s)=>s.G.some(r=>r.k.slice(0,3)===L.q.slice(0,3));
 let best=null,bc=0;S.forEach(s=>{if(!big.some(L=>s.s.includes(L.k)||quick(L,s)))return;let c=0;for(const L of big)if(s.s.includes(L.k)||near(L,s))c++;if(c>bc){bc=c;best=s}});
 if(!best||bc<Math.min(3,big.length)||bc<big.length*0.4)return {text,n:0,src:""};
 const tk=stLoose(best.t.replace(/\s*\(.*?\)|\s*[१-९]$/g,"")),tl=Math.ceil(tk.length*0.4);
 let pe=-1;const R=lines.map((L,li)=>{const r=(()=>{if(li<2&&L.q.length>=3&&L.q.length<=tk.length+3&&stLev(L.q,tk,tl)<=tl)return {nl:best.t.replace(/\s*\(.*?\)|\s*[१-९]$/g,"").trim()};
  if(L.us.length>=6&&best.s.includes(L.k)){const i=best.s.indexOf(L.k);const map=new Map(L.us.map((u,j)=>[u,stRe(u,best.u[i+j])]));const m=L.q.length>=4?near(L,best,Math.max(2,stTol(L.q.length)),pe+1):null;if(m&&m.d>0&&m.d<=stTol(L.q.length))return {nl:m.l,g:m.g,e:m.e};return {nl:L.t.map(k=>k.b?map.get(k):k.s).join(""),g:m&&m.g,e:m&&m.e}}
  if(L.q.length>=6){const m=near(L,best,0,pe+1);if(m)return {nl:m.l,g:m.g,e:m.e}}return {nl:L.l}})();if(r.e!=null)pe=r.e;return r});
 /* बीच की बिगड़ी पंक्ति: ऊपर-नीचे की पंक्तियाँ मिल गईं तो बीच वाला टुकड़ा, आधे तक अंतर पर भी */
 for(let pass=0,ch=1;ch&&pass<4;pass++){ch=0;for(let i0=0;i0<R.length;i0++){const i=pass%2?R.length-1-i0:i0;const L=lines[i];if(R[i].g!=null||L.q.length<4)continue;let a=i-1;while(a>=0&&lines[a].q.length<4)a--;let b=i+1;while(b<R.length&&lines[b].q.length<4)b++;
  const pa=a>=0?R[a]:null,pb=b<R.length?R[b]:null;let g=pa&&pa.e!=null?pa.e+1:pb&&pb.g!=null?pb.g-1:null;if(g==null||g<0||!(pa&&pa.e!=null)&&!(pb&&pb.g!=null))continue;
  if(pa&&pa.e!=null&&pb&&pb.g!=null&&pb.g-pa.e<2)continue;
  let c=null;for(const w of [0,1]){if(g+w>=best.G.length)break;const k=best.G.slice(g,g+w+1).map(x=>x.k).join(""),t=Math.ceil(Math.max(k.length,L.q.length)*.5),d=stLev(L.q,k,t);if((d<=t||stLcs(L.q,k)>=Math.max(k.length,L.q.length)*.55)&&(!c||d<c.d))c={d,l:best.G.slice(g,g+w+1).map(x=>x.l).join(" "),g,e:g+w}}
  if(c){R[i]={nl:c.l,g:c.g,e:c.e};ch=1}}}
 const out=R.map((r,i)=>{if(r.nl!==lines[i].l){n++;src=best.t}return r.nl});
 return {text:out.join("\n"),n,src,title:best.t}}
// ---- photo → find the same bhajan (app's own bhajans, built-in stotras, Wikisource online) ----
const bImgs=b=>Array.isArray(b&&b.imgs)?b.imgs.filter(x=>typeof x==="string"&&/^data:image\/jpeg;base64,/.test(x)):[];
const photoLyr=b=>el("div",{class:"bphoto"},bImgs(b).map(x=>el("img",{src:x,alt:b.title||"",loading:"lazy"})));
async function photoData(blobs){for(const [mx,q] of [[1300,.62],[1100,.55],[900,.5],[750,.45]]){const out=[];for(const f of blobs){const bm=await createImageBitmap(f),k=Math.min(1,mx/Math.max(bm.width,bm.height)),c=document.createElement("canvas");c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.imageSmoothingQuality="high";x.drawImage(bm,0,0,c.width,c.height);out.push(c.toDataURL("image/jpeg",q))}
  if(out.reduce((a,x)=>a+x.length,0)<=Math.min(700000,330000*blobs.length))return out}throw{user:L("फ़ोटो बहुत बड़ी है — कम पन्नों की फ़ोटो लें।","The photo is too large — take fewer pages.")}}
const fbKeys=t=>String(t||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>stLoose(l)).filter(k=>k.length>=8);
function fbScore(q,cand){const ks=fbKeys(cand),n=ks.length,ks2=ks.concat(ks.slice(1).map((k,i)=>ks[i]+k));let h=0;const used=new Set();
 for(const k of q){let bi=-1,bv=0;for(let i=0;i<ks2.length;i++){const r=ks2[i];if(Math.abs(r.length-k.length)>k.length*1.2&&!r.includes(k))continue;const v=r.includes(k)?1:stLcs(k,r)/Math.max(k.length,r.length);if(v>bv){bv=v;bi=i}}
  if(bv>=.55&&!used.has(bi%n)){h++;used.add(bi%n)}}return h}
const fbOk=(h,q)=>h>=Math.max(2,Math.ceil(q.length*.4));
const fbQ=hin=>fbKeys(hin).slice(0,10);
async function findBhajan(hin,raw,say){const q=fbQ(hin);if(q.length<2)return null;say&&say(L("यह भजन ऐप में खोज रहे हैं…","Looking for this bhajan in the app…"));
 let best=null;const tryC=(title,text,src,bonus)=>{if(!text||!title)return;const h0=fbScore(q,text),h=h0+(bonus||0);if(fbOk(h0,q)&&(!best||h>best.h))best={h,title,text:wsPart(text,q),src}};
 for(const b of bhajans)if(!bImgs(b).length){const m=byId(members,b.memberId);tryC(b.title,b.text,L("ऐप में पहले से — ","Already in the app — ")+(m?m.name:cat(b.cat).n))}
 try{for(const x of await loadSt())tryC(x.t,x.x,L("ऐप की स्तोत्र किताब (शुद्ध पाठ)","The app's stotra book (authentic text)"),.5)}catch(e){}
 if(best&&best.h>=q.length*.6)return best;if(!navigator.onLine)return best;
 say&&say(L("इंटरनेट (विकिस्रोत) पर यह भजन खोज रहे हैं…","Searching for this bhajan online (Wikisource)…"));
 try{const w=await wsFind(hin,raw,q);if(w&&(!best||w.h>best.h))best=w}catch(e){}
 return best}
const wsGet=async(u,ms)=>{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),ms||9000);try{const r=await fetch(u,{signal:ac.signal});if(!r.ok)throw 0;return await r.json()}finally{clearTimeout(t)}};
function wsText(html){const d=new DOMParser().parseFromString("<div>"+html+"</div>","text/html");
 d.querySelectorAll("style,script,table,.ws-noexport,.noprint,#headertemplate,.mw-editsection,sup,.reference,.references,.navbox,.mw-heading,h1,h2,h3,.pagenum,.ws-pagenum,link").forEach(x=>x.remove());
 d.querySelectorAll("br").forEach(x=>x.replaceWith("\n"));const ps=[...d.querySelectorAll(".poem p,.poem,p,dd,li")].filter(x=>!x.querySelector("p,.poem,dd,li"));
 const t=(ps.length?ps.map(x=>x.textContent):[d.body.textContent]).join("\n\n");return t.replace(/\u00a0/g," ").replace(/[ \t]+/g," ").replace(/\n[ \t]+/g,"\n").replace(/\n{3,}/g,"\n\n").trim()}
function wsPart(text,q){const bl=text.split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean),n=text.split("\n").filter(l=>l.trim()).length;if(n<=60)return text;
 const hit=bl.map(b=>fbScore(q,b)>0);const a=hit.indexOf(true),z=hit.lastIndexOf(true);return a<0?text:bl.slice(a,z+1).join("\n\n")}
async function wsFind(hin,raw,q){const G=(String(raw).match(/[઀-૿]/g)||[]).length,D=(String(raw).match(/[ऀ-ॿ]/g)||[]).length;
 const src=G>D?String(raw):hin,ls=src.split("\n").map(l=>l.replace(/[^\p{L}\p{M}\s]/gu," ").replace(/\s+/g," ").trim()).filter(l=>l.split(" ").length>=3);
 const pickL=ls.slice(ls.length>3?1:0,7).sort((a,b)=>b.length-a.length).slice(0,2);if(!pickL.length)return null;
 const words=pickL.join(" ").split(" ").filter(w=>w.length>=2).slice(0,9).join(" ");
 const sites=G>D?["gu","hi"]:["hi","sa"];let best=null;
 for(const lg of sites){const api="https://"+lg+".wikisource.org/w/api.php?origin=*&format=json&formatversion=2&";
  const r=await wsGet(api+"action=query&list=search&srlimit=4&srnamespace=0&srsearch="+encodeURIComponent(words));const res=(r&&r.query&&r.query.search)||[];
  for(const it of res){try{const p=await wsGet(api+"action=parse&prop=text&disablelimitreport=1&page="+encodeURIComponent(it.title));const html=p&&p.parse&&p.parse.text;if(typeof html!=="string")continue;
    let tx=wsText(html);if(lg==="gu")tx=await toHindi(tx);tx=normT(tx);const part=wsPart(tx,q),h=fbScore(q,part);
    if(fbOk(h,q)&&(!best||h>best.h))best={h,title:cleanTitle(normT(await toHindi(String(it.title).split("/").pop().replace(/\s*\(.*?\)\s*$/,""))),part),text:part,src:L("विकिस्रोत (Wikisource) — ","Wikisource — ")+it.title}}catch(e){}}
  if(best)break}
 return best}
// ---- word check: highlight doubtful words; show the original next to the photo's reading ----
const wKey=w=>String(w||"").normalize("NFC").replace(/[^\p{L}\p{M}]/gu,"").replace(/़/g,"").replace(/ँ/g,"ं");
let VOC={},HWP=null;const loadHW=()=>HWP||(HWP=new Promise((ok,no)=>{if(window.HIWORDS)return ok();const x=document.createElement("script");x.src="hindi-words.js?v="+APPV;x.onload=ok;x.onerror=()=>{HWP=null;no()};document.head.append(x)}));
async function vocab(guj){const key=guj?"g":"h";if(VOC[key])return VOC[key];const m=new Map(),add=(t,n)=>{for(const w of String(t||"").split(/\s+/)){const k=wKey(w);if(k.length<2)continue;const e=m.get(k);if(e)e.n+=n;else m.set(k,{w:w.replace(/[^\p{L}\p{M}]/gu,""),n})}};
 if(!guj){try{await loadHW();window.HIWORDS.split(" ").forEach((w,i)=>add(w,Math.max(1,20000-i)))}catch(e){}}
 bhajans.forEach(b=>{if(!bImgs(b).length)add(b.text,3)});try{(await loadSt()).forEach(x=>add(x.x,1))}catch(e){}
 return VOC[key]={m}}
// letters the photo reader often mixes up (न/त, ब/व, म/भ …)
const WCF=[["न","त"],["ब","व"],["म","भ"],["घ","ध"],["प","ष"],["प","य"],["य","थ"],["द","ढ"],["ड","ढ"],["ल","ज"],["र","ट"],["क","फ"],["ग","रा"],["ख","रव"],["ठ","ढ"],["स","रा"],["श","रा"]];
function wSugg(V,k){const out=new Set();for(const [a,b] of WCF)for(const [x,y] of [[a,b],[b,a]]){let i=k.indexOf(x);while(i>=0){const c=k.slice(0,i)+y+k.slice(i+x.length);if(V.m.has(c))out.add(c);i=k.indexOf(x,i+1)}}
 return [...out].sort((a,b)=>V.m.get(b).n-V.m.get(a).n).slice(0,3).map(c=>V.m.get(c).w)}
async function wordCheck(ta,photoTxt,guj,ti){const box=el("div",{class:"wchk"}),done=new Set();
 const draw=async()=>{const toks=ta.value.split(/(\s+)/),V=await vocab(guj);let n=0;const parts=[];
  // compare with the photo's reading (when the text came from the app / online)
  let alt=null;if(photoTxt){const O=toks.map((t,i)=>i%2?null:wKey(t)),P=String(photoTxt).split(/\s+/).filter(w=>wKey(w).length),PK=P.map(wKey),oi=O.map((k,i)=>k?i:-1).filter(i=>i>=0);
   const a=oi.length,b=PK.length;if(a*b<=400000){const dp=Array.from({length:a+1},()=>new Uint16Array(b+1));for(let i=a-1;i>=0;i--)for(let j=b-1;j>=0;j--)dp[i][j]=O[oi[i]]===PK[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
    alt={};let i=0,j=0,gi=[],gj=[];const flush=()=>{if(gi.length&&gj.length&&gi.length<=4&&gj.length<=4){const ph=gj.map(x=>P[x]).join(" ");if(wKey(ph)!==gi.map(x=>O[oi[x]]).join("")){const g=gi.map(x=>oi[x]);g.forEach((x,q)=>alt[x]=q?"":{ph,g})}}gi=[];gj=[]};
    while(i<a&&j<b){if(O[oi[i]]===PK[j]){flush();i++;j++}else if(dp[i+1][j]>=dp[i][j+1])gi.push(i++);else gj.push(j++)}flush()}}
  toks.forEach((t,i)=>{if(i%2){parts.push(t.includes("\n")?t.replace(/[^\n]/g,""):" ");return}const k=wKey(t);if(done.has(i)){parts.push(el("span",{class:"dw ok"},t));return}
   if(alt&&alt[i]===""){parts.push(el("span",{class:"dw orig"},t));return}
   if(alt&&alt[i]){n++;const {ph,g}=alt[i],ow=g.map(x=>toks[x]).join(" "),b=el("button",{class:"dw orig",type:"button"},t,el("small",null,L("आपका: ","yours: ")+ph));b.onclick=()=>pickW(i,[ow,ph],b,true,g);parts.push(b);return}
   if(!alt&&k.length>=3&&!V.m.has(k)){const sg=wSugg(V,k).filter(w=>wKey(w)!==k);if(sg.length){n++;const b=el("button",{class:"dw doubt",type:"button"},t,el("small",null,"? "+sg[0]));b.onclick=()=>pickW(i,[...sg,t],b,false);parts.push(b);return}}
   parts.push(t)});
  const pickW=(i,opts,b,isAlt,g)=>{const row=el("span",{class:"dwopt"},opts.filter((x,q)=>opts.indexOf(x)===q).map((o,q)=>el("button",{type:"button",class:"btn sm"+(q===opts.length-1&&!isAlt?" o":""),onclick:()=>{const tk=ta.value.split(/(\s+)/),old=wKey(tk[i]),nw=o.replace(/[^\p{L}\p{M}\s]/gu,"");if(ti&&old&&nw&&!g){ti.value=ti.value.split(/(\s+)/).map(w=>wKey(w)===old?w.replace(/[\p{L}\p{M}]+/u,nw):w).join("")}if(g){g.forEach((x,q)=>{tk[x]=q?"":o;if(q&&tk[x-1])tk[x-1]=tk[x-1].includes("\n")?tk[x-1]:""})}else tk[i]=o;ta.value=tk.join("");done.add(i);draw()}},o)));b.replaceWith(row)};
  box.replaceChildren(el("div",{class:"wleg"},n?(photoTxt?L("🟩 बड़ा शब्द = ओरिजिनल (मिला हुआ भजन) · नीचे छोटे में 'आपका' = आपकी फ़ोटो / आपके टेक्स्ट में क्या लिखा है। शब्द दबाकर चुनें कौन-सा रखना है।","🟩 Big word = original (found bhajan) · small 'yours' = what your photo / text shows. Tap a word to choose."):L("🟨 पीले शब्द शायद गलत पढ़े गए हैं — शब्द दबाएँ और सही शब्द चुनें।","🟨 Yellow words may be misread — tap to pick the right word.")):L("✓ कोई शक वाला शब्द नहीं मिला।","✓ No doubtful words found.")),
   n?el("b",{class:"wcnt"},n+L(" शब्द देखने हैं"," words to check")):"",el("div",{class:"wtxt"},parts))};
 ta.addEventListener("change",()=>{done.clear();draw()});await draw();return box}
function stNote(ta,ti){const box=el("div",{class:"stfx",hidden:""});let done=false;
 box.run=async()=>{if(done||!ta.value.trim())return;done=true;try{const orig=ta.value,ot=ti.value,r=await stFix(orig);if(!r.n||ta.value!==orig)return;ta.value=r.text;
  const nt=r.title.replace(/\s*\(.*?\)|\s*[१-९]$/g,"").trim(),tk=stLoose(nt),tol=Math.ceil(tk.length*0.4);if(ot.trim()!==nt&&stLev(stLoose(ot),tk,tol)<=tol)ti.value=nt;else if(ot.trim()===cleanTitle("",orig))ti.value=cleanTitle("",r.text);
  box.replaceChildren(el("b",null,"✓ "+L(r.n+" पंक्तियाँ शुद्ध पाठ से मिलाकर सुधारी गईं",r.n+" lines corrected from the authentic text")),el("small",null,L("मिलान: ","Matched: ")+nt+L(" — एक बार पढ़कर देख लें।"," — please read it once.")),
   el("button",{class:"btn o sm",onclick:()=>{ta.value=orig;ti.value=ot;box.replaceChildren(el("small",null,L("आपका डाला हुआ पाठ ही रखा गया।","Your text is kept as you entered it.")))}},L("जैसा डाला था वैसा रखें","Keep as I entered it")));box.hidden=false}catch(e){done=false}};
 return box}
function detectCat(t,x){if(isStotra(t,x))return "stotra";const norm=s=>String(s||"").normalize("NFC").replace(/ँ/g,"ं").replace(/़/g,"");const T=norm(t),X=norm(x),tl=String(t||"").toLowerCase(),xl=String(x||"").toLowerCase();
 const tok=h=>h.split(/[^\u0900-\u0963\u0966-\u097F]+/).filter(Boolean),TT=tok(T),XT=tok(X);const cnt=(h,w,tk)=>{if(w.includes(" ")){let n=0,i=0;while((i=h.indexOf(w,i))>-1){n++;i+=w.length}return n}let n=0;for(const z of tk)if(z===w||([...w].length>=4&&z.startsWith(w)))n++;return n};const sc={};
 for(const k in CATKW){let v=0;for(const w0 of CATKW[k]){const w=norm(w0);v+=cnt(X,w,XT)+3*cnt(T,w,TT)}for(const w of CATEN[k]){const re=new RegExp("\\b"+w+"\\b","g");v+=(xl.match(re)||[]).length+3*(tl.match(re)||[]).length}sc[k]=v*CATW[k]}
 sc.ram-=Math.min(sc.ram,(sc.hanuman>0?sc.hanuman*.6:0));
 let best="general",bv=0;for(const k in sc)if(sc[k]>bv){bv=sc[k];best=k}return best}
function catPicker(cur,onPick,m){const w=el("div",{class:"chips",role:"radiogroup","aria-label":"भजन किसका है"});
 const draw=()=>w.replaceChildren(...[...TCATS,...(m?uCats().filter(c=>c.owner===m.id):[])].map(c=>el("button",{class:"chip"+(c.u?" uc":"")+(c.k===cur?" sel":""),style:"--k:"+c.c,role:"radio","aria-checked":String(c.k===cur),onclick:()=>{cur=c.k;onPick(cur);draw()}},c.s)),
  m&&canManage(m)?el("button",{class:"chip addf",onclick:async()=>{const k=await newFolder(m);if(k){cur=k;onPick(k);draw();setTimeout(draw,800);setTimeout(draw,2000)}}},L("+ नया फ़ोल्डर","+ New folder")):null);draw();return w}

function addPanel(member,startCat,fixed){const ro=roNote();if(ro)return ro;
 const box=el("div",{class:"card"});let mode="sing",ck=startCat||"krishna";
 const radio=(v,t,on)=>el("label",{class:"pick"},el("input",{type:"radio",name:"md",...(on?{checked:""}:{}),onchange:()=>mode=v}),t);
 const ta=el("textarea",{rows:"6",placeholder:"भजन के बोल यहाँ पेस्ट करें — गुजराती, हिंदी, इंग्लिश, किसी भी भाषा में"});
 const cam=el("input",{type:"file",accept:"image/*",capture:"environment",hidden:""});
 const pick=el("input",{type:"file",accept:"image/*,application/pdf",hidden:""});
 const status=el("div",{role:"status"});const out=el("div");const btns=[];
 const busy=v=>btns.forEach(b=>b.disabled=v);
 async function run(getInput){out.replaceChildren();busy(true);const say=t=>status.replaceChildren(el("p",{class:"note"},t));say("पढ़कर हिंदी (देवनागरी) में लिख रहे हैं…");
  try{const {text,images,pdf}=await getInput();let raw=text||"",shown=images||null;
   if(pdf){say("PDF पढ़ रहे हैं…");raw=await pdfText(pdf).catch(()=>"");if(raw.replace(/\s/g,"").length<20){shown=await pdfImages(pdf);raw=await ocr(shown,say)}}
   else if(images)raw=await ocr(images,say);
   say("हिंदी में बदल रहे हैं…");
   gujSrc=(String(raw).match(/[઀-૿]/g)||[]).length>(String(raw).match(/[ऀ-ॿ]/g)||[]).length;gujPhoto=!!images&&(String(raw).match(/[઀-૿]/g)||[]).length>(String(raw).match(/[ऀ-ॿ]/g)||[]).length;
   const hin=await toHindi(raw),list=splitBhajans(hin);
   if(text&&list.length===1){let hit=null;try{hit=await findBhajan(hin,raw,say)}catch(e){}if(hit){status.replaceChildren();review(list,null,hit,hin);return busy(false)}}
   if(images&&!pdf){let hit=null;try{hit=await findBhajan(hin,raw,say)}catch(e){}if(!list.length&&!hit){status.replaceChildren();review([{title:"भजन",text:""}],shown,null,hin);return busy(false)}status.replaceChildren();review(list.length?list:[{title:hit.title,text:hit.text}],shown,hit,hin);return busy(false)}
   if(!list.length)throw{user:"इसमें भजन के बोल नहीं मिले। साफ़ फ़ोटो लें या बोल पेस्ट करें।"};
   status.replaceChildren();review(list,shown)
  }catch(e){status.replaceChildren(el("p",{class:"note"},e.user||"नहीं हो पाया। फिर कोशिश करें, या साफ़ फ़ोटो लें।"))}
  busy(false)}
 let gujPhoto=false,gujSrc=false;
 function review(list,shown,hit,raw){const photo=!!(shown&&shown.length);let mode="text";
  const tl=hit?[{title:hit.title,text:hit.text}]:list;
  const forms=tl.map(x=>{const f={t:el("input",{type:"text",value:String(x.title||"भजन")}),b:el("textarea",{rows:"10"},String(x.text)),k:fixed||isU(ck)?ck:detectCat(x.title,x.text)};f.n=stNote(f.b,f.t);f.c=el("div");f.p=fixed?"":el("div",{class:"card",style:"padding:10px;margin:8px 0;border:2px solid var(--gold)"},el("b",null,L("यह भजन इस फ़ोल्डर में जाएगा (अपने आप चुना):","This bhajan will go in this folder (chosen automatically):")),el("small",{style:"display:block;color:var(--mut)"},L("गलत हो तो सही फ़ोल्डर पर दबाएँ","If wrong, tap the right folder")),(()=>{const w=catPicker(f.k,v=>f.k=v,member);w.style.flexWrap="wrap";return w})());return f});
  const done=()=>fixed?(ck==="guest"?go("guest"):go("fest",{cat:ck})):go("folder",{id:member.id});
  const nextN=k=>{const used=(review.used=review.used||{});const no=Math.max(nextNo(k),(used[k]||0)+1);used[k]=no;return no};
  const s=el("button",{class:"btn",onclick:async()=>{s.disabled=true;try{
    if(photo&&mode==="photo"){const f=forms[0]||{k:ck},imgs=await photoData(shown);await save("bhajans",uidNew(),{memberId:member.id,cat:f.k,no:nextN(f.k),title:(pt.value.trim()||(f.t&&f.t.value.trim())||"भजन"),text:String(raw||"").slice(0,20000),imgs,at:Date.now()});return done()}
    while(forms.length){const f=forms[0];if(f.b.value.trim()){await save("bhajans",uidNew(),{memberId:member.id,cat:f.k,no:nextN(f.k),title:f.t.value.trim()||"भजन",text:f.b.value.trim(),at:Date.now()})}forms.shift()}done()}catch(e){s.disabled=false;alertBox(e&&e.user||"सेव नहीं हुआ। फिर दबाएँ।")}}},"फ़ोल्डर में सेव करें");
  const rst=el("button",{class:"btn o rst",onclick:()=>box.querySelector(".btn.rst").click()},L("↺ रीसेट — यह भजन हटाकर फिर से शुरू करें","↺ Reset — discard and start again"));
  const chk=()=>forms.forEach(f=>wordCheck(f.b,hit?raw:null,gujSrc,f.t).then(x=>f.c.replaceChildren(x),()=>{}));
  const edt=f=>{f.b.classList.add("wta");const t=el("button",{type:"button",class:"hlink",onclick:()=>{f.b.classList.toggle("open")}},L("✎ पूरा टेक्स्ट खुद लिखकर सुधारें","✎ Edit the whole text yourself"));return [f.c,t,f.b]};
  const banner=hit?el("div",{class:"card hitbox"},el("b",null,"✓ ",L("यह भजन मिल गया","Found this bhajan")),el("div",{class:"uc"},hit.title),el("small",null,L("स्रोत: ","Source: ")+hit.src),
     el("button",{class:"hlink",onclick:()=>review(list,shown,null,raw)},L("यह गलत भजन है? अपना / फ़ोटो से पढ़ा टेक्स्ट लें","Wrong bhajan? Use your own / photo text"))):null;
  if(!photo){out.replaceChildren(banner,el("p",{class:"note"},"एक बार जाँच लें, गलती हो तो यहीं सुधारें। सेव होते ही भजन को अपने आप नंबर मिल जाएगा।"),...forms.flatMap(f=>[f.p,f.t,...edt(f),f.n]),s,rst);forms.forEach(f=>f.n.run());chk();return}
  const pt=el("input",{type:"text",value:String(tl[0]&&tl[0].title||"भजन")});
  const tPane=el("div",null,...forms.flatMap(f=>[f.p,el("label",null,L("भजन का नाम","Bhajan title")),f.t,...edt(f),f.n]));
  const pPane=el("div",{hidden:""},el("label",null,L("भजन का नाम","Bhajan title")),pt,forms[0]&&forms[0].p?el("p",{class:"note",style:"margin:6px 0"},L("फ़ोल्डर ऊपर 'टेक्स्ट' वाले हिस्से जैसा ही रहेगा।","The folder is the same as in the 'Text' part.")):null,el("div",{class:"bphoto"},shown.map(x=>el("img",{src:URL.createObjectURL(x),alt:""}))));
  const cT=el("button",{class:"pch sel",onclick:()=>pickM("text")},el("b",null,"📝 ",L("टेक्स्ट रखें","Keep the text")),el("small",null,hit?L("✓ मिला: ","✓ Found: ")+hit.src:L("फ़ोटो से पढ़ा गया","Read from the photo")));
  const cP=el("button",{class:"pch",onclick:()=>pickM("photo")},el("b",null,"📷 ",L("फ़ोटो रखें","Keep the photo")),el("small",null,L("जैसी खींची है, वैसी ही","Exactly as taken")));
  const pickM=m=>{mode=m;cT.classList.toggle("sel",m==="text");cP.classList.toggle("sel",m==="photo");tPane.hidden=m!=="text";pPane.hidden=m!=="photo";s.textContent=m==="photo"?L("✓ फ़ोटो सेव करें","✓ Save the photo"):L("✓ टेक्स्ट सेव करें","✓ Save the text")};
  const guj=gujPhoto&&!hit?el("p",{class:"note warn"},L("⚠ फ़ोटो गुजराती में है — LIVE में बाकी लोग फ़ोटो को हिंदी में नहीं पढ़ पाएँगे। टेक्स्ट रखें तो हर कोई हिंदी / ગુજરાતી / English में पढ़ सकेगा।","⚠ The photo is in Gujarati — others cannot read a photo in Hindi. Keep the text so everyone can read it in Hindi / Gujarati / English.")):null;
  const head=hit?banner
    :el("p",{class:"note"},L("ऐप में या इंटरनेट पर यह भजन नहीं मिला — नीचे फ़ोटो से पढ़ा टेक्स्ट है। टेक्स्ट ठीक न लगे तो 'फ़ोटो रखें' चुनें।","This bhajan was not found in the app or online — below is the text read from the photo. If it doesn't look right, choose 'Keep the photo'."));
  out.replaceChildren(head,el("p",{class:"note",style:"margin:8px 0 4px"},L("क्या सेव करें? — टेक्स्ट या फ़ोटो, दोनों में से एक चुनें:","What to save? — choose the text or the photo:")),el("div",{class:"pchoice"},cT,cP),guj,tPane,pPane,s,rst);pickM("text");forms.forEach(f=>f.n.run());chk();setTimeout(()=>out.scrollIntoView({behavior:"smooth",block:"start"}),80)}
 const cropB=async f=>{const c=await cropper(f,{max:2200,title:L("सिर्फ़ भजन वाला हिस्सा चुनें","Keep only the bhajan part")});if(c)run(async()=>({images:[await toBlob(c)]}))};
 cam.onchange=()=>{const f=cam.files[0];cam.value="";if(f)cropB(f)};
 pick.onchange=()=>{const f=pick.files[0];pick.value="";if(!f)return;if(f.type==="application/pdf")run(async()=>({pdf:f}));else cropB(f)};
 btns.push(el("button",{class:"btn",onclick:()=>cam.click()},...ico("cam","फ़ोटो खींचें")),el("button",{class:"btn",onclick:()=>pick.click()},...ico("pdf","PDF / फ़ोटो चुनें")),
  el("button",{class:"btn",onclick:()=>{const t=ta.value.trim();if(t)run(async()=>({text:t}));else alertBox("पहले बोल पेस्ट करें।")}},...ico("wand","हिंदी में बदलें")),
  el("button",{class:"btn o",onclick:()=>{const t=ta.value.trim();if(!t)return alertBox("पहले बोल लिखें।");review([{title:t.split("\n")[0].slice(0,50),text:t}])}},"जैसा है वैसा रखें"));
 box.append(el("h3",{style:"margin-top:0"},fixed?cat(ck).n+L(" में मेरा भजन जोड़ें"," – add my bhajan"):"नया भजन जोड़ें"),fixed?el("div",{class:"row",style:"margin:6px 0"},avatar(member),el("small",null,member.name+L(" के नाम और फ़ोटो के साथ अपने आप जुड़ेगा"," – added automatically with your name and photo"))):el("p",{class:"sample",style:"margin:4px 0 8px"},L("भजन के शब्द पढ़कर फ़ोल्डर (कृष्ण, राम, हनुमान, शिव, माता…) अपने आप चुना जाएगा।","The folder (Krishna, Ram, Hanuman, Shiv, Mata…) is chosen automatically from the words.")),
  el("p",{class:"note",style:"margin:6px 0"},"भजन गुजराती, पंजाबी, बंगाली या इंग्लिश अक्षरों में हो — 'हिंदी में बदलें' दबाते ही देवनागरी में बदल जाएगा। फ़ोटो / PDF के अक्षर भी अपने आप पढ़े जाएँगे। पढ़ते समय हर कोई हिंदी, ગુજરાતી या English (ABC) चुन सकता है।"),
  el("div",null,btns[0],btns[1]),
  el("details",{class:"card lensg"},el("summary",null,"💡 ",L("फ़ोटो से सबसे सही टेक्स्ट कैसे लें? (Google Lens)","Most accurate text from a photo? (Google Lens)")),
   el("ol",null,[L("फ़ोन में Google Lens खोलें (Android: कैमरा या Google ऐप में 🔍 Lens · iPhone: Google ऐप में कैमरा वाला बटन)।","Open Google Lens (Android: camera or Google app · iPhone: camera button in the Google app)."),
    L("भजन की किताब पर कैमरा रखें → नीचे 'Text / टेक्स्ट' चुनें → 'Select all / सब चुनें' → 'Copy / कॉपी'।","Point at the bhajan → choose 'Text' → 'Select all' → 'Copy'."),
    L("यहाँ नीचे बड़े बॉक्स में पेस्ट करें → 'हिंदी में बदलें' दबाएँ। गुजराती अपने-आप हिंदी अक्षरों में बदल जाएगी।","Paste in the big box below → press 'Convert to Hindi'. Gujarati changes to Hindi letters by itself."),
    L("ऐप भजन को अपनी किताब और इंटरनेट में ढूँढेगा, और शक वाले शब्द पीले रंग में दिखाएगा — दबाकर सही शब्द चुनें।","The app looks for the bhajan in its book and online, and shows doubtful words in yellow — tap to pick the right word.")].map(x=>el("li",null,x)))),
  (()=>{const q=el("input",{type:"text",class:"bq",placeholder:L("भजन का नाम लिखें, जैसे: मंगल मूरति मारुति नंदन","Type the bhajan name"),enterkeyhint:"search"});
   const go2=()=>{const v=q.value.trim();if(!v)return alertBox(L("पहले भजन का नाम लिखें।","Type the bhajan name first."));window.open("https://www.google.com/search?q="+encodeURIComponent(v+" भजन lyrics हिंदी"),"_blank","noopener")};q.onkeydown=e=>{if(e.key==="Enter")go2()};
   const paste=el("button",{class:"btn o",onclick:async()=>{try{const t=await navigator.clipboard.readText();if(!t.trim())throw 0;ta.value=t;ta.focus();alertBox(L("भजन चिपका दिया ✓ अब नीचे 'हिंदी में बदलें' दबाएँ।","Pasted ✓ Now press 'Convert to Hindi' below."))}catch(e){ta.focus();alertBox(L("नीचे बड़े बॉक्स को देर तक दबाएँ और 'Paste / चिपकाएँ' चुनें।","Long-press the big box below and choose 'Paste'."))}}},L("कॉपी किया भजन यहाँ चिपकाएँ","Paste the copied bhajan here"));
   return el("details",{class:"card netq",style:"background:var(--soft);padding:10px;margin:8px 0"},el("summary",null,svgI(IC.srch),el("span",null,el("b",null,L("इंटरनेट से भजन खोजना है?","Find a bhajan on the internet?")),el("small",null,L("इंटरनेट से भजन खोजकर जोड़ना या गाना हो तो यहाँ दबाएँ","Tap here to search the internet and add a bhajan")))),
    el("small",{style:"display:block;color:var(--mut);margin:2px 0 6px"},L("1) नाम लिखकर 'खोजें' दबाएँ  2) वेबसाइट पर भजन के शब्द चुनकर Copy करें  3) यहाँ वापस आकर 'चिपकाएँ' दबाएँ","1) Type the name and press Search  2) Select the words on the website and Copy  3) Come back and press Paste")),
    q,el("div",{class:"row",style:"flex-wrap:wrap;gap:8px;margin-top:6px"},el("button",{class:"btn",onclick:go2},L("खोजें","Search")),paste))})(),cam,pick,ta,btns[2],btns[3],el("button",{class:"btn o rst",onclick:()=>{ta.value="";status.replaceChildren();out.replaceChildren();review.used=null;busy(false);ta.scrollIntoView({block:"center"});alertBox(L("सब साफ़ कर दिया — अब फिर से फ़ोटो लें या बोल चिपकाएँ।","Cleared — take the photo or paste the words again."))}},L("↺ रीसेट — सब मिटाकर फिर से शुरू करें","↺ Reset — clear and start again")),status,out);
 return box}

async function delProfile(m){const bl=bhajans.filter(x=>x.memberId===m.id);go(m.guest||!isTeam()?"guest":"home");await Promise.all(bl.map(b=>remove("bhajans",b.id)));
 if(live&&(byId(bhajans,live)||{}).memberId===m.id)try{await setLive("")}catch(e){}
 await remove("members",m.id);alertBox(m.name+L(" की प्रोफ़ाइल हटा दी गई। 30 दिन तक 'वापस लाएँ' से लौटाई जा सकती है।","'s profile was deleted. It can be restored for 30 days."))}
// recycle bin: deleted bhajans / profiles stay 30 days and can be restored
async function restoreB(b){try{await db.doc("bhajans/"+b.id).update({del:0});alertBox(L("भजन वापस आ गया ✓","Bhajan restored ✓"))}catch(e){alertBox(L("वापस नहीं ला सके।","Could not restore."))}}
async function restoreM(m){try{await db.doc("members/"+m.id).update({del:0});await Promise.all(delB.filter(b=>b.memberId===m.id&&Math.abs((b.del||0)-(m.del||0))<6e5).map(b=>db.doc("bhajans/"+b.id).update({del:0})));alertBox(L("प्रोफ़ाइल और उसके भजन वापस आ गए ✓","Profile and its bhajans restored ✓"))}catch(e){alertBox(L("वापस नहीं ला सके।","Could not restore."))}}
const canDel=x=>x&&(admin||owns(x));
function purgeOld(){if(!db)return;const t=Date.now()-BINKEEP;delB.filter(b=>b.del<t&&canDel(byId(members,b.memberId)||delM.find(m=>m.id===b.memberId))).forEach(b=>db.doc("bhajans/"+b.id).delete().catch(()=>{}));
 delM.filter(m=>m.del<t&&canDel(m)&&!delB.some(b=>b.memberId===m.id)&&!bhajans.some(b=>b.memberId===m.id)).forEach(m=>db.doc("members/"+m.id).delete().catch(()=>{}))}
const daysLeft=x=>Math.max(1,Math.ceil(((x.del||0)+BINKEEP-Date.now())/864e5));
function binRow(title,sub,onRestore){const b=el("button",{class:"btn sm",style:"margin:0;background:var(--grn);border-color:var(--grn);color:#fff",onclick:async()=>{b.disabled=true;await onRestore()}},L("↺ वापस लाएँ","↺ Restore"));return el("div",{class:"binr"},el("div",{style:"flex:1;min-width:0"},el("b",null,title),el("small",null,sub)),b)}
function binBox(list,titleTxt){if(!list.length)return null;return el("details",{class:"card bin"},el("summary",null,svgI(IC.trash),el("span",null,el("b",null,titleTxt+" ("+list.length+")"),el("small",null,L("भूल से हटा दिया? 30 दिन तक यहाँ से वापस ला सकते हैं","Deleted by mistake? Restore within 30 days")))),...list)}
function delCard(m){if(!m||!canManage(m))return null;const n=bhajans.filter(b=>b.memberId===m.id).length;
 return el("details",{class:"card",style:"margin-top:18px"},el("summary",{style:"cursor:pointer;color:#b42318;font-weight:700"},owns(m)?"मेरी प्रोफ़ाइल हटाएँ":"यह प्रोफ़ाइल हटाएँ (आयोजक)"),
  el("p",{style:"margin:6px 0"},m.name+L(" की प्रोफ़ाइल, फ़ोटो","'s profile, photo")+(n?L(" और उनके सभी "," and all ")+n+L(" भजन"," bhajans"):"")+L(" हमेशा के लिए हट जाएँगे। यह वापस नहीं आएगा।"," will be removed forever. This cannot be undone.")),
  confirmBtn("हाँ, पूरी प्रोफ़ाइल हटाएँ",()=>delProfile(m)))}
function confirmBtn(label,fn){let armed=false;const b=el("button",{class:"btn o sm",onclick:async()=>{if(!armed){armed=true;b.textContent="पक्का? दोबारा दबाएँ";return}b.disabled=true;try{await fn()}catch(e){alertBox("हटाने की अनुमति नहीं है।")}}},label);return b}

const LANGS=[["hi","हिंदी"],["gu","ગુજરાતી"],["ro","English (ABC)"],["te","తెలుగు"],["ta","தமிழ்"],["kn","ಕನ್ನಡ"],["ml","മലയാളം"],["bn","বাংলা"],["pa","ਪੰਜਾਬੀ"],["or","ଓଡ଼ିଆ"]],SUBL=[];
const LCODES=LANGS.map(x=>x[0]);
// Devanagari → other Indian scripts (same words, other letters); works without internet
const INDIC={bn:[0x80,/\p{sc=Beng}/u],pa:[0x100,/\p{sc=Guru}/u],or:[0x200,/\p{sc=Orya}/u],ta:[0x280,/\p{sc=Taml}/u],te:[0x300,/\p{sc=Telu}/u],kn:[0x380,/\p{sc=Knda}/u],ml:[0x400,/\p{sc=Mlym}/u]};
function toScript(t,l){const [off,re]=INDIC[l];let x=String(t||"").normalize("NFC").replace(/ॅ/g,"े").replace(/ॉ/g,"ो").replace(/ऑ/g,"ओ").replace(/ऍ/g,"ए");
 if(l==="ta")x=x.replace(/़/g,"").replace(/[खगघ]/g,"क").replace(/छ/g,"च").replace(/झ/g,"ज").replace(/[ठडढ]/g,"ट").replace(/[थदध]/g,"त").replace(/[फबभ]/g,"प").replace(/ऋ/g,"रु").replace(/ृ/g,"्रु").replace(/[ंँ]/g,"म्").replace(/ः/g,"");
 if(l==="pa")x=x.replace(/ष/g,"श").replace(/ऋ/g,"रि").replace(/ृ/g,"्रि");
 if(l==="bn")x=x.replace(/व/g,"ब");
 if(l==="te"||l==="ml")x=x.replace(/़/g,"");
 let o="";for(const ch of x){const c=ch.codePointAt(0);if(c<0x0900||c>0x097F||c===0x0964||c===0x0965||c===0x0950){o+=ch;continue}const y=String.fromCodePoint(c+off);o+=re.test(y)?y:(ch==="़"?"":ch)}if(l==="pa")o=o.replace(/([\u0A15-\u0A39\u0A3C\u0A3F\u0A41\u0A42])\u0A02/g,"$1\u0A70");return o}
// round language button: tap → list of languages
function langPick(cur,onPick){const w=el("span",{class:"rdw"}),b=el("button",{class:"rdbtn",type:"button","aria-label":L("भाषा बदलें","Change language"),title:L("भाषा बदलें","Change language")},svgI(LGIC));
 const out=e=>{if(!w.contains(e.target))close()};const close=()=>{const m=w.querySelector(".rdmenu");if(m)m.remove();document.removeEventListener("click",out,true)};
 b.onclick=e=>{e.stopPropagation();if(w.querySelector(".rdmenu"))return close();const c=cur();
  w.append(el("div",{class:"rdmenu",role:"menu"},el("div",{class:"rdh"},L("भजन इस भाषा में पढ़ें:","Read the bhajan in:")),LANGS.map(([k,t])=>el("button",{type:"button",role:"menuitem",class:k===c?"sel":"",onclick:ev=>{ev.stopPropagation();close();onPick(k)}},el("span",null,t),k===c?el("i",null,"✓"):null))));
  setTimeout(()=>document.addEventListener("click",out,true),0)};
 w.append(b,el("span",{class:"rdl",onclick:e=>{e.stopPropagation();b.click()}},L("भाषा","Language")));return w}
// ---- tanpura (made in the phone, no recording) ----
const TPK=[["C","सफ़ेद 1",0],["C#","काली 1",1],["D","सफ़ेद 2",0],["D#","काली 2",1],["E","सफ़ेद 3",0],["F","सफ़ेद 4",0],["F#","काली 3",1],["G","सफ़ेद 5",0],["G#","काली 4",1],["A","सफ़ेद 6",0],["A#","काली 5",1],["B","सफ़ेद 7",0]];
let TPS={k:1,s:"P",v:.6};try{const o=JSON.parse(localStorage.getItem("ehmccTp")||"{}");if(o&&typeof o==="object")TPS={k:Number.isInteger(o.k)&&o.k>=0&&o.k<12?o.k:1,s:["P","M","N"].includes(o.s)?o.s:"P",v:typeof o.v==="number"&&o.v>=0&&o.v<=1?o.v:.6}}catch(e){}
const TP={on:false,ctx:null,g:null,key:"",bufs:null,cache:{},timer:0,next:0,step:0},tpBtns=new Set();
const tpPaint=()=>tpBtns.forEach(b=>{if(!b.isConnected)tpBtns.delete(b);else{b.classList.toggle("on",TP.on);b.title=TP.on?L("तानपुरा चल रहा है — ","Tanpura on — ")+TPK[TPS.k][0]:L("तानपुरा","Tanpura")}});
function tpSet(o){Object.assign(TPS,o);try{localStorage.setItem("ehmccTp",JSON.stringify(TPS))}catch(e){}if(TP.g)TP.g.gain.setTargetAtTime(TPS.v*.55,TP.ctx.currentTime,.05);tpPaint()}
const tpFreqs=()=>{const sa=130.81*Math.pow(2,TPS.k/12);return [sa*{P:.75,M:2/3,N:15/16}[TPS.s],sa,sa,sa/2]};
// एक तार की आवाज़: सुर बिलकुल शुद्ध (हर हार्मोनिक ठीक गुणा), जवारी की मीठी गूँज धीरे-धीरे ऊपर से नीचे सरकती है
function tpPluck(ctx,f){const sr=32000,dur=7,n=Math.round(sr*dur),buf=ctx.createBuffer(1,n,sr),d=buf.getChannelData(0),H=Math.max(1,Math.floor(5000/f)),blk=64,nb=Math.ceil(n/blk)+1,env=new Float32Array(nb);
 for(let h=1;h<=H;h++){const fh=f*h,w=2*Math.PI*fh/sr,cw=Math.cos(w),sw=Math.sin(w),base=(h===1?.9:1)/Math.pow(h,1.15),tau=6/(1+.05*h);
  for(let j=0;j<nb;j++){const t=j*blk/sr,fc=1700*Math.exp(-t/1.5)+520,lg=Math.log2(fh/fc),jw=(1-Math.exp(-t/.12))*1.8*Math.exp(-lg*lg/.2178);env[j]=base*Math.exp(-t/tau)*(1+jw)*(1-Math.exp(-t/.004))}
  let ps=Math.sin(h*.9),pc=Math.cos(h*.9);
  for(let i=0;i<n;i++){const x=i/blk,j=x|0;d[i]+=(env[j]+(env[j+1]-env[j])*(x-j))*ps;const q=ps*cw+pc*sw;pc=pc*cw-ps*sw;ps=q;if((i&1023)===0){const r=1/Math.hypot(ps,pc);ps*=r;pc*=r}}}
 let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(d[i]));const k=.9/(m||1),fo=Math.round(sr*.8);for(let i=0;i<n;i++){d[i]*=k;if(i>n-fo)d[i]*=(n-i)/fo}return buf}
const TPT=[1.3,1.3,1.3,2.0],TPG=[.30,.32,.32,.40];
// असली तानपुरा की रिकॉर्डिंग (आयोजक ने लगाई) — µ-law 8-bit, config/tanpura; हर सुर में उसी आवाज़ को धीमा/तेज़ करके बजाते हैं
let TPR=null;
const muDec=u=>{u=~u&255;const sg=u&128,e=(u>>4)&7,m=u&15;let x=((m<<3)+132<<e)-132;return (sg?-x:x)/32124},
 muEnc=v=>{let x=Math.max(-1,Math.min(1,v))*32124,sg=0;if(x<0){sg=128;x=-x}x+=132;let e=7;for(let m=16384;e>0&&!(x&m);m>>=1)e--;return ~(sg|e<<4|(x>>(e+3))&15)&255};
function tpFadeLive(t){const c=TP.ctx;(TP.live||[]).forEach(x=>{try{x.g.gain.cancelScheduledValues(c.currentTime);x.g.gain.setTargetAtTime(0,c.currentTime,t);x.src.stop(c.currentTime+t*6)}catch(e){}});TP.live=[]}
function tpTick(){if(!TP.on)return;const c=TP.ctx,rec=!!TPR,key=TPS.k+TPS.s+(rec?"r"+TPR.at:"");
 if(TP.key!==key){if(TP.mode!==rec||rec){tpFadeLive(.15);TP.next=c.currentTime+.05}TP.mode=rec;
  if(!rec)TP.bufs=tpFreqs().map(f=>{const id=f.toFixed(2);return TP.cache[id]||(TP.cache[id]=tpPluck(c,f))});TP.key=key}
 if(rec){if(!TPR.buf||TPR.buf.ctx!==c){const raw=atob(TPR.a),n=raw.length,bf=c.createBuffer(1,n,TPR.sr),d=bf.getChannelData(0);for(let i=0;i<n;i++)d[i]=muDec(raw.charCodeAt(i));TPR.buf={b:bf,ctx:c}}
  let sh=TPS.k-TPR.k;if(sh>6)sh-=12;if(sh<-6)sh+=12;const rate=Math.pow(2,sh/12),bf=TPR.buf.b,dur=bf.duration/rate,X=Math.min(2.2,dur/4);
  while(TP.next<c.currentTime+1.3){const t0=Math.max(TP.next,c.currentTime),src=c.createBufferSource(),g=c.createGain();src.buffer=bf;src.playbackRate.value=rate;
   g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.9,t0+X);g.gain.setValueAtTime(.9,t0+dur-X);g.gain.linearRampToValueAtTime(0,t0+dur);src.connect(g);g.connect(TP.g);src.start(t0);src.stop(t0+dur+.05);
   const it={src,g};(TP.live=TP.live||[]).push(it);src.onended=()=>{TP.live=(TP.live||[]).filter(y=>y!==it)};TP.next=t0+dur-X}return}
 while(TP.next<c.currentTime+1.3){const i=TP.step%4,src=c.createBufferSource(),g=c.createGain();src.buffer=TP.bufs[i];g.gain.value=TPG[i]*(.92+Math.random()*.12);src.connect(g);g.connect(TP.g);src.start(Math.max(TP.next,c.currentTime));TP.next+=TPT[i]*(.97+Math.random()*.06);TP.step++}}
// रिकॉर्डिंग → 22050 Hz, mono, 14 सेकंड तक, बराबर आवाज़, µ-law
async function tpRecPrep(ab){const AC=window.AudioContext||window.webkitAudioContext,c=new AC();let src;try{src=await new Promise((r,j)=>{const p=c.decodeAudioData(ab,r,j);if(p&&p.then)p.then(r,j)})}finally{try{c.close()}catch(e){}}
 const st=Math.min(1,src.duration*.08),len=Math.min(14,src.duration-st-.2);if(!(len>=5))throw{user:L("रिकॉर्डिंग बहुत छोटी है — कम से कम 8–10 सेकंड का तानपुरा रिकॉर्ड करें।","Recording too short — record at least 8–10 seconds.")};
 const sr=22050,OC=window.OfflineAudioContext||window.webkitOfflineAudioContext,oc=new OC(1,Math.round(len*sr),sr),s=oc.createBufferSource();s.buffer=src;s.connect(oc.destination);s.start(0,st,len);
 const rb=await new Promise((r,j)=>{oc.oncomplete=e=>r(e.renderedBuffer);const p=oc.startRendering();if(p&&p.then)p.then(r,j)}),d=rb.getChannelData(0);
 let m=0,dc=0;for(let i=0;i<d.length;i++)dc+=d[i];dc/=d.length;for(let i=0;i<d.length;i++)m=Math.max(m,Math.abs(d[i]-dc));if(m<.003)throw{user:L("रिकॉर्डिंग में आवाज़ नहीं मिली — फ़ोन तानपुरा के पास रखकर दोबारा रिकॉर्ड करें।","No sound found in the recording.")};
 let out="";const k=.89/m;for(let i=0;i<d.length;i+=4096){let ch="";for(let j=i;j<Math.min(d.length,i+4096);j++)ch+=String.fromCharCode(muEnc((d[j]-dc)*k));out+=ch}return {a:btoa(out),sr}}
function tpAdminCard(){const ks=el("select",{class:"dinp"},...TPK.map((k,i)=>el("option",{value:String(i),selected:(TPR?TPR.k:TPS.k)===i?"":null},k[0]+" — "+k[1]))),st=el("p",{class:"sample",role:"status"});
 const put=async ab=>{st.textContent=L("⏳ आवाज़ तैयार हो रही है…","⏳ Preparing…");try{const r=await tpRecPrep(ab);await db.doc("config/tanpura").set({...r,k:+ks.value,at:Date.now()});st.textContent="";alertBox(L("✓ असली तानपुरा की आवाज़ लग गई। अब सभी के ऐप में यही बजेगी।","✓ Real tanpura sound saved for everyone."))}catch(e){st.textContent=(e&&e.user)||L("सेव नहीं हुआ — फ़ाइल या इंटरनेट देखें।","Could not save — check the file or internet.")}};
 const fi=el("input",{type:"file",accept:"audio/*,.m4a,.mp3,.wav,.aac,.ogg",hidden:""});fi.onchange=async()=>{const f=fi.files[0];fi.value="";if(f)put(await f.arrayBuffer())};
 let mr=null;const rb=el("button",{class:"btn o",type:"button",onclick:async()=>{if(mr){mr.stop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder)return alertBox(L("इस फ़ोन में सीधे रिकॉर्ड नहीं हो सकता — फ़ाइल चुनें।","Recording not supported here — choose a file."));
  let sm;try{sm=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch(e){return alertBox(L("माइक की अनुमति नहीं मिली।","Microphone permission denied."))}
  const ch=[];mr=new MediaRecorder(sm);mr.ondataavailable=e=>e.data&&e.data.size&&ch.push(e.data);let left=20;const tick=setInterval(()=>{left--;rb.textContent=L("⏺ रिकॉर्ड हो रहा है… ","⏺ Recording… ")+left+L(" (रोकें)"," (stop)");if(left<=0&&mr)mr.stop()},1000);
  mr.onstop=async()=>{clearInterval(tick);sm.getTracks().forEach(t=>t.stop());mr=null;rb.textContent=L("🎙️ अभी रिकॉर्ड करें (20 सेकंड)","🎙️ Record now (20 s)");put(await new Blob(ch,{type:ch[0]&&ch[0].type||"audio/mp4"}).arrayBuffer())};
  mr.start();rb.textContent=L("⏺ रिकॉर्ड हो रहा है… 20 (रोकें)","⏺ Recording… 20 (stop)")}},L("🎙️ अभी रिकॉर्ड करें (20 सेकंड)","🎙️ Record now (20 s)"));
 return el("div",{class:"card"},el("h3",{style:"margin-top:0"},"🪕 ",L("असली तानपुरा की आवाज़","Real tanpura sound")),
  el("p",{class:"sample"},L("मंदिर के असली तानपुरा (या इलेक्ट्रॉनिक तानपुरा) को शांत कमरे में 15–20 सेकंड रिकॉर्ड करें — सिर्फ़ तानपुरा, कोई बात या गाना नहीं। ऐप उसी असली आवाज़ को सभी 12 सुर में बजाएगा, सबके फ़ोन में।","Record the temple's real (or electronic) tanpura for 15–20 seconds in a quiet room — only the tanpura. The app will play that real sound in all 12 keys for everyone.")),
  TPR?el("p",{class:"note",style:"margin:6px 0"},L("✓ असली तानपुरा लगा है — रिकॉर्डिंग का सा: ","✓ Real tanpura set — recording Sa: ")+TPK[TPR.k][0]):null,
  el("label",null,L("रिकॉर्डिंग में तानपुरा किस सुर (सा) में मिला है?","Which key (Sa) is the recorded tanpura tuned to?")),ks,
  el("div",{style:"display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"},rb,el("button",{class:"btn o",type:"button",onclick:()=>fi.click()},L("📁 फ़ाइल चुनें","📁 Choose file")),fi),st,
  TPR?confirmBtn(L("रिकॉर्डिंग हटाएँ (बनी हुई आवाज़ पर लौटें)","Remove recording"),async()=>{await db.doc("config/tanpura").delete();alertBox(L("रिकॉर्डिंग हटा दी।","Recording removed."))}):null)}
async function tpToggle(){if(TP.on){TP.on=false;clearInterval(TP.timer);tpFadeLive(.3);TP.key="";TP.g.gain.setTargetAtTime(0,TP.ctx.currentTime,.2);tpPaint();return}
 const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return alertBox(L("इस फ़ोन में तानपुरा नहीं चल सकता।","Tanpura cannot play on this phone."));
 if(!TP.ctx){try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}TP.ctx=new AC();const x=TP.ctx,cp=x.createDynamicsCompressor(),lp=x.createBiquadFilter(),cv=x.createConvolver(),wet=x.createGain(),rl=Math.round(x.sampleRate*2.4),ir=x.createBuffer(2,rl,x.sampleRate);for(let ch=0;ch<2;ch++){const q=ir.getChannelData(ch);for(let i=0;i<rl;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/rl,3.2)}cv.buffer=ir;wet.gain.value=.22;lp.type="lowpass";lp.frequency.value=6500;cp.threshold.value=-14;cp.ratio.value=2.5;TP.g=x.createGain();TP.g.connect(lp);lp.connect(cp);lp.connect(cv);cv.connect(wet);wet.connect(cp);cp.connect(x.destination)}
 try{await TP.ctx.resume()}catch(e){}TP.g.gain.cancelScheduledValues(0);TP.g.gain.setValueAtTime(TPS.v*.55,TP.ctx.currentTime);TP.on=true;TP.next=TP.ctx.currentTime+.08;TP.step=0;tpTick();TP.timer=setInterval(tpTick,250);tpPaint()}
const TPIC='<circle cx="12" cy="1.6" r=".9" fill="currentColor" stroke="none"/><path d="M10.9 2.6h2.2l.5 11h-3.2z" fill="currentColor" fill-opacity=".15" stroke-width="1.1"/><path d="M10.9 4H9M10.9 6.6H9M13.2 5.3h1.9M13.3 7.9h1.9" stroke-width="1.3"/><path d="M10.4 13.4C7.4 14 5.8 15.9 5.8 18.1c0 2.7 2.8 4.5 6.2 4.5s6.2-1.8 6.2-4.5c0-2.2-1.6-4.1-4.6-4.7z" fill="currentColor" fill-opacity=".15" stroke-width="1.2"/><path d="M11.5 3.4v16.4M12.5 3.4v16.4" stroke-width=".55"/><path d="M10 20h4" stroke-width="1.4"/>',
LGIC='<path d="M3.2 2.6h9.6a1.6 1.6 0 0 1 1.6 1.6v6.4a1.6 1.6 0 0 1-1.6 1.6H8l-3 2.6v-2.6H3.2a1.6 1.6 0 0 1-1.6-1.6V4.2a1.6 1.6 0 0 1 1.6-1.6z" fill="currentColor" stroke="none"/><text x="8" y="10.4" text-anchor="middle" font-size="7.4" font-weight="800" fill="#fff" stroke="none" font-family="Noto Sans Devanagari,Hind,sans-serif">अ</text><path d="M11.2 9.4h9.6a1.6 1.6 0 0 1 1.6 1.6v6.4a1.6 1.6 0 0 1-1.6 1.6H19v2.6l-3-2.6h-4.8a1.6 1.6 0 0 1-1.6-1.6V11a1.6 1.6 0 0 1 1.6-1.6z" fill="var(--card,#fff)" stroke-width="1.4"/><text x="16" y="17.2" text-anchor="middle" font-size="7.6" font-weight="800" fill="currentColor" stroke="none" font-family="sans-serif">A</text>';
function tpBtn(){const b=el("button",{class:"rdbtn tpb",type:"button","aria-label":L("तानपुरा","Tanpura"),onclick:e=>{e.stopPropagation();tpSheet()}},svgI(TPIC));tpBtns.add(b);setTimeout(tpPaint,0);return el("span",{class:"rdw"},b,el("span",{class:"rdl",onclick:e=>{e.stopPropagation();b.click()}},L("तानपुरा","Tanpura")))}
function tpSheet(){document.querySelectorAll(".tpsheet").forEach(x=>x.remove());const sh=el("div",{class:"tpsheet",onclick:e=>{if(e.target===sh)sh.remove()}});
 const draw=()=>sh.replaceChildren(el("div",{class:"tpbox",role:"dialog","aria-label":L("तानपुरा","Tanpura")},
  el("div",{class:"tph"},el("b",null,svgI(TPIC)," ",L("तानपुरा","Tanpura")),el("button",{class:"tpx",type:"button","aria-label":L("बंद करें","Close"),onclick:()=>sh.remove()},"✕")),
  el("button",{class:"tpgo"+(TP.on?" on":""),type:"button",onclick:async e=>{if(!TP.on&&!TP.key){e.target.textContent=L("⏳ तानपुरा तैयार हो रहा है…","⏳ Preparing tanpura…");await new Promise(r=>setTimeout(r,40))}await tpToggle();draw()}},TP.on?L("■ तानपुरा बंद करें","■ Stop tanpura"):L("▶ तानपुरा चालू करें","▶ Start tanpura")),
  el("div",{class:"tpl"},L("स्केल (सा) चुनें","Choose the scale (Sa)")),
  el("div",{class:"tpkeys"},TPK.map((k,i)=>el("button",{type:"button",class:"tpk "+(k[2]?"blk":"wht")+(TPS.k===i?" sel":""),onclick:async()=>{tpSet({k:i});draw();if(TP.on){await new Promise(r=>setTimeout(r,20));tpTick()}}},el("b",null,k[0]),el("small",null,k[1])))),
  el("div",{class:"tpl"},L("पहला तार","First string")),
  el("div",{class:"tpstr"},[["P","प","पंचम"],["M","म","मध्यम"],["N","नि","निषाद"]].map(([v,a,t])=>el("button",{type:"button",class:TPS.s===v?"sel":"",onclick:()=>{tpSet({s:v});draw()}},el("b",null,a),el("small",null,t)))),
  el("div",{class:"tpl"},L("आवाज़","Volume")),(()=>{const r=el("input",{type:"range",min:"0",max:"100",value:String(Math.round(TPS.v*100)),class:"tpvol","aria-label":L("आवाज़","Volume")});r.oninput=()=>tpSet({v:r.value/100});return r})(),
  TPR?el("p",{class:"tpn",style:"color:var(--acc);font-weight:700"},L("🪕 मंदिर के असली तानपुरा की रिकॉर्डिंग बज रही है।","🪕 Playing the temple's real tanpura recording.")):null,el("p",{class:"tpn"},L("तानपुरा चलते हुए भजन पढ़ते रहें। फ़ोन की स्क्रीन बंद होने पर तानपुरा रुक जाता है।","Keep reading while the tanpura plays. It stops when the phone screen turns off."))));
 draw();document.body.append(sh)}
const trPrompt={ro:"Write the same words of this Hindi bhajan in simple Roman (English) letters so that people who cannot read Devanagari can sing it. Do not translate.",
 en:"Translate this Hindi bhajan into simple, faithful English, line by line, so people understand its meaning.",
 gu:"Write the same words of this Hindi bhajan in Gujarati script (transliteration, NOT translation), so Gujarati readers can sing it."};
// किस लिपि में लिखा है: देवनागरी, गुजराती (या दूसरी भारतीय) या इंग्लिश अक्षर
const scrOf=t=>{t=String(t||"");const D=(t.match(/[\u0900-\u097F]/g)||[]).length,I=(t.match(/[\u0980-\u0B7F]/g)||[]).length,R=(t.match(/[A-Za-z]/g)||[]).length;return R>(D+I)*1.5&&R>3?"latin":I>D?"ind":"deva"};
const LTM={};
// इंग्लिश अक्षरों (Hinglish) को देवनागरी में — Google Input Tools से, शब्द-शब्द
async function latDeva(t){const ws=[...new Set(String(t).match(/[A-Za-z]+/g)||[])].filter(w=>!(w.toLowerCase() in LTM));let i=0;
 const one=async()=>{while(i<ws.length){const w=ws[i++];const r=await fetch("https://inputtools.google.com/request?text="+encodeURIComponent(w)+"&itc=hi-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8");if(!r.ok)throw{};const j=await r.json();const c=j&&j[0]==="SUCCESS"&&j[1]&&j[1][0]&&j[1][0][1]&&j[1][0][1][0];if(!c)throw{};LTM[w.toLowerCase()]=c}};
 await Promise.all(Array.from({length:Math.min(6,ws.length)},one));return String(t).replace(/[A-Za-z]+/g,w=>LTM[w.toLowerCase()]||w)}
async function devaOf(b){if(scrOf(b.title+"\n"+b.text)!=="latin")return {title:toDeva(b.title),text:toDeva(b.text)};
 if(b.tr&&b.tr.hi&&b.tr.at===b.at)return b.tr.hi;
 let r;try{r={title:await latDeva(b.title),text:await latDeva(b.text)}}catch(e){try{r={title:(await gt(b.title,"en","hi")).trim()||b.title,text:normT(await gt(b.text,"en","hi"))}}catch(e2){throw{user:L("इंग्लिश अक्षरों वाला भजन अभी हिंदी अक्षरों में नहीं बदल पाया — इंटरनेट देखें, फिर दोबारा दबाएँ।","Could not convert to Hindi letters — check the internet and try again.")}}}
 if(db&&!b.nitya){try{await db.doc("bhajans/"+b.id).set({...strip(b),tr:{...((b.tr&&b.tr.at===b.at)?b.tr:{}),at:b.at,hi:r}})}catch(e){}}return r}
const needsConv=b=>scrOf(b.title+"\n"+b.text)!=="deva";
async function translated(b,l){const key=b.id+l+(b.at||"");if(trMem[key])return trMem[key];
 if(l==="hi"||l==="gu"||l==="ro"||INDIC[l]){const s=scrOf(b.title+"\n"+b.text);if(l==="ro"&&s==="latin")return trMem[key]={title:b.title,text:b.text};
  const d=s==="deva"?{title:b.title,text:b.text}:await devaOf(b);
  return trMem[key]=l==="hi"?d:l==="gu"?{title:toGu(d.title),text:toGu(d.text)}:INDIC[l]?{title:toScript(d.title,l),text:toScript(d.text,l)}:{title:toRoman(d.title),text:toRoman(d.text)}}
 if(b.tr&&b.tr[l]&&b.tr.at===b.at)return trMem[key]=b.tr[l];
 let r;try{r={title:(await gt(b.title,"hi","en")).trim()||b.title,text:normT(await gt(b.text,"hi","en"))}}catch(e){throw{user:"English अर्थ अभी नहीं मिल पाया — इंटरनेट देखें, फिर दोबारा दबाएँ।"}}
 if(!r.text)throw{};trMem[key]=r;
 if(db&&!b.nitya){try{await db.doc("bhajans/"+b.id).set({...strip(b),tr:{...((b.tr&&b.tr.at===b.at)?b.tr:{}),at:b.at,[l]:r}})}catch(e){}}
 return r}
const strip=b=>{const o={...b};delete o.id;return o};


// ── अपने आप सरकना (LIVE भजन) — धीमा; छूते ही रुकता है ──
function autoScroll(getSc){let run=false,raf=0,last=0,acc=0,tm=0,spd=8;try{spd=Math.max(3,Math.min(40,+localStorage.getItem("ehmccAsp")||8))}catch(e){}
 const pb=el("button",{class:"aspb",type:"button"}),sl=el("button",{class:"aspb s",type:"button","aria-label":L("धीमा","Slower")},"−"),fa=el("button",{class:"aspb s",type:"button","aria-label":L("तेज़","Faster")},"+");
 const box=el("div",{class:"asp",hidden:""},pb,sl,fa);
 const paint=()=>{box.classList.toggle("on",run);pb.textContent=run?L("⏸ अपने आप सरक रहा है","⏸ Auto-scrolling"):L("▶ अपने आप सरकाएँ","▶ Auto-scroll")};
 const step=t=>{if(!run)return;if(!box.isConnected){stop();return}const sc=getSc();const dt=last?Math.min(100,t-last):16;last=t;acc+=spd*dt/1000;
  if(acc>=1){const n=Math.floor(acc);acc-=n;const b0=sc.scrollTop;sc.scrollTop=b0+n;if(sc.scrollTop<=b0&&sc.scrollTop+sc.clientHeight>=sc.scrollHeight-2){run=false;paint();return}}raf=requestAnimationFrame(step)};
 const play=()=>{clearTimeout(tm);if(run)return;run=true;last=0;acc=0;raf=requestAnimationFrame(step);paint()};
 const pause=()=>{clearTimeout(tm);run=false;cancelAnimationFrame(raf);paint()};
 const stop=()=>{pause();box.hidden=true};
 const setS=f=>{spd=Math.max(3,Math.min(40,spd*f));try{localStorage.setItem("ehmccAsp",spd)}catch(e){}pb.textContent=L("गति ","Speed ")+Math.round(spd);setTimeout(paint,900)};
 pb.onclick=e=>{e.stopPropagation();run?pause():play()};sl.onclick=e=>{e.stopPropagation();setS(.75)};fa.onclick=e=>{e.stopPropagation();setS(1.33)};
 const hand=e=>{if(run&&!box.contains(e.target))pause()};
 const api={el:box,id:null,arm(d){box.hidden=false;pause();tm=setTimeout(play,d||4000)},stop,pause,
  attach(t){["touchstart","wheel","mousedown","keydown"].forEach(k=>t.addEventListener(k,hand,{passive:true}));return api}};return api}
const wAS=autoScroll(()=>document.scrollingElement||document.documentElement).attach(window);
// ── सुर और ताल ──
const TAALS=["कहरवा","दादरा","रूपक","दीपचंदी","भजनी ठेका","तीनताल","झपताल","एकताल","खेमटा","चाचर"];
const surOk=b=>Number.isInteger(b&&b.sur)&&b.sur>=0&&b.sur<12;
const taalOf=b=>b&&typeof b.taal==="string"?b.taal.slice(0,24):"";
const RAAGS=["यमन","भैरवी","काफ़ी","खमाज","भूपाली","दुर्गा","बिलावल","पीलू","देस","बागेश्री","मालकौंस","भीमपलासी","आसावरी","तिलक कामोद","पहाड़ी","शिवरंजनी","मांड","सारंग","केदार","भैरव","कलावती","जोगिया"];
const raagOf=b=>b&&typeof b.raag==="string"?b.raag.slice(0,24):"";
// हर भजन पर तीन छोटे डिब्बे: सुर · ताल · राग (खाली हो तो "—"); भजन का मालिक/आयोजक वहीं से लिख सकते हैं
function stLine(b,ed){const hs=surOk(b),tl=taalOf(b),rg=raagOf(b),k=hs?TPK[b.sur]:null,em=L("—","—");
 const box=(ic,lb,v,on)=>el(on?"button":"div",{class:"stc"+(v?"":" emp"),...(on?{type:"button",onclick:on}:{})},el("small",null,ic+" "+lb),el("b",null,v||em));
 return el("div",{class:"stl"},
  box("🎵",L("सुर","Key"),hs?k[0]+" · "+k[1]:"",hs?e=>{e.stopPropagation();tpSet({k:b.sur});alertBox(L("तानपुरा अब इस सुर में बजेगा: ","Tanpura set to: ")+k[0]+" ("+k[1]+")")}:null),
  box("🥁",L("ताल","Taal"),tl,null),box("🎼",L("राग","Raag"),rg,null),
  ed?el("button",{type:"button",class:"stedb",onclick:e=>{e.stopPropagation();stSheet(b,ed)}},hs||tl||rg?L("✎ बदलें","✎ Change"):L("✎ लिखें","✎ Add")):null)}
function stFields(b){const opt=(v,t,sel)=>el("option",{value:v,selected:sel?"":null},t),nk=L("— पता नहीं —","— not known —");
 const sv=el("select",{class:"dinp"},opt("",nk),...TPK.map((k,i)=>opt(String(i),k[0]+" — "+k[1],surOk(b)&&b.sur===i))),
 tv=el("select",{class:"dinp"},opt("",nk),...TAALS.map(t=>opt(t,t,taalOf(b)===t))),
 rv=el("select",{class:"dinp"},opt("",nk),...RAAGS.map(t=>opt(t,t,raagOf(b)===t)),...(raagOf(b)&&!RAAGS.includes(raagOf(b))?[opt(raagOf(b),raagOf(b),true)]:[]));
 return {el:el("div",{class:"stedit"},el("div",null,el("label",null,"🎵 ",L("सुर (सा किस काड़ी पर)","Key (Sa)")),sv),el("div",null,el("label",null,"🥁 ",L("ताल","Taal")),tv),el("div",null,el("label",null,"🎼 ",L("राग","Raag")),rv)),
  val:()=>({sur:sv.value===""?null:+sv.value,taal:tv.value||null,raag:rv.value||null})}}
const stEdit=stFields;
function stSheet(b,done){document.querySelectorAll(".tpsheet").forEach(x=>x.remove());const f=stFields(b),msg=el("p",{class:"sample",role:"status"});
 const sh=el("div",{class:"tpsheet",onclick:e=>{if(e.target===sh)sh.remove()}},el("div",{class:"tpbox",role:"dialog","aria-label":L("सुर, ताल, राग","Key, taal, raag")},
  el("div",{class:"tph"},el("b",null,"🎵 ",L("सुर · ताल · राग","Key · Taal · Raag")),el("button",{class:"tpx",type:"button","aria-label":L("बंद करें","Close"),onclick:()=>sh.remove()},"✕")),
  el("p",{class:"sample",style:"margin:0 2px 6px"},b.title),f.el,msg,
  el("button",{class:"tpgo",type:"button",onclick:async e=>{e.target.disabled=true;try{await save("bhajans",b.id,{...strip(b),...f.val()});sh.remove();alertBox(L("✓ सेव हो गया","✓ Saved"));done&&done()}catch(x){e.target.disabled=false;msg.textContent=L("सेव नहीं हुआ — इंटरनेट देखें, फिर दोबारा दबाएँ।","Not saved — check the internet and try again.")}}},L("सेव करें","Save"))));
 document.body.append(sh)}
// ── नाम जप और 108 हनुमान चालीसा पाठ ──
const HC={k:"hc2027",d:"2027-01-01",t:"108 हनुमान चालीसा पाठ",te:"108 Hanuman Chalisa recitations"};
const HSL=[["मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम्।\nवातात्मजं वानरयूथमुख्यं श्रीरामदूतं शरणं प्रपद्ये॥","मन जैसे वेगवान, बुद्धिमानों में श्रेष्ठ, श्रीराम के दूत हनुमान जी की मैं शरण लेता हूँ।"],
 ["बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार।\nबल बुधि बिद्या देहु मोहिं, हरहु कलेस बिकार॥","हे पवनपुत्र, मुझे बल, बुद्धि और विद्या दीजिए, मेरे दुःख और दोष दूर कीजिए।"],
 ["संकट कटै मिटै सब पीरा।\nजो सुमिरै हनुमत बलबीरा॥","जो बलवीर हनुमान जी का स्मरण करता है, उसके सब संकट और पीड़ा मिट जाते हैं।"],
 ["अतुलितबलधामं हेमशैलाभदेहं दनुजवनकृशानुं ज्ञानिनामग्रगण्यम्।\nसकलगुणनिधानं वानराणामधीशं रघुपतिप्रियभक्तं वातजातं नमामि॥","अतुलित बल के धाम, ज्ञानियों में अग्रणी, रघुपति के प्रिय भक्त पवनपुत्र को नमन।"],
 ["पवन तनय संकट हरन, मंगल मूरति रूप।\nराम लखन सीता सहित, हृदय बसहु सुर भूप॥","हे संकट हरने वाले मंगलमूर्ति, राम, लखन और सीता सहित मेरे हृदय में बसिए।"]];
const HANSVG='<svg viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="hsun" cx=".5" cy=".45"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".55" stop-color="#ffb23e"/><stop offset="1" stop-color="#e8641c"/></radialGradient><linearGradient id="hgd" x1="0" x2="1"><stop offset="0" stop-color="#a8741a"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#a8741a"/></linearGradient></defs><circle cx="60" cy="60" r="56" fill="url(#hsun)"/><g stroke="#fff6" stroke-width="2">'+Array.from({length:24},(_,i)=>{const a=i*Math.PI/12;return '<line x1="'+(60+40*Math.cos(a)).toFixed(1)+'" y1="'+(60+40*Math.sin(a)).toFixed(1)+'" x2="'+(60+54*Math.cos(a)).toFixed(1)+'" y2="'+(60+54*Math.sin(a)).toFixed(1)+'"/>'}).join("")+'</g><g transform="rotate(-28 60 60)"><rect x="57" y="34" width="6" height="58" rx="3" fill="url(#hgd)" stroke="#7a4a0a" stroke-width="1"/><circle cx="60" cy="32" r="17" fill="url(#hgd)" stroke="#7a4a0a" stroke-width="1.4"/><path d="M45 32h30M47 25h26M47 39h26" stroke="#9a6610" stroke-width="1.6"/><circle cx="60" cy="13" r="4" fill="url(#hgd)" stroke="#7a4a0a"/><circle cx="60" cy="95" r="5" fill="url(#hgd)" stroke="#7a4a0a"/></g><text x="60" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#7a1020" font-family="Hind,Noto Sans Devanagari,sans-serif">श्री राम</text></svg>';
let JAP={};try{JAP=JSON.parse(localStorage.getItem("ehmccJap")||"{}")||{}}catch(e){}
const japN=k=>Math.max(0,parseInt(JAP[k],10)||0);
let japT=0;function japSet(k,n){JAP[k]=Math.max(0,n);try{localStorage.setItem("ehmccJap",JSON.stringify(JAP))}catch(e){}
 if(k!==HC.k)return;const me=myMember()||myMember(true);if(!me||!db)return;clearTimeout(japT);japT=setTimeout(()=>{db.doc("members/"+me.id).update({["jap."+HC.k]:japN(HC.k)}).catch(()=>{})},1500)}
function hcTotal(){const me=myMember()||myMember(true);let t=0;members.forEach(m=>{if(me&&m.id===me.id)return;const v=m.jap&&m.jap[HC.k];if(Number.isInteger(v)&&v>0&&v<10000)t+=v});return t+japN(HC.k)}
const hcSoon=()=>{const t=dayISO();return t<=HC.d&&new Date(HC.d+"T00:00")-new Date(t+"T00:00")<=40*864e5};
function japCard(){const soon=hcSoon();return pill("japp",el("span",{class:"japi"},(()=>{const d=el("span");d.innerHTML=HANSVG;return d.firstChild})()),soon?L("🙏 1 जनवरी — 108 हनुमान चालीसा पाठ","🙏 1 January — 108 Hanuman Chalisa"):L("नाम जप माला · हनुमान चालीसा गिनती","Naam jap mala · Chalisa counter"),soon?L("आपने किए: ","You did: ")+japN(HC.k)+L(" · सबके मिलाकर: "," · Everyone: ")+hcTotal()+" / 108":L("108 मनकों की माला — छूकर गिनें","108-bead mala — tap to count"),()=>go("jap"))}
let japNode=null,japMode="hc",japSl=0,japSlT=0;
function japPage(){const mk=()=>{const box=el("div",{class:"japw"});
  const himg=dimg.hanuman?el("img",{class:"hjimg",src:dimg.hanuman,alt:L("श्री हनुमान जी","Shri Hanuman ji")}):(()=>{const d=el("div",{class:"hjimg svg"});d.innerHTML=HANSVG;return d})();
  const sl=el("div",{class:"hsl"}),put=()=>{const [a,b]=HSL[japSl%HSL.length];sl.classList.remove("in");void sl.offsetWidth;sl.replaceChildren(el("p",{class:"hsl1"},a),el("p",{class:"hsl2"},b));sl.classList.add("in")};
  put();clearInterval(japSlT);japSlT=setInterval(()=>{if(!box.isConnected){clearInterval(japSlT);return}japSl++;put()},9000);
  const ev=el("div",{class:"hcev"}),tot=el("b"),bar=el("i"),drawEv=()=>{const t=hcTotal();tot.textContent=t+" / 108";bar.style.width=Math.min(100,t/108*100)+"%"};
  ev.append(el("div",{class:"hct"},"📿 ",L(HC.t,HC.te)),el("small",null,new Date(HC.d+"T12:00").toLocaleDateString(ui==="en"?"en-GB":"hi-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+L(" · मंदिर में सामूहिक पाठ"," · together at the mandir")),el("div",{class:"hcbar"},bar),el("div",{class:"hcs"},L("सबके मिलाकर पाठ: ","All recitations together: "),tot));
  const tabs=el("div",{class:"chips japtab"}),cnt=el("div",{class:"japc"}),ring=el("div",{class:"jring"}),num=el("b",{class:"jnum"}),sub=el("small",{class:"jsub"}),tap=el("button",{class:"jtap",type:"button"});
  const beads=(()=>{let h='<svg viewBox="0 0 200 200">';for(let i=0;i<108;i++){const a=-Math.PI/2+i*2*Math.PI/108;h+='<circle cx="'+(100+90*Math.cos(a)).toFixed(2)+'" cy="'+(100+90*Math.sin(a)).toFixed(2)+'" r="'+(i===0?3.6:2.6)+'"/>'}return h+'</svg>'})();ring.innerHTML=beads;
  const key=()=>japMode==="hc"?HC.k:"nam";
  const draw=()=>{const n=japN(key()),c=n%108,done=n>0&&c===0;ring.querySelectorAll("circle").forEach((x,i)=>x.classList.toggle("on",done||i<c));
   if(japMode==="hc"){num.textContent=n;sub.textContent=L("आपके चालीसा पाठ","Your Chalisa recitations");tap.replaceChildren(el("span",null,"🙏"),el("span",null,L("एक पाठ पूरा","One done")),el("small",null,"+1"))}
   else{num.textContent=c||(n?108:0);sub.textContent=L("माला: ","Malas: ")+Math.floor(n/108)+L(" पूरी · कुल जप: "," done · total: ")+n;tap.replaceChildren(el("span",{class:"jnam"},"राम"),el("small",null,L("छूकर जप करें","Tap to chant")))}
   tabs.querySelectorAll("button").forEach(b=>b.classList.toggle("sel",b.dataset.m===japMode));drawEv()};
  tap.onclick=()=>{const k=key(),n=japN(k)+1;japSet(k,n);try{navigator.vibrate&&navigator.vibrate(n%108===0?[60,60,120]:12)}catch(e){}if(n%108===0){chime();alertBox(japMode==="hc"?L("🙏 108 पाठ पूरे! जय हनुमान","🙏 108 recitations complete! Jai Hanuman"):L("🙏 एक माला पूरी! जय श्री राम","🙏 One mala complete! Jai Shri Ram"))}tap.classList.remove("pop");void tap.offsetWidth;tap.classList.add("pop");draw()};
  const minus=el("button",{class:"btn o sm",onclick:()=>{const k=key();japSet(k,japN(k)-1);draw()}},L("− एक कम करें","− Undo one"));
  const rst=confirmBtn(L("शून्य करें","Reset to zero"),async()=>{japSet(key(),0);draw()});
  tabs.append(...[["hc",L("📿 हनुमान चालीसा पाठ","📿 Hanuman Chalisa")],["nam",L("🪷 नाम जप माला","🪷 Naam jap mala")]].map(([m,t])=>el("button",{class:"chip","data-m":m,onclick:()=>{japMode=m;draw()}},t)));
  cnt.append(ring,el("div",{class:"jmid"},tap),el("div",{class:"jinfo"},num,sub));
  const chal=el("button",{class:"btn o",onclick:()=>{const b=NIT.find(x=>/हनुमान चालीसा/.test(x.title));if(b)sing(b.id);else{loadNit();go("nitya")}}},"📖 ",L("हनुमान चालीसा खोलें","Open Hanuman Chalisa"));
  const me=myMember()||myMember(true);
  box.append(el("div",{class:"hjtop"},himg,sl),ev,tabs,cnt,el("div",{class:"row",style:"justify-content:center;gap:8px;flex-wrap:wrap"},minus,rst,chal),
   el("p",{class:"note",style:"text-align:center"},me?L("आपकी गिनती अपने आप सबके कुल में जुड़ती रहती है।","Your count is added to everyone's total automatically."):L("आपकी गिनती इसी फ़ोन में रहती है। सबके कुल में जोड़ने के लिए अपनी प्रोफ़ाइल से खोलें।","Your count stays on this phone. Open with your profile to add it to the total.")));
  box._draw=draw;draw();return box};
 if(!japNode||!japNode._ok){japNode=mk();japNode._ok=1}else japNode._draw();return japNode}
function shareText(b){const m=byId(members,b.memberId),c=cat(b.cat);return "🙏 "+c.n+L(" — भजन क्र. "," — Bhajan no. ")+b.no+"\n"+b.title+(m?L("\nगायक: ","\nSinger: ")+m.name:"")+"\n\n"+b.text+(LINK?"\n\n"+LINK:"")}
function progText(){return "🙏 "+L("आज के भजन","Today's bhajans")+" — EHMCC\n\n"+todayIds().map((id,i)=>{const b=byId(bhajans,id);if(!b)return"";const m=byId(members,b.memberId);return (i+1)+". "+(m?m.name+" — ":"")+tag(b)+" · "+b.title}).filter(Boolean).join("\n")+(LINK?"\n\n"+LINK:"")}

function liveCard(){return null;const lb=live&&byId(bhajans,live),lm=lb&&byId(members,lb.memberId);if(!lb)return null;
 return el("button",{class:"card row live item",onclick:()=>sing(lb.id,todayIds())},avatar(lm),el("div",{style:"flex:1"},el("small",null,"अभी गाया जा रहा है"),el("b",null,(lm?lm.name+" — ":"")+tag(lb)),el("div",null,lb.title)),noBox(lb))}

const dimg={};
function dstyle(c){const i=dimg[c.k];return i?"background:linear-gradient(180deg,#0000 35%,"+c.c+"ee 82%),url("+i+") center 18%/cover,"+c.c+";min-height:150px;justify-content:flex-end;text-shadow:0 1px 4px #000a":"background:"+c.c}
function pill(cls,icon,title,sub,onclick,right){return el(onclick?"button":"div",{class:"pill "+(cls||""),onclick},icon,el("span",{class:"pt"},el("b",null,title),sub?el("small",null,sub):null),right===undefined?el("span",{class:"pr"},"›"):right)}
// त्योहार के हिसाब से भजन सुझाव — dates as Drik Panchang rules give them for Edinburgh (UK time): tithi at local sunrise/noon/evening/midnight, Lahiri, worked out in advance for 2026–2036
const FDAT="2026:0114 0123 0215 0302 0319 0326 0401 0729 0903 0914 1011 1020 1108 1220|2027:0114 0211 0306 0321 0407 0414 0420 0718 0824 0903 0930 1009 1028 1209|2028:0114 0131 0223 0310 0326 0403 0409 0706 0812 0823 0919 0927 1017 1127|2029:0114 0119 0211 0228 0414 0422 0428 0725 0831 0911 1008 1016 1105 1216|2030:0114 0207 0302 0319 0403 0412 0418 0715 0820 0901 0928 1005 1026 1205|2031:0114 0127 0219 0308 0323 0401 0407 0704 0809 0920 1017 1025 1114 1224|2032:0114 0215 0309 0326 0410 0418 0425 0722 0827 0908 1005 1013 1102 1212|2033:0114 0204 0227 0315 0331 0407 0414 0712 0816 0828 0924 1003 1022 1202|2034:0114 0124 0217 0304 0321 0328 0403 0731 0905 0916 1013 1022 1110 1221|2035:0114 0212 0307 0323 0409 0416 0422 0720 0825 0905 1002 1011 1030 1211|2036:0114 0202 0225 0311 0328 0404 0410 0708 0814 0824 0920 0929 1018 1129";
const FKEYS=["makar","vasant","shivratri","holi","chnav","ramnav","hanuman","guru","janm","ganesh","nav","dussehra","diwali","gita"];
const FINFO={makar:["मकर संक्रांति","Makar Sankranti","☀️",1,[],/सूर्य|संक्रां|सक्रां|उत्तराय|पतंग|surya|sankrant/],
 vasant:["वसंत पंचमी","Vasant Panchami","🌼",1,["saraswati"],/सरस्वती|शारद|वीणा|वसंत|बसंत|हंसवाहिनी|saraswat|sharad/],
 shivratri:["महाशिवरात्रि","Maha Shivratri","🔱",1,["shivratri","shiv"],/शिव|शंकर|भोले|भोला|महादेव|लिङ्ग|लिंग|रुद्र|कैलाश|नीलकंठ|डमरू|गंगाधर|shiv|shankar|bhole|mahadev/],
 holi:["होली","Holi","🎨",1,[],/होली|होरी|फाग|फागुन|रंग|गुलाल|अबीर|पिचकारी|holi|rang/],
 chnav:["चैत्र नवरात्रि","Chaitra Navratri","🪔",9,["mata"],/माँ|मां|माता|मैया|मइया|दुर्गा|अम्बे|अंबे|अम्बा|अंबा|जगदम्ब|जगदंब|भवानी|काली|शेरावाली|ज्योतावाली|नवरात|गरबा|durga|ambe|mata|maiya|garba/],
 ramnav:["राम नवमी","Ram Navami","🏹",1,["ram"],/राम|रघु|सीता|अवध|कौशल्या|दशरथ|ram|raghu|sita/],
 hanuman:["हनुमान जयंती","Hanuman Jayanti","🚩",1,["hanuman"],/हनुमा|बजरंग|पवन|अंजनी|महावीर|मारुति|केसरी|hanuman|bajrang/],
 guru:["गुरु पूर्णिमा","Guru Purnima","🙏",1,[],/गुरु|गुरू|सद्गुरु|सतगुरु|व्यास|guru/],
 janm:["जन्माष्टमी","Janmashtami","🦚",1,["janmashtami","krishna"],/कृष्ण|श्याम|कान्हा|कान्ह|कन्हैया|गोविन्द|गोविंद|गोपाल|मोहन|नंद|नन्द|मुरली|राधे|राधा|यशोदा|बांके|बाँके|माखन|ब्रज|वृंदावन|श्रीनाथ|ठाकोर|krishna|shyam|kanha|govind|gopal|radhe/],
 ganesh:["गणेश चतुर्थी","Ganesh Chaturthi","🐘",1,["ganesh"],/गणेश|गणपति|गणराज|गजानन|विनायक|लम्बोदर|लंबोदर|एकदंत|सिद्धिविनायक|मोरया|ganesh|ganpati|gajanan|vinayak/],
 nav:["शारदीय नवरात्रि","Sharad Navratri","🪔",9,["mata"],/माँ|मां|माता|मैया|मइया|दुर्गा|अम्बे|अंबे|अम्बा|अंबा|जगदम्ब|जगदंब|भवानी|काली|शेरावाली|ज्योतावाली|नवरात|गरबा|durga|ambe|mata|maiya|garba/],
 dussehra:["दशहरा (विजयादशमी)","Dussehra","🏹",1,["ram"],/राम|रघु|सीता|विजय|अवध|ram|raghu/],
 diwali:["दीपावली","Diwali","🪔",1,["ganesh","ram"],/दीप|दिवाली|दीवाली|लक्ष्मी|लछमी|महालक्ष्मी|अवध|आरती|diwali|deep|laxmi|lakshmi|aarti/],
 gita:["गीता जयंती","Gita Jayanti","📖",1,["krishna"],/गीता|केशव|माधव|कृष्ण|gita|krishna/]};
const FNIT={ramnav:["n_ramstuti"],hanuman:["n_chalisa","n_ashtak","n_sundarkand"],dussehra:["n_ramstuti"],diwali:["n_ramstuti"]};
const FDEST={janm:"janmashtami",shivratri:"shivratri"};
const dOnly=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
function festList(){const out=[];FDAT.split("|").forEach(r=>{const [y,s]=r.split(":");s.split(" ").forEach((md,i)=>{let d=new Date(+y,+md.slice(0,2)-1,+md.slice(2));if(FKEYS[i]==="holi")d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);out.push({k:FKEYS[i],d})})});return out}
let FL=null;
// festivals that are in the next 3 weeks, or going on today (Navratri runs 9 days)
function festNow(now=new Date()){FL=FL||festList();const t=dOnly(now),day=86400000;
 return FL.map(f=>({...f,left:Math.round((f.d-t)/day),len:FINFO[f.k][3]})).filter(f=>f.left<=21&&f.left>-f.len).sort((a,b)=>a.left-b.left).slice(0,2)}
const gu2de=s=>(s||"").replace(/[઀-૿]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x180)).toLowerCase();
function festPicks(f,m){const [,,,,cs,re]=FINFO[f.k],mine=bhajans.filter(b=>b.memberId===m.id);
 const sc=b=>{const t=gu2de(b.title),x=gu2de((b.text||"").slice(0,120));let s=0;if(re.test(t))s=3;else if(re.test(x))s=2;const ci=cs.indexOf(cat(b.cat).k);if(ci>=0)s+=ci===0?2:1.5;return s};
 return mine.map(b=>[b,sc(b)]).filter(x=>x[1]>=2).sort((a,b)=>b[1]-a[1]||(a[0].no||0)-(b[0].no||0)).map(x=>x[0])}
function festWhen(f){const fmt=d=>d.toLocaleDateString(ui==="en"?"en-GB":"hi-IN",{day:"numeric",month:"long"});
 if(f.left<0||(f.left===0&&f.len>1))return L("चल रहा है · दिन ","On now · day ")+(1-f.left)+"/"+f.len;
 if(f.left===0)return L("आज है 🎉","Today 🎉");if(f.left===1)return L("कल है · ","Tomorrow · ")+fmt(f.d);
 return fmt(f.d)+" · "+f.left+L(" दिन बाद"," days to go")}
let hOpen={};const hTog=k=>{hOpen[k]=!hOpen[k];render(true)};
const hArrow=k=>el("span",{class:"pr"},hOpen[k]?"▴":"▾");
function festBody(f,m,one){const [n,e,em]=FINFO[f.k],l=festPicks(f,m),nit=(FNIT[f.k]||[]).filter(id=>NIT.some(x=>x.id===id)),ids=[...l.map(b=>b.id),...nit];
 const row=(id,i)=>{const b=findB(id);return el("button",{class:"fsug",onclick:()=>sing(id,ids)},el("span",{class:"fno"},b.nitya?"ॐ":String(i+1)),el("span",{class:"fti"},b.title),el("span",{class:"pr"},"›"))};
 const more=ids.length>6;const box=el("div",{class:"flist"},ids.slice(0,more?5:ids.length).map(row));
 return el("div",{class:"card fest"},one?null:el("div",{class:"fhd"},el("span",{class:"fem","aria-hidden":"true"},em),el("div",{style:"flex:1"},el("b",null,L(n,e)),el("small",null,festWhen(f)))),
  l.length?null:el("p",{class:"fsub"},L("आपके फ़ोल्डर में इस त्योहार का भजन अभी नहीं है।","You have no bhajan for this festival yet.")),
  box,more&&el("button",{class:"btn o sm",onclick:e=>{box.replaceChildren(...ids.map(row));e.target.remove()}},L("सभी "+ids.length+" देखें","See all "+ids.length)),
  el("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},isTeam()&&!l.length&&el("button",{class:"btn o sm",onclick:()=>go("folder",{id:m.id,add:1})},L("+ भजन जोड़ें","+ Add a bhajan")),
   isTeam()&&FDEST[f.k]&&el("button",{class:"btn o sm",onclick:()=>go("fest",{cat:FDEST[f.k]})},L("उत्सव फ़ोल्डर खोलें","Open festival folder"))))}
function festCard(m){if(!m)return null;const fs=festNow();if(!fs.length)return null;const f=fs[0],[n,e,em]=FINFO[f.k],cnt=festPicks(f,m).length;
 const head=pill("festp"+(hOpen.fest?" open":""),el("span",{class:"fem","aria-hidden":"true"},em),L("शुभ अवसर: ","Festival: ")+L(n,e),festWhen(f)+(cnt?L(" · आपके "+cnt+" भजन"," · "+cnt+" of your bhajans"):""),()=>hTog("fest"),hArrow("fest"));
 return hOpen.fest?[head,...fs.map(x=>festBody(x,m,x===f))]:head}
function festHero(m){const fs=festNow();if(!fs.length)return null;const f=fs[0],[n,e]=FINFO[f.k],cnt=m?festPicks(f,m).length:0,days=Math.max(f.left,0);
 const cd=f.left>0?el("div",{class:"fcd"},el("b",null,String(days)),el("small",null,L("दिन बाकी","days left"))):el("div",{class:"fcd"},el("b",null,"🎉"),el("small",null,f.left===0?L("आज है","Today"):L("चल रहा है","On now")));
 const hero=el("div",{class:"fhero"},el("div",{class:"frow"},el("div",{style:"flex:1;min-width:0"},el("div",{class:"fk"},L("शुभ अवसर","FESTIVAL")),el("h2",null,L(n,e))),cd),
  el("div",{class:"frow",style:"margin-top:6px"},el("div",{class:"fs"},f.d.toLocaleDateString(ui==="en"?"en-GB":"hi-IN",{day:"numeric",month:"long"})+(cnt?L(" · आपके "+cnt+" भजन"," · "+cnt+" of yours"):"")),
   m?el("button",{class:"gbtn",onclick:()=>hTog("fest")},hOpen.fest?L("बंद करें ▴","Close ▴"):L("भजन देखें ›","See bhajans ›")):null));
 return hOpen.fest&&m?[hero,...fs.map(x=>festBody(x,m,x===f))]:hero}
function todayList(tp){if(!tp.length)return null;return el("div",{class:"flist tlist"},tp.map((id,i)=>{const b=byId(bhajans,id);if(!b)return null;const m=byId(members,b.memberId);
 return el("button",{class:"fsug",onclick:()=>sing(id,tp)},el("span",{class:"fno g"},String(i+1)),el("span",{class:"fti"},b.title),m?avatar(m):null)}))}
function nityaCard(){return pill("nit",el("img",{class:"pimg",src:"img/logo-256.jpg",alt:""}),L("मंदिर की नित्य स्तुति","Temple Nitya Stuti"),L("राम स्तुति · चालीसा · अष्टक · सुंदर कांड","Ram Stuti · Chalisa · Ashtak · Sundar Kand"),()=>go("nitya"))}
function nityaCardOld(){return true?el("button",{class:"card row item nit",style:"padding:8px 12px;gap:10px",onclick:()=>go("nitya")},el("img",{class:"nlogo",style:"width:40px;height:40px;margin:0",src:"img/logo-256.jpg",alt:"EHMCC"}),el("div",{style:"flex:1;text-align:start"},el("b",{style:"display:block;font-size:17px"},L("मंदिर की नित्य स्तुति","Temple Nitya Stuti")),
 el("small",{style:"font-size:13px"},L("राम स्तुति · चालीसा · अष्टक · सुंदर कांड","Ram Stuti · Chalisa · Ashtak · Sundar Kand"))),el("span",{style:"font-size:22px"},"›")):null}
function catTile(c){const n=bhajans.filter(b=>cat(b.cat).k===c.k).length;return el("button",{class:"cat"+(dimg[c.k]?" pic":""),style:dstyle(c)+(n?"":";opacity:.55"),onclick:()=>go("all",{cat:c.k})},el("i",{"aria-hidden":"true"},c.g),c.s,el("small",null,n+L(" भजन"," bhajans")))}
function festTile(c){const l=bhajans.filter(b=>b.cat===c.k),n=new Set(l.map(b=>b.memberId)).size;
 return el("button",{class:"cat",style:"background:"+c.c+";min-height:110px",onclick:()=>c.k==="guest"?go("guest"):go("fest",{cat:c.k})},el("i",{"aria-hidden":"true"},c.g),c.n,el("small",null,l.length+L(" भजन · "," bhajans · ")+n+(c.k==="guest"?L(" अतिथि"," guests"):L(" गायक"," singers"))))}
function a4Poster(){const tl=LINK+"#team",gl=LINK+"#guest",wlk=LINK+"#live",mk=(c,ic,h,e,steps,se,url)=>el("div",{class:"a4c",style:"--c:"+c},el("div",{class:"a4q"},qrBox(url)),el("div",{class:"a4t"},el("div",{class:"a4h"},ic+" "+h),el("div",{class:"a4e"},e),el("ol",null,steps.map(x=>el("li",null,x))),el("div",{class:"a4se"},se)));
 const lg=document.querySelector("#logo img"),pg=el("div",{class:"a4p"},el("div",{class:"a4bar"},el("button",{class:"btn",onclick:()=>window.print()},"🖨 ",L("प्रिंट करें / PDF सेव करें","Print / save PDF")),el("button",{class:"btn o",onclick:()=>{pg.remove();document.body.classList.remove("printing")}},"✕ ",L("बंद करें","Close"))),
  el("div",{class:"a4"},el("div",{class:"a4top"},lg&&lg.src?el("img",{src:lg.src,alt:""}):null,el("div",null,el("div",{class:"a4ttl"},"EHMCC भजन टीम"),el("div",{class:"a4sub"},"Edinburgh Hindu Mandir & Cultural Centre"))),
   el("div",{class:"a4lead"},"🙏 अपने फ़ोन के कैमरे से QR कोड स्कैन करें · Scan a QR code with your phone camera"),
   mk("#b5651d","🪔","भक्तजन — LIVE भजन देखें","Devotees — follow the bhajan LIVE",["स्कैन करें — कोई पासवर्ड या प्रोफ़ाइल नहीं","जो भजन अभी गाया जा रहा है, वह आपके फ़ोन पर अपने-आप खुल जाएगा","हिंदी, ગુજરાતી या English में पढ़ें"],"Scan · the bhajan being sung opens on your phone by itself · read in Hindi, Gujarati or English",wlk),
   mk("#4f6b2a","🙏","अतिथि गायक — अपना भजन जोड़ें","Guest singers — add your bhajan",["स्कैन करें — कोई पासवर्ड नहीं","सिर्फ़ अपना नाम लिखें","अपना भजन पेस्ट करें — सबके फ़ोन पर दिखेगा"],"Scan · write your name · paste your bhajan · no password, no profile",gl),
   mk("#8a1c2b","🎤","भजन टीम गायक — अपनी प्रोफ़ाइल बनाएँ","Bhajan team singers — create your profile",["स्कैन करें और टीम पासवर्ड डालें (आयोजक से पूछें)","अपनी फ़ोटो और नाम से प्रोफ़ाइल बनाएँ","अपने भजन जोड़ें और LIVE गाएँ"],"Scan · enter the team password (ask the organiser) · create your profile · add your bhajans",tl),
   el("div",{class:"a4foot"},"जय श्री राम 🙏 · EHMCC भजन टीम")));
 document.querySelectorAll(".a4p").forEach(x=>x.remove());document.body.append(pg);document.body.classList.add("printing");window.scrollTo(0,0)}
function qrBox(url){const qr=el("div",{class:"qr"});if(!window.qrcode&&url.startsWith("https")){qr.textContent="…";loadScript("https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js").then(()=>qr.replaceWith(qrBox(url)),()=>{qr.textContent="QR कोड लोड नहीं हुआ"});return qr}if(window.qrcode&&url.startsWith("https")){const q=qrcode(0,"M");q.addData(url);q.make();qr.innerHTML=q.createSvgTag({cellSize:6,margin:0,scalable:true})}else qr.textContent="QR कोड लोड नहीं हुआ";return qr}
function ptile(m){return el("button",{class:"ptile"+(m.guest?" g":"")+(owns(m)?" me":""),style:"--h:"+hue(m.name),onclick:()=>go("folder",{id:m.id})},avatar(m),el("b",{class:"uc"},m.name))}
function pcard(m){const l=bhajans.filter(b=>b.memberId===m.id).sort((a,b)=>(b.at||0)-(a.at||0));
 const byC=CATS.map(c=>[c,l.filter(b=>cat(b.cat).k===c.k).length]).filter(x=>x[1]);
 return el("div",{class:"pcard"+(m.guest?" g":"")+(owns(m)?" me":"")},
  el("button",{class:"phead",onclick:()=>go("folder",{id:m.id})},avatar(m),el("div",{style:"flex:1"},el("b",{class:"uc"},m.name),el("small",null,l.length+L(" भजन"," bhajans")+(owns(m)?L(" · यह आप हैं"," · this is you"):""))),el("span",{class:"go","aria-hidden":"true"},"›")),
  byC.length?el("div",{class:"chips",style:"padding:8px 0 2px;flex-wrap:wrap"},byC.map(([c,n])=>el("span",{class:"chip sm",style:"background:"+c.c+";border-color:"+c.c+";color:#fff;min-height:30px"},c.s+" · "+n))):null,
  l.slice(0,3).map(b=>el("button",{class:"tline",onclick:()=>sing(b.id)},el("span",{class:"n",style:"color:"+cat(b.cat).c},"♪"),el("b",{class:"uc"},b.title),el("small",{style:"color:var(--mut)"},"#"+(b.no||"")))),
  l.length>3?el("button",{class:"more",onclick:()=>go("folder",{id:m.id})},L("सभी "+l.length+" भजन देखें →","See all "+l.length+" bhajans →")):null,
  !l.length?el("p",{style:"margin:8px 0 0;color:var(--mut)"},L("अभी कोई भजन नहीं जोड़ा।","No bhajans added yet.")):null)}
// organiser-only: ask Claude for app changes (saved in config/devreq; Claude answers in devlog.json)
let devReq=[],devLog={},devSub=null;
function devWatch(){if(!db||devSub)return;devSub=db.doc("config/devreq").onSnapshot(x=>{devReq=(x.exists&&Array.isArray(x.data().items))?x.data().items:[];if(view.p==="dev")render(true)},()=>{});
 fetch("devlog.json?x="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():{}).then(j=>{devLog=j||{};if(view.p==="dev")render(true)}).catch(()=>{})}
async function devSend(t,img){const d=await db.doc("config/devreq").get();let items=(d.exists&&Array.isArray(d.data().items))?d.data().items:[];
 items=[...items,{id:"r"+Date.now(),t:t.slice(0,2000),at:Date.now(),...(img?{img}:{})}].slice(-15).map((x,i,a)=>i<a.length-4?(({img,...r})=>r)(x):x);await db.doc("config/devreq").set({items})}
function devCard(){return pill("devc",svgI(IC.tool),L("बदलाव बताएँ (सिर्फ़ आयोजक)","Ask for a change (organiser only)"),L("बोलकर बताइए — Claude ऐप में बदलाव कर देगा","Speak — Claude will change the app"),()=>go("dev"))}
// step-by-step welcome tour for new users (Next / Back / Start)
const TOUR=()=>[
 ["logo",L("जय श्री राम 🙏 स्वागत है","Welcome 🙏"),L("यह EHMCC भजन टीम का अपना ऐप है — मंदिर के सभी भजन, हर गायक की फ़ोटो और नाम के साथ, एक ही जगह।","The EHMCC Bhajan Team app — all the Mandir's bhajans with each singer's photo and name, in one place.")],
 ["user",L("1. अपनी प्रोफ़ाइल","1. Your profile"),L("अपनी फ़ोटो, नाम और 4 अंकों का गुप्त PIN डालें। PIN याद रखें — नया फ़ोन लेने पर इसी से आपके भजन वापस मिलेंगे।","Add your photo, name and a 4-digit PIN. Keep the PIN — it brings your bhajans back on a new phone."),1],
 ["add",L("2. भजन जोड़ें","2. Add bhajans"),L("भजन के शब्द पेस्ट करें, या किताब की फ़ोटो / PDF डालें। ऐप अपने आप पढ़कर सही फ़ोल्डर (कृष्ण, राम, शिव, स्तोत्र…) में रख देगा। चाहें तो अपना फ़ोल्डर भी बना सकते हैं।","Paste the words or add a photo / PDF. The app reads it and puts it in the right folder. You can make your own folders too."),1],
 ["list",L("3. आज के भजन","3. Today's bhajans"),L("भजन से पहले 'आज के भजन' में अपने भजन चुनें — पूरी टीम को आज की सूची दिख जाएगी।","Before the bhajan, pick yours in 'Today' — everyone sees today's list."),1],
 ["book",L("4. पूरी स्क्रीन में गाएँ","4. Sing in full screen"),L("भजन दबाते ही बड़े अक्षरों में खुलता है। दो उँगलियों से अक्षर छोटे-बड़े करें। ऊपर कोने में हिंदी · ગુજરાતી · English चुनें।","A bhajan opens in big letters. Pinch with two fingers to resize. Pick हिंदी · ગુજરાતી · English at the top.")],
 ["mic",L("5. LIVE भजन","5. LIVE bhajan"),L("गाते समय 'भजन LIVE करें' दबाएँ — सबके फ़ोन पर वही भजन खुल जाएगा और हल्की घंटी बजेगी। घंटी ऊपर कोने के 🔔 बटन से चालू / बंद करें।","Press 'Go LIVE' while singing — the same bhajan opens on everyone's phone with a soft bell. Turn the bell on/off with 🔔 at the top."),1],
 ["tick",L("6. आज की उपस्थिति","6. Attendance"),L("भजन में आ रहे हैं तो होम पर 'मैं आऊँगा ✓' दबाएँ। सबको दिखेगा कि आज कौन-कौन आ रहा है।","Coming today? Tap 'I'll come ✓' on Home — everyone sees who is coming."),1],
 ["logo",L("7. मंदिर की नित्य स्तुति","7. Temple Nitya Stuti"),L("राम स्तुति, हनुमान चालीसा, संकटमोचन अष्टक और संपूर्ण सुंदर कांड — पुस्तक जैसे रंगों में, हमेशा ऐप में।","Ram Stuti, Hanuman Chalisa, Ashtak and the complete Sundar Kand — always in the app.")],
 ["home",L("8. फ़ोन पर ऐप लगाएँ","8. Put it on your phone"),L("iPhone: Safari में नीचे Share (⬆) → 'Add to Home Screen'। Android: Chrome में ⋮ → 'Add to Home screen' / 'Install app'। फिर ऐप सीधे होम स्क्रीन से खुलेगा।","iPhone: Safari → Share (⬆) → 'Add to Home Screen'. Android: Chrome ⋮ → 'Install app'.")]];
function tour(){const steps=TOUR().filter(x=>!x[3]||isTeam());let i=0;const ov=el("div",{class:"tour",role:"dialog","aria-label":L("ऐप कैसे चलाएँ","How to use")});
 const done=()=>{try{localStorage.setItem("ehmccTour","1")}catch(e){}ov.remove()};
 const draw=()=>{const [ic,t,d]=steps[i],last=i===steps.length-1;
  ov.replaceChildren(el("div",{class:"tcard"},el("button",{class:"tskip",onclick:done},L("छोड़ें","Skip")),
   el("div",{class:"tic"},ic==="logo"?el("img",{src:"img/logo-256.jpg",alt:""}):svgI(IC[ic])),el("h2",null,t),el("p",null,d),
   el("div",{class:"tdots"},steps.map((_,k)=>el("span",{class:k===i?"on":""}))),
   el("div",{class:"tbtns"},i?el("button",{class:"btn o",onclick:()=>{i--;draw()}},L("‹ पीछे","‹ Back")):el("span"),el("button",{class:"btn",onclick:()=>{if(last)done();else{i++;draw()}}},last?L("शुरू करें 🙏","Start 🙏"):L("आगे ›","Next ›")))))};
 draw();document.body.append(ov)}
const tourBtn=()=>el("button",{class:"btn o sm lout",onclick:tour},svgI(IC.book),L("ऐप कैसे चलाएँ?","How to use the app?"));
const inviteText=()=>"🙏 जय श्री राम 🙏\n\n*EHMCC भजन टीम ऐप* — Edinburgh Hindu Mandir & Cultural Centre\n\nमंदिर के सभी भजन अब एक ही ऐप में — हर गायक की फ़ोटो और नाम के साथ।\n\n✨ *ऐप में क्या है:*\n• अपने भजन डालें — शब्द पेस्ट करें या किताब की फ़ोटो / PDF लें, ऐप खुद पढ़कर सही फ़ोल्डर में रखेगा\n• भजन बड़े अक्षरों में, पूरी स्क्रीन पर — हिंदी, ગુજરાતી या English अक्षरों में पढ़ें\n• 'आज के भजन' की सूची — सबको पता रहे कौन क्या गाएगा\n• LIVE भजन — जो गाया जा रहा है वो सबके फ़ोन पर अपने आप खुले\n• आज की उपस्थिति ✓\n• मंदिर की नित्य स्तुति — राम स्तुति, हनुमान चालीसा, संकटमोचन अष्टक, संपूर्ण सुंदर कांड\n• कोई लॉगिन / ईमेल नहीं, पूरी तरह मुफ़्त\n\n📲 *कैसे जुड़ें:*\n\n*भजन टीम के सदस्य:*\n1) यह लिंक खोलें: "+LINK+"#team\n2) टीम पासवर्ड डालें (आयोजक से WhatsApp ग्रुप में मिलेगा)\n3) अपनी फ़ोटो, नाम और 4 अंकों का PIN डालें\n4) अपने भजन जोड़ें 🎶\n\n*अतिथि (मेहमान):*\nयह लिंक खोलें — बिना पासवर्ड पढ़ें और अपना भजन डालें: "+LINK+"#guest\n\n📌 फ़ोन पर ऐप की तरह लगाएँ: iPhone — Safari में Share (⬆) → 'Add to Home Screen'; Android — Chrome में ⋮ → 'Install app'\n\nजय श्री राम 🙏";
const pages={
 dev(){if(!admin)return [el("p",{class:"note"},L("यह हिस्सा सिर्फ़ आयोजक के लिए है।","Organiser only."))];devWatch();
  const ta=el("textarea",{rows:"5",placeholder:L("यहाँ बोलकर लिखें — कीबोर्ड का 🎤 माइक दबाएँ। जैसे: होम पेज पर बैनर थोड़ा छोटा करो","Speak or type the change you want")});let img="";
  const fi=el("input",{type:"file",accept:"image/*",hidden:""}),prev=el("div");fi.onchange=async()=>{const f=fi.files[0];fi.value="";if(!f)return;try{const c=await shrink(f,900);img=c.toDataURL("image/jpeg",.6);prev.replaceChildren(el("img",{src:img,style:"max-width:120px;border-radius:10px;border:1px solid var(--line);margin:6px 0"}),el("button",{class:"btn o sm",onclick:()=>{img="";prev.replaceChildren()}},L("फ़ोटो हटाएँ","Remove photo")))}catch(e){alertBox("फ़ोटो नहीं लग पाई।")}};
  const send=el("button",{class:"btn",onclick:async()=>{const t=ta.value.trim();if(!t)return alertBox(L("पहले बदलाव लिखें या बोलें।","Write the change first."));send.disabled=true;try{await devSend(t,img);ta.value="";img="";prev.replaceChildren();alertBox(L("भेज दिया ✓ अगली जाँच (लगभग 2 घंटे में) में बदलाव हो जाएगा।","Sent ✓"))}catch(e){alertBox(L("नहीं भेज पाए — आयोजक लॉगिन और इंटरनेट देखें।","Could not send."))}send.disabled=false}},L("भेजें","Send"));
  const st=x=>{const g=devLog[x.id];return g?(g.s==="done"?["✅ "+L("हो गया","Done"),"ok"]:g.s==="ask"?["❓ "+L("सवाल","Question"),"ask"]:["🔧 "+L("काम चल रहा","In progress"),"wip"]):["⏳ "+L("इंतज़ार में","Waiting"),"wait"]};
  return [el("div",{class:"sec"},el("h2",null,svgI(IC.tool),L("बदलाव बताएँ","Ask for a change"))),
   el("p",{class:"sample",style:"margin-top:0"},L("सिर्फ़ आयोजक को दिखता है। सुबह 8 से रात 10 बजे तक हर 2 घंटे में Claude नए संदेश देखकर बदलाव करेगा और यहाँ जवाब लिखेगा। पासवर्ड जैसी गुप्त बात यहाँ न लिखें।","Organiser only. Claude checks every 2 hours (8am–10pm). Never write passwords here.")),
   el("div",{class:"card"},ta,prev,el("div",{class:"row",style:"gap:8px;flex-wrap:wrap"},send,el("button",{class:"btn o",onclick:()=>fi.click()},...ico("gal","screenshot लगाएँ")),fi)),
   el("a",{class:"btn o",href:"https://claude.ai/code",target:"_blank",rel:"noopener",style:"display:block;text-align:center;text-decoration:none"},L("जल्दी है? Claude से सीधे बात करें ↗","Urgent? Talk to Claude directly ↗")),
   el("div",{class:"sec"},el("h2",null,L("मेरे संदेश","My requests")+" ("+devReq.length+")")),
   devReq.length?[...devReq].reverse().map(x=>{const [lab,c]=st(x),g=devLog[x.id];return el("div",{class:"card dreq"},el("div",{class:"row",style:"justify-content:space-between;gap:8px"},el("span",{class:"dst "+c},lab),el("small",{style:"color:var(--mut)"},new Date(x.at).toLocaleString("hi-IN",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}))),el("p",{style:"margin:6px 0;white-space:pre-wrap"},x.t),x.img?el("img",{src:x.img,style:"max-width:100px;border-radius:8px"}):null,g&&g.m?el("p",{class:"dans"},"Claude: "+g.m):null,
     !g?el("button",{class:"btn o sm",onclick:async()=>{try{const d=await db.doc("config/devreq").get();const it=(d.data().items||[]).filter(y=>y.id!==x.id);await db.doc("config/devreq").set({items:it})}catch(e){alertBox("हटा नहीं पाए।")}}},L("यह संदेश हटाएँ","Delete this request")):null)}):el("p",{class:"note"},L("अभी कोई संदेश नहीं।","No requests yet."))]},
 reviews(){const l=members.map(m=>[m,fbOf(m)]).filter(x=>x[1]).sort((a,b)=>b[1].at-a[1].at),avg=l.length?l.reduce((a,x)=>a+x[1].s,0)/l.length:0;
  return [el("div",{class:"sec"},el("h2",null,"⭐ ",L("सदस्यों की राय","Members' reviews"))),
   el("div",{class:"card center"},el("b",{style:"font-size:30px;color:var(--acc)"},avg.toFixed(1)),stars(Math.round(avg),"24px"),el("div",{style:"color:var(--mut)"},l.length+L(" सदस्यों ने राय दी"," members rated"))),
   l.length?l.map(([m,f])=>el("div",{class:"card rv"},el("div",{class:"row",style:"gap:10px;align-items:center"},(()=>{const a=avatar(m);a.classList.add("pimg");return a})(),el("b",{style:"flex:1"},m.name),stars(f.s)),
    f.r&&el("p",null,"💬 ",f.r),f.g&&el("p",null,"💡 ",f.g),el("small",{style:"color:var(--mut)"},new Date(f.at).toLocaleDateString(ui==="en"?"en-GB":"hi-IN",{day:"numeric",month:"long",year:"numeric"})))):el("p",{class:"note"},L("अभी किसी ने राय नहीं दी।","No reviews yet."))]},
 attend(){const me=myMember(),nx=nextSess(),p=presOn(nx&&nx.s),here=!!(me&&p.includes(me)),cy=new Date().getFullYear(),yrs=[...new Set([cy,...team().flatMap(m=>(m.days||[]).map(d=>+String(d).slice(0,4)))])].filter(y=>y>=2026&&y<=cy).sort((a,b)=>b-a),yr=String(view.yr||cy),
   tm=team(),sess=new Set(tm.flatMap(m=>(m.days||[]).filter(d=>typeof d==="string"&&d.startsWith(yr)))),N=sess.size;
  const rows=tm.map(m=>({m,c:(m.days||[]).filter(d=>typeof d==="string"&&d.startsWith(yr)).length})).sort((a,b)=>b.c-a.c||a.m.name.localeCompare(b.m.name));
  const newX=el("input",{type:"date",min:dayISO(),class:"dinp"});
  return [el("div",{class:"sec"},el("h2",null,svgI(IC.tick),nx?L("आगामी भजन: ","Next bhajan: ")+relS(nx.s):L("उपस्थिति","Attendance"))),
   offSoon().map(x=>el("div",{class:"aoff"},"🚫 ",fmtS(x.s),L(" को भजन नहीं है"," — no bhajan"))),
   nx?[attBox(true),
    (()=>{const i=sInfo(nx.s);return (i.note)?el("div",{class:"card sinfo"},el("div",null,"📝 "+i.note)):null})(),
    null]
   :el("p",{class:"note"},L("अभी कोई भजन का दिन तय नहीं है।","No bhajan day is set.")),
   me&&(pushCheck(),el("button",{class:"btn"+(pushMine(me)?"":" o"),style:"width:100%;margin-top:8px",onclick:()=>pushToggle(me)},pushMine(me)?L("🔔 सुबह 8 बजे की याद चालू है (बंद करने के लिए दबाएँ)","🔔 8 am reminder is on (tap to turn off)"):L("🔔 भजन वाले दिन सुबह 8 बजे याद दिलाएँ","🔔 Remind me at 8 am on bhajan days"))),
   isTeam()&&el("button",{class:"btn o",style:"width:100%;margin-top:8px",onclick:sendRemind},L("📲 WhatsApp पर याद भेजें","📲 Send reminder on WhatsApp")),
   el("div",{class:"sec"},el("h2",null,"📅 ",L("भजन का शेड्यूल","Bhajan schedule"))),
   el("p",{class:"note",style:"margin-top:0"},admin?L("आप आयोजक हैं: जिस दिन भजन नहीं होगा उसके आगे 'रद्द करें' दबाएँ। अगला भजन अपने-आप बदलता रहेगा।","You are the organiser: tap 'Cancel' for a day with no bhajan. The next bhajan updates by itself."):L("शेड्यूल आयोजक तय करते हैं। अगला भजन अपने-आप बदलता रहता है।","The organiser sets the schedule. The next bhajan updates by itself.")),
   admin&&el("button",{class:"btn",style:"width:100%;margin:0 0 8px",onclick:()=>hTog("ev")},hOpen.ev?L("✕ बंद करें","✕ Close"):L("⭐ + विशेष कार्यक्रम जोड़ें (तारीख़ के साथ)","⭐ + Add a special programme (with date)")),
   admin&&hOpen.ev&&infoForm({},v=>{const {date,...i}=v;hOpen.ev=false;saveSch({...SCH,extra:[...SCH.extra,date],off:SCH.off.filter(y=>y!==date),info:{...SCH.info,[date]:{...i,sp:"1"}}})},"event"),
   (()=>{const t0=new Date(),end=new Date(t0.getFullYear()+(t0.getMonth()>=9?1:0),11,31),list=sessions(400).filter(x=>isoD(x.s)<=end),by={};list.forEach(x=>{const k=x.s.slice(0,7);(by[k]=by[k]||[]).push(x)});
    const ks=Object.keys(by),k0=ks[0];
    return [ks.length>1&&el("p",{class:"note",style:"margin:0 0 6px"},L("📁 हर महीने का फ़ोल्डर — खोलने के लिए दबाएँ। महीना पूरा होते ही उसका फ़ोल्डर अपने-आप हट जाता है।","📁 One folder per month — tap to open. A month's folder disappears by itself when the month is over.")),
     ks.map(k=>{const on=by[k].filter(x=>!x.off).length,of=by[k].length-on,sp=by[k].filter(x=>!x.off&&(x.ex||sInfo(x.s).t||sInfo(x.s).alt)).length,op=hOpen["m"+k]!=null?hOpen["m"+k]:k===k0;
     return el("details",{class:"card msch mfold",open:op?"":null,ontoggle:e=>{hOpen["m"+k]=e.target.open}},
     el("summary",null,el("span",{class:"mfi"},"📁"),el("b",null,isoD(k+"-01").toLocaleDateString(ui==="en"?"en-GB":"hi-IN",{month:"long",year:"numeric"})),
      el("small",null,on+L(" भजन"," bhajans"),sp?" · ⭐"+sp:"",of?L(" · "+of+" रद्द"," · "+of+" cancelled"):"")),
     by[k].flatMap(x=>[el("div",{class:"srow"+(x.off?" off":"")+(nx&&x.s===nx.s?" nx":"")},el("span",{style:"flex:1"},fmtS(x.s),x.ex?L(" ⭐ विशेष"," ⭐ special"):"",x.off?L(" — भजन नहीं"," — no bhajan"):nx&&x.s===nx.s?L(" — अगला भजन"," — next"):"",!x.off&&sLine(x.s)?el("small",{class:"sl"},sLine(x.s)):null),
      admin&&!x.off&&el("button",{class:"btn o sm",onclick:()=>hTog("e"+x.s)},"✎"),
      admin&&el("button",{class:"btn o sm",onclick:()=>x.ex&&!x.off?saveSch({...SCH,extra:SCH.extra.filter(y=>y!==x.s)}):saveSch({...SCH,off:x.off?SCH.off.filter(y=>y!==x.s):[...SCH.off,x.s]})},x.off?L("फिर से रखें","Restore"):L("रद्द करें","Cancel"))),
      admin&&hOpen["e"+x.s]&&infoForm((SCH.info||{})[x.s]||{},v=>{hOpen["e"+x.s]=false;saveSch({...SCH,info:{...SCH.info,[x.s]:v}})},"full")]))})]})(),
   admin&&el("details",{class:"card",style:"margin-top:4px;border:2px solid var(--gold)"},el("summary",{style:"cursor:pointer;font-weight:800;color:var(--acc)"},L("⚙ हर हफ़्ते के दिन और समय (सिर्फ़ आयोजक)","⚙ Weekly days and time (organiser)")),
    el("p",{class:"note",style:"margin:8px 0"},L("हर हफ़्ते किन दिनों भजन होता है:","Weekly bhajan days:")),
    el("div",{class:"seg",style:"flex-wrap:wrap;gap:6px"},WDH.map((w,i)=>el("button",{class:"chip"+(SCH.days.includes(i)?" sel":""),onclick:()=>saveSch({...SCH,days:SCH.days.includes(i)?SCH.days.filter(d=>d!==i):[...SCH.days,i]})},L(w,WDE[i])))),
    el("p",{class:"note",style:"margin:12px 0 6px"},L("हर भजन का समय और जगह (हर दिन पर अपने-आप लगेगा):","Usual time and place (used for every day):")),
    infoForm(SCH.def||{},v=>saveSch({...SCH,def:{time:v.time,place:v.place,t1:v.t1,t2:v.t2}}),"def"),
    null),
   el("div",{class:"sec"},el("h2",null,svgI(IC.users),L(yr+" में कितने दिन आए","Days attended in "+yr))),
   yrs.length>1&&el("div",{class:"seg",style:"margin:0 0 8px"},yrs.map(y=>el("button",{class:"chip"+(String(y)===yr?" sel":""),onclick:()=>{view.yr=y;render(true)}},String(y)))),
   el("p",{class:"note",style:"margin-top:0"},L("1 जनवरी से 31 दिसंबर तक · हर साल का रिकॉर्ड सेव रहता है","1 Jan to 31 Dec · every year's record is kept")),
   el("div",{class:"att"},rows.map(({m,c})=>el("div",{class:"arow"},(()=>{const a=avatar(m);a.classList.add("pimg");return a})(),el("b",{class:"uc"},m.name),el("i",null,c+L(" दिन"," days")))))]},
 gate(){const pw=el("input",{type:"password",id:"pw",autocomplete:"current-password",placeholder:"पासवर्ड (टीम या आयोजक)",style:"width:100%;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:17px Hind,sans-serif;margin:4px 0"});
  const enter=async()=>{const v=pw.value;if(!v.trim())return alertBox("पासवर्ड लिखें।");
   if(!db)return alertBox(dbErr||"अभी डेटा से नहीं जुड़ पाए — इंटरनेट देखें।");let isAdm=false;try{await db.doc("teamKeys/"+uid).set({pw:v.trim(),at:Date.now()})}catch(e){if(!(e&&e.code==="permission-denied")){pw.value="";return alertBox("अभी जाँच नहीं हो पाई — इंटरनेट देखें।")}
    try{await db.doc("adminKeys/"+uid).set({pw:v.trim(),at:Date.now()});isAdm=true}catch(e2){pw.value="";return alertBox("पासवर्ड गलत है। आयोजक से सही पासवर्ड लें।")}}
   if(isAdm)admin=true;setRole("team");go(myMember()?"home":"join");if(isAdm)setTimeout(()=>alertBox(L("आप आयोजक (Admin) के रूप में अंदर आए ✓","You are in as organiser (Admin) ✓")),300)};
  pw.onkeydown=e=>{if(e.key==="Enter")enter()};
  if(view.focus)setTimeout(()=>pw.focus(),50);
  return [el("h2",{class:"center"},"स्वागत है 🙏".replace(" 🙏","")),el("p",{class:"center",style:"margin-top:-4px"},"आप कैसे आना चाहते हैं?"),
   el("div",{class:"card"},el("h3",{style:"margin-top:0"},"भजन टीम सदस्य"),el("p",{style:"margin:0 0 6px"},"आयोजक का दिया हुआ पासवर्ड डालें। अंदर आकर अपनी फ़ोटो और नाम से प्रोफ़ाइल बनाएँ और अपने भजन डालें।"),
    el("label",{for:"pw"},"पासवर्ड"),pw,el("button",{class:"btn",onclick:enter},"अंदर जाएँ")),
   el("div",{class:"card"},el("h3",{style:"margin-top:0"},"अतिथि (Guest)"),el("p",{style:"margin:0 0 6px"},"पासवर्ड की ज़रूरत नहीं। अतिथि भजन में अपना भजन डालें और सभी भजन पढ़ें।"),
    el("button",{class:"btn o",onclick:()=>{setRole("guest");go("home")}},"अतिथि के रूप में आगे बढ़ें"))]},
  guest(){const me=myMember(true),c=cat("guest");const list=bhajans.filter(b=>b.cat==="guest").sort((a,b)=>(a.no||0)-(b.no||0));
  const singers=[...new Set(list.map(b=>b.memberId))].map(id=>byId(members,id)).filter(Boolean);
  return [el("div",{class:"card",style:"background:"+c.c+";color:#fff;border:0;text-align:center"},el("h2",{style:"color:#fff;margin:4px 0"},c.n),el("div",null,list.length+L(" भजन · "," bhajans · ")+singers.length+L(" अतिथि"," guests")),
    singers.length?el("div",{class:"row",style:"justify-content:center;flex-wrap:wrap;margin-top:10px"},singers.map(m=>el("div",{class:"center",style:"font-size:14px;width:70px;cursor:pointer",onclick:()=>go("folder",{id:m.id})},avatar(m),el("div",null,m.name)))):null),
   list.length?list.map(b=>bhajanRow(b)):el("p",{class:"note"},"अभी कोई अतिथि भजन नहीं है।"),
   me?[el("div",{class:"row"},el("button",{class:"btn o sm",onclick:()=>go("join",{edit:me.id})},"मेरा नाम / फ़ोटो बदलें")),addPanel(me,"guest",true)]:joinForm(null,true),
   !isTeam()&&el("p",{class:"center"},el("button",{class:"btn o sm",onclick:()=>go("gate",{focus:1})},"भजन टीम सदस्य हैं? पासवर्ड से अंदर जाएँ"))]},
 fest(){const c=cat(view.cat),me=myMember();const list=bhajans.filter(b=>b.cat===c.k).sort((a,b)=>(a.no||0)-(b.no||0));
  const singers=[...new Set(list.map(b=>b.memberId))].map(id=>byId(members,id)).filter(Boolean);
  return [
   el("div",{class:"card",style:"background:"+c.c+";color:#fff;border:0;text-align:center"},el("h2",{style:"color:#fff;margin:4px 0"},c.n),el("div",null,list.length+L(" भजन · "," bhajans · ")+singers.length+L(" गायक"," singers")),
    singers.length?el("div",{class:"row",style:"justify-content:center;flex-wrap:wrap;margin-top:10px"},singers.map(m=>el("div",{class:"center",style:"font-size:14px;width:70px;cursor:pointer",onclick:()=>go("folder",{id:m.id})},avatar(m),el("div",null,m.name)))):null),
   list.length?list.map(b=>bhajanRow(b)):el("p",{class:"note"},"अभी कोई भजन नहीं है। नीचे अपना भजन पेस्ट करें — आपका नाम और फ़ोटो अपने आप साथ आएँगे।"),
   !isTeam()?el("p",{class:"note"},"इस उत्सव में भजन टीम के सदस्य भजन डालते हैं। आप सभी भजन पढ़ सकते हैं।"):me?addPanel(me,c.k,true):[el("p",{class:"note"},"भजन जोड़ने के लिए पहले अपना नाम और फ़ोटो डालें — फिर आपका हर भजन आपकी फ़ोटो के साथ यहाँ दिखेगा।"),joinForm()]]},
 home(){const me=myMember(),gm=myMember(true),tp=todayIds(),guests=members.filter(m=>m.guest);if(isTeam())pushAuto(me);
  const order=l=>[...l].sort((a,b)=>(owns(b)-owns(a))||(bhajans.filter(x=>x.memberId===b.id).length-bhajans.filter(x=>x.memberId===a.id).length));
  const tSing=[...new Set(tp.map(id=>(byId(bhajans,id)||{}).memberId))].map(id=>byId(members,id)).filter(Boolean),tm=team();
  return [liveCard(),isTeam()&&pushAskCard(me),
   me&&isTeam()&&pill("mine",(()=>{const a=avatar(me);a.classList.add("pimg");return a})(),L("मेरे भजन","My bhajans"),bhajans.filter(b=>b.memberId===me.id).length+L(" भजन · देवता के हिसाब से फ़ोल्डर"," bhajans · folders by deity"),()=>go("folder",{id:me.id})),
   isTeam()?(me?el("button",{class:"btn big1",onclick:()=>go("folder",{id:me.id,add:1})},L("+ मेरा नया भजन जोड़ें","+ Add my new bhajan")):el("button",{class:"btn big1",onclick:()=>go("join")},L("+ अपनी प्रोफ़ाइल बनाएँ","+ Create your profile")))
    :el("button",{class:"btn big1",style:"background:#4f6b2a;border-color:#4f6b2a;color:#fff",onclick:()=>go("guest")},L("+ अपना भजन जोड़ें (अतिथि)","+ Add your bhajan (guest)")),
   pill("today",svgI(IC.music),L("आज के भजन — ","Today's bhajans — ")+tp.length,tSing.length?tSing.map(m=>m.name).join(", "):L("आज क्या गाएँगे? यहाँ दबाकर चुनें","What will you sing today? Tap to choose"),()=>go("prog")),
   todayList(tp),
   
   isTeam()&&attBox(),
   isTeam()&&specialCard(),
   hcSoon()&&japCard(),
   nityaCard(),
   !hcSoon()&&japCard(),
   (()=>{const dm=delM.filter(x=>owns(x));return dm.length?binBox(dm.map(x=>binRow(x.name,L("आपकी हटाई गई प्रोफ़ाइल · ","Your deleted profile · ")+delB.filter(b=>b.memberId===x.id).length+L(" भजन"," bhajans"),()=>restoreM(x))),L("हटाई गई प्रोफ़ाइल","Deleted profile")):null})(),
   el("div",{class:"card mband"},el("div",{class:"hsec"},el("h3",null,L("भजन मंडली के सदस्य","Bhajan team members")+(tm.length||mLoaded?" ("+tm.length+")":"")),me&&isTeam()?el("button",{class:"hlink",onclick:()=>go("join")},L("+ किसी और का फ़ोल्डर","+ Folder for someone")):null),
    tm.length?el("div",{class:"pgrid"},order(tm).map(ptile)):!mLoaded&&!dbErr?el("p",{class:"note"},L("⏳ सदस्य लोड हो रहे हैं…","⏳ Loading members…")):el("p",{class:"note"},L("अभी कोई सदस्य नहीं है। ऊपर 'अपनी प्रोफ़ाइल बनाएँ' दबाएँ।","No members yet. Press 'Create your profile' above.")),
    guests.length?[el("div",{class:"hsec",style:"margin-top:10px"},el("h3",{style:"color:var(--grn)"},L("अतिथि","Guests")+" ("+guests.length+")")),el("div",{class:"pgrid"},order(guests).map(ptile))]:null,
    !gm&&el("button",{class:"hlink",style:"color:var(--grn)",onclick:()=>go("guest")},L("+ अतिथि के रूप में जुड़ें","+ Join as a guest"))),
   el("div",{class:"usec"},el("div",{class:"unote"},L("🪔 उत्सव भजन — जब ये उत्सव आएँगे, तब सभी सदस्य यहाँ अपने भजन डालेंगे","🪔 Festival bhajans — when these festivals come, every member adds their bhajans here")),el("div",{class:"cats"},FESTS.map(festTile))),
   rateCard(isTeam()?me:gm),
   pill("more"+(hOpen.more?" open":""),svgI(IC.book),L("और विकल्प","More"),L("ऐप कैसे चलाएँ · लॉग आउट","App tour · Log out"),()=>hTog("more"),hArrow("more")),
   hOpen.more&&el("div",{class:"card hbox"},admin&&devCard(),
    el("div",{class:"center",style:"margin-top:16px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"},tourBtn(),logoutBtn())),
   el("p",{class:"center",style:"color:var(--mut);font-size:12px;margin-top:14px"},L("ऐप संस्करण ","App version ")+APPV)]},
 ppl(){const me=myMember(),gm=myMember(true),guests=members.filter(m=>m.guest);if(view.more)setTimeout(()=>{const x=document.getElementById("festsec");x&&x.scrollIntoView({block:"start"})},60);
  const order=l=>[...l].sort((a,b)=>(owns(b)-owns(a))||(bhajans.filter(x=>x.memberId===b.id).length-bhajans.filter(x=>x.memberId===a.id).length));
  const tm=team();
  return [el("div",{class:"sec"},el("h2",null,svgI(IC.users),L("भजन मंडली के सदस्य","Bhajan team members")+" ("+tm.length+")")),
   tm.length?el("div",{class:"pgrid"},order(tm).map(ptile)):el("p",{class:"note"},!mLoaded&&!dbErr?L("⏳ सदस्य लोड हो रहे हैं…","⏳ Loading members…"):L("अभी कोई सदस्य नहीं है।","No members yet.")),
   me&&isTeam()&&el("p",null,el("button",{class:"btn o sm",onclick:()=>go("join")},"किसी और का फ़ोल्डर बनाएँ")),
   el("div",{class:"sec"},el("h2",{style:"color:var(--grn)"},svgI(IC.user),L("अतिथि","Guests")+" ("+guests.length+")")),
   guests.length?el("div",{class:"pgrid"},order(guests).map(ptile)):el("p",{class:"note"},L("अभी कोई अतिथि नहीं है।","No guests yet.")),
   !gm&&el("button",{class:"btn",style:"background:#4f6b2a;border-color:#4f6b2a;color:#fff",onclick:()=>go("guest")},L("+ अतिथि के रूप में जुड़ें","+ Join as a guest")),
   el("div",{class:"sec",id:"festsec"},el("h2",null,svgI(IC.music),L("उत्सव भजन","Festival bhajans"))),el("div",{class:"cats"},FESTS.map(festTile))]},
 join(){return [joinForm(view.edit&&byId(members,view.edit))]},
 folder(){const m=byId(members,view.id);if(!m)return [el("p",{class:"note"},"फ़ोल्डर खुल रहा है…"),members.length?el("button",{class:"btn",onclick:()=>go("home")},L("होम पर जाएँ","Go to Home")):""];const list=bhajans.filter(b=>b.memberId===m.id);
  const own=canManage(m),groups=allCats().map(c=>[c,list.filter(b=>cat(b.cat).k===c.k).sort((a,b)=>(a.no||0)-(b.no||0))]).filter(g=>g[1].length||(own&&g[0].u&&g[0].owner===m.id));
  return [el("div",{class:"card center"},(()=>{const a=avatar(m);a.classList.add("bigav");if(a.tagName==="IMG")a.onclick=()=>{const z=el("div",{class:"zoomp",onclick:()=>z.remove()},el("img",{src:m.photo,alt:m.name}),el("b",null,m.name));document.body.append(z)};return a})(),el("h2",{class:"uc",style:"margin:4px 0 0"},m.name),el("p",{style:"margin:2px 0 6px;color:var(--mut)"},list.length+L(" भजन"," bhajans")),
    canManage(m)?el("button",{class:"btn o sm",onclick:()=>go("join",{edit:m.id})},"नाम / फ़ोटो बदलें"):el("p",{class:"sample"},L("आप पढ़ और शेयर कर सकते हैं, बदल नहीं सकते","You can read and share, but not change"))),
   groups.length?[el("h3",{style:"margin:16px 0 8px"},L("देवता के हिसाब से फ़ोल्डर","Folders by deity")),
    el("div",{class:"cgrid"},groups.map(([c,l])=>el("button",{class:"cat"+(dimg[c.k]?" pic":""),style:dstyle(c),onclick:()=>go("cat",{id:m.id,cat:c.k})},el("i",{"aria-hidden":"true"},c.g),c.s,el("small",{style:"font-size:13px;font-weight:700"},l.length+L(" भजन"," bhajans")))))]:el("p",{class:"note"},"इस फ़ोल्डर में अभी कोई भजन नहीं है।"),
   own&&binBox(delB.filter(b=>b.memberId===m.id).sort((a,b)=>b.del-a.del).map(b=>binRow(b.title,cat(b.cat).n+" · "+L(daysLeft(b)+" दिन में हमेशा के लिए हटेगा","gone in "+daysLeft(b)+" days"),()=>restoreB(b))),L("हटाए गए भजन","Deleted bhajans")),
   own&&el("button",{class:"btn o sm newf",onclick:async()=>{const k=await newFolder(m);if(k)alertBox(L("नया फ़ोल्डर बन गया ✓ अब भजन जोड़ते समय इसे चुन सकते हैं।","New folder created ✓"))}},L("+ अपना नया फ़ोल्डर बनाएँ","+ Create your own folder")),
   owns(m)&&isTeam()&&!m.guest&&(view.pick?tickList(m,()=>go("prog")):el("button",{class:"btn",style:"width:100%;background:#2e7d32;border-color:#2e7d32;color:#fff",onclick:()=>{view={...view,pick:1};render(true)}},L("आज के भजन चुनें","Choose today's bhajans"))),
   canManage(m)&&el("details",{class:"card",style:"border:2px solid var(--acc)",...(view.add||!list.length?{open:""}:{})},el("summary",{style:"cursor:pointer;font:700 19px Hind,sans-serif;color:var(--acc)"},L("+ नया भजन जोड़ें","+ Add a new bhajan")),addPanel(m)),
   groups.length&&el("details",{class:"card",style:"margin-top:12px"},el("summary",{style:"cursor:pointer;font-weight:700"},L("सभी "+list.length+" भजन एक साथ देखें","See all "+list.length+" bhajans together")),groups.map(([c,l])=>[el("h3",{style:"color:"+c.c+";margin-top:14px"},c.n+" ("+l.length+")"),...l.map(b=>bhajanRow(b,false))])),
   delCard(m)]},
 cat(){const m=byId(members,view.id),c=cat(view.cat);if(!m)return [el("p",{class:"note"},"खुल रहा है…")];
  const list=bhajans.filter(b=>b.memberId===m.id&&cat(b.cat).k===c.k).sort((a,b)=>(a.no||0)-(b.no||0));
  return [
   el("div",{class:"card row",style:"background:"+c.c+";color:#fff;border:0"},avatar(m),el("div",null,el("h2",{style:"color:#fff;margin:0"},c.n),el("div",null,m.name+" · "+list.length+L(" भजन"," bhajans")))),
   list.length?list.map(b=>bhajanRow(b,false)):el("p",{class:"note"},"इस फ़ोल्डर में अभी कोई भजन नहीं है।"),
   canManage(m)&&c.u&&c.owner===m.id&&el("div",{class:"row",style:"gap:8px;flex-wrap:wrap;margin:6px 0"},
    el("button",{class:"btn o sm",onclick:async()=>{const n=(prompt(L("फ़ोल्डर का नया नाम","New folder name"),c.n)||"").trim().slice(0,30);if(!n||n===c.n)return;try{await saveFolders(m,(m.folders||[]).map(f=>f.k===c.k?{k:f.k,n}:f))}catch(e){alertBox("नाम नहीं बदल पाया।")}}},L("✎ फ़ोल्डर का नाम बदलें","✎ Rename folder")),
    el("button",{class:"btn o sm",onclick:async()=>{if(list.length)return alertBox(L("पहले इस फ़ोल्डर के भजन दूसरे फ़ोल्डर में डालें या हटाएँ, फिर फ़ोल्डर हटेगा।","Move or delete the bhajans in this folder first."));if(!confirm(L("यह खाली फ़ोल्डर हटाएँ?","Delete this empty folder?")))return;try{await saveFolders(m,(m.folders||[]).filter(f=>f.k!==c.k));go("folder",{id:m.id})}catch(e){alertBox("फ़ोल्डर नहीं हट पाया।")}}},L("फ़ोल्डर हटाएँ","Delete folder"))),
   canManage(m)&&addPanel(m,c.k)]},
 nitya(){const row=b=>el("button",{class:"card row item",style:"width:100%;text-align:start",onclick:()=>sing(b.id)},el("span",{class:"nno"},b.sk?b.id.slice(4):"ॐ"),el("div",{style:"flex:1"},el("b",{style:"display:block;font-size:19px"},b.sk?L(b.sub,b.subE):L(b.title,b.en)),el("small",{style:"color:var(--mut)"},b.sk?L("सुंदर कांड","Sundar Kand"):b.sub)),el("span",{style:"font-size:24px"},"⛶"));
  return [el("div",{class:"card center",style:"background:linear-gradient(135deg,#6e1423,#8e1b2a);color:#fff;border:0;box-shadow:inset 0 -3px #c9a24a"},el("img",{class:"nlogo",src:"img/logo-256.jpg",alt:"EHMCC"}),el("h2",{style:"color:#fff;margin:6px 0 2px"},L("मंदिर की नित्य स्तुति","Temple Nitya Stuti")),el("div",null,L("मंदिर में रोज़ गाई जाने वाली स्तुतियाँ","Prayers sung daily at the Mandir"))),
   NIT.length?NIT.map(row):(loadNit(),el("p",{class:"note"},L("स्तुतियाँ खुल रही हैं…","Loading…"))),
   el("p",{class:"sample",style:"margin-top:14px"},L("यह पाठ गीता प्रेस के अनुसार मिलाया गया है — इसे कोई बदल नहीं सकता।","Text checked against the Gita Press edition — no one can change it."))]},
 all(){const box=el("div");let ck=view.cat||"";const q=el("input",{type:"text",placeholder:"भजन, नंबर या गायक खोजें",id:"q","aria-label":"खोजें"});
  const chips=el("div",{class:"chips",style:"flex-wrap:wrap"});const h=el("h2",null);
  const drawChips=()=>chips.replaceChildren(el("button",{class:"chip"+(!ck?" sel":""),onclick:()=>{ck="";view.cat="";try{history.replaceState({v:view},"")}catch(e){}drawChips();fill()}},"सभी"),...allCats().filter(c=>!c.u||bhajans.some(b=>b.cat===c.k)).map(c=>el("button",{class:"chip"+(ck===c.k?" sel":""),style:"--k:"+c.c,onclick:()=>{ck=c.k;view.cat=ck;try{history.replaceState({v:view},"")}catch(e){}drawChips();fill()}},c.n+" ("+bhajans.filter(b=>cat(b.cat).k===c.k).length+")")));
  const fill=()=>{h.textContent=ck?cat(ck).n:L("सभी भजन","All bhajans");const s=q.value.trim().toLowerCase();const r=bhajans.filter(b=>(!ck||cat(b.cat).k===ck)&&(tag(b)+" "+b.no+" "+b.title+" "+b.text+" "+((byId(members,b.memberId)||{}).name||"")).toLowerCase().includes(s));
   const groups=allCats().map(c=>[c,r.filter(b=>cat(b.cat).k===c.k).sort((a,b)=>(a.no||0)-(b.no||0))]).filter(g=>g[1].length);
   box.replaceChildren(...(groups.length?groups.flatMap(([c,l])=>[el("h3",{style:"color:"+c.c},c.n+" ("+l.length+")"),...l.map(b=>bhajanRow(b))]):[el("p",{class:"note"},"कोई भजन नहीं मिला।")]))};
  q.oninput=fill;drawChips();fill();return [nityaCard(),h,q,chips,box]},
 bhajan(){const b=byId(bhajans,view.id);if(!b)return [el("p",{class:"note"},"यह भजन उपलब्ध नहीं है।")];const m=byId(members,b.memberId),c=cat(b.cat);
  const title=el("div",{class:"ttl"},b.title),lyr=el("div",{class:"lyr"}),msg=el("div",{role:"status"});let cur=b.text;paintLyr(lyr,cur,c.c,false,b.title);
  const body=el("div",{class:"card"},el("div",{class:"center"},el("span",{class:"badge",style:"background:"+c.c},c.n+L(" · भजन क्र. "," · Bhajan no. ")+b.no)),title,stLine(b,canManage(m)&&!b.nitya?()=>render(true):null),lyr);pinch(body);
  const size=d=>setFs(fs+d);
  const seg=el("div",{class:"rdrow"});
  const sub=el("div",{class:"seg",role:"group","aria-label":"English"});
  const show=async l=>{lang=l;try{localStorage.setItem("ehmccLang",l)}catch(e){}sub.hidden=true;lyr.className="lyr "+l;title.className="ttl";
   if(bImgs(b).length){const lp=seg.querySelector(".rdw");if(lp)lp.hidden=true;lyr.replaceChildren(photoLyr(b));return}
   if(l==="hi"&&!needsConv(b)){title.textContent=b.title;cur=b.text;paintLyr(lyr,cur,c.c,false,b.title);msg.replaceChildren();return}
   msg.replaceChildren(el("p",{class:"note"},"भाषा बदल रहे हैं…"));
   try{const r=await translated(b,l);if(lang!==l)return;title.textContent=r.title;cur=r.text;paintLyr(lyr,cur,c.c,false,r.title);msg.replaceChildren(l==="ro"&&scrOf(b.text)!=="latin"?el("p",{class:"sample"},"अपने आप बदला गया — कहीं-कहीं गलती हो सकती है"):"")}
   catch(e){msg.replaceChildren(el("p",{class:"note"},e.user||(e.code==="not_granted"?"अनुमति नहीं दी गई।":e.code==="rate_limited"?"अभी सीमा पूरी हो गई है, थोड़ी देर बाद कोशिश करें।":"भाषा नहीं बदल सकी, फिर कोशिश करें।")))}};
  seg.append(langPick(()=>lang,show),tpBtn());sub.append(...SUBL.map(([k,t])=>el("button",{class:"chip","data-l":k,onclick:()=>show(k)},t)));
  const inProg=todayIds().includes(b.id);
  const cp=el("button",{class:"btn o",onclick:()=>copy(shareText(b),cp,"कॉपी हो गया — WhatsApp में पेस्ट करें")},...ico("copy","शेयर के लिए कॉपी करें"));
  let editBox=null;
  if(view.edit){const t=el("input",{type:"text",value:b.title}),x=el("textarea",{rows:"14"},b.text);let nk=b.cat;const sn=stNote(x,t);sn.run();const se=stEdit(b);const fp=c.f?"":el("div",null,el("label",null,L("फ़ोल्डर","Folder")),(()=>{const w=catPicker(nk,v=>nk=v,m);w.style.flexWrap="wrap";return w})());
   editBox=el("div",{class:"card"},el("h3",{style:"margin-top:0"},L("भजन एडिट करें","Edit bhajan")),el("p",{class:"sample"},L("नाम और शब्द यहीं बदलें, फिर नीचे 'सेव करें' दबाएँ।","Change the title and words here, then press 'Save' below.")),fp,el("label",null,L("भजन का नाम","Bhajan title")),t,se.el,el("label",null,L("भजन के शब्द","Bhajan words")),x,sn,el("button",{class:"btn",onclick:async()=>{try{await save("bhajans",b.id,{...strip(b),...se.val(),tr:null,title:t.value.trim()||b.title,text:x.value.trim()||b.text,at:Date.now(),...(nk!==b.cat?{cat:nk,no:nextNo(nk)}:{})});go("bhajan",{id:b.id})}catch(e){alertBox("सेव नहीं हुआ।")}}},"सेव करें"),el("button",{class:"btn o",onclick:()=>go("bhajan",{id:b.id})},"रद्द करें"))}
  setTimeout(()=>show(lang),0);
  return [el("div",{class:"row",style:"justify-content:space-between;flex-wrap:wrap"},canManage(m)&&!view.edit?el("button",{class:"btn sm",style:"background:#2e7d32;border-color:#2e7d32;color:#fff",onclick:()=>go("bhajan",{id:b.id,edit:1})},L("भजन एडिट करें","Edit bhajan")):el("span"),el("div",{class:"row",style:"gap:6px;align-items:center"},seg,el("button",{class:"btn o sm","aria-label":"अक्षर छोटे",onclick:()=>size(-3)},"अ−"),el("button",{class:"btn o sm","aria-label":"अक्षर बड़े",onclick:()=>size(3)},"अ+"))),
   m&&el("div",{class:"row",style:"justify-content:center"},avatar(m),el("b",null,m.name)),!view.edit&&el("button",{class:"btn",style:"width:100%;font-size:20px;padding:14px;margin:8px 0",onclick:()=>{const t=todayIds();sing(b.id,t.includes(b.id)?t:[b.id])}},L("⛶ पूरी स्क्रीन में गाएँ","⛶ Sing in full screen")),sub,msg,editBox||body,
   isTeam()?el("div",null,live===b.id?el("button",{class:"btn o",onclick:()=>setLive("")},"गाना पूरा हुआ"):el("button",{class:"btn",onclick:()=>{mySet=b.id;setLive(b.id);sing(b.id,todayIds())}},...ico("mic","अभी यह गा रहे हैं")),
    inProg?el("button",{class:"btn o",onclick:()=>toggleToday(b.id)},"आज की सूची से हटाएँ"):el("button",{class:"btn o",onclick:()=>toggleToday(b.id)},...ico("list","आज की सूची में जोड़ें")),cp):el("div",null,cp),
   canManage(m)&&!view.edit&&el("div",null,el("button",{class:"btn o sm",onclick:()=>go("bhajan",{id:b.id,edit:1})},L("एडिट करें","Edit")),confirmBtn("हटाएँ",async()=>{await remove("bhajans",b.id);c.f?go(c.f===2?"guest":"fest",{cat:c.k}):go("folder",{id:b.memberId})}))]},
 prog(){const ids=todayIds(),me=myMember();const groups=[];
  ids.forEach(id=>{const b=byId(bhajans,id);let g=groups.find(x=>x[0]===b.memberId);if(!g)groups.push(g=[b.memberId,[]]);g[1].push(b)});
  let n=0;const cp=el("button",{class:"btn",onclick:()=>copy(progText(),cp,"कॉपी हो गया — WhatsApp में पेस्ट करें")},...ico("copy","पूरी सूची कॉपी करें"));
  const mine=me?bhajans.filter(b=>b.memberId===me.id).sort((a,b)=>(a.cat>b.cat?1:a.cat<b.cat?-1:(a.no||0)-(b.no||0))):[];
  const d=new Date();
  return [el("h2",null,L("आज के भजन","Today's bhajans")),el("p",{style:"margin:-6px 0 8px;color:var(--mut)"},d.toLocaleDateString(ui==="en"?"en-GB":"hi-IN",{weekday:"long",day:"numeric",month:"long"})),liveCard(),
   groups.length?groups.map(([mid,l])=>{const m=byId(members,mid);return el("div",{class:"card tsec"},el("div",{class:"row"},avatar(m),el("div",null,el("b",{class:"uc",style:"display:block;font-size:18px"},m?m.name:""),el("small",{style:"color:var(--mut)"},l.length+L(" भजन"," bhajans")))),
     l.map(b=>el("button",{class:"tline",onclick:()=>sing(b.id,ids)},el("span",{class:"n"},String(++n)),el("b",{class:"uc"},b.title),el("small",{style:"color:var(--mut)"},tag(b)))))})
    :el("p",{class:"note"},L("आज के लिए अभी कोई भजन नहीं चुना गया। नीचे से अपने भजन चुनें।","No bhajans chosen for today yet. Choose your bhajans below.")),
   isTeam()&&(me?tickList(me,()=>scrollTo(0,0)):el("p",{class:"note"},L("आज के भजन चुनने के लिए पहले होम पर अपनी प्रोफ़ाइल बनाएँ।","To choose today's bhajans, first create your profile on Home."))),
   ids.length&&el("div",null,cp,admin&&confirmBtn("सूची खाली करें",async()=>setProg([])))]},
 invite(){
  const bf=el("input",{type:"file",accept:"image/*",hidden:""});bf.onchange=async()=>{const f=bf.files[0];if(!f)return;try{const cv=await shrink(f,1200);const img=cv.toDataURL("image/jpeg",.72);if(db)await db.doc("config/banner").set({img});else setBanner(img);alertBox("बैनर बदल गया।")}catch(e){alertBox("बैनर सेव नहीं हुआ।")}};
  const lf=el("input",{type:"file",accept:"image/*",hidden:""});lf.onchange=async()=>{const f=lf.files[0];if(!f)return;try{const cv=await shrink(f,256,true);const x=cv.getContext("2d");const t=document.createElement("canvas");t.width=t.height=256;const tx=t.getContext("2d");tx.fillStyle="#fff";tx.fillRect(0,0,256,256);tx.drawImage(cv,0,0);const img=t.toDataURL("image/jpeg",.85);if(db)await db.doc("config/logo").set({img});else setLogo(img);alertBox("लोगो लग गया।")}catch(e){alertBox("लोगो सेव नहीं हुआ।")}};
  const tl=LINK+"#team",gl=LINK+"#guest",wlk=LINK+"#live";const c1=el("button",{class:"btn",onclick:()=>copy(tl,c1)},...ico("copy","टीम लिंक कॉपी करें")),c2=el("button",{class:"btn",onclick:()=>copy(gl,c2)},...ico("copy","गेस्ट लिंक कॉपी करें"));
  const np=el("input",{type:"text",placeholder:"नया टीम पासवर्ड",id:"np"}),sp=el("button",{class:"btn",onclick:async()=>{const v=np.value.trim();if(v.length<4)return alertBox("कम से कम 4 अक्षर का पासवर्ड रखें।");sp.disabled=true;try{await db.doc("secret/main").set({team:v,at:Date.now()});np.value="";alertBox("नया पासवर्ड सेव हो गया। यह पासवर्ड सिर्फ़ टीम को बताएँ।")}catch(e){alertBox("पासवर्ड सेव नहीं हुआ।")}sp.disabled=false}},"पासवर्ड सेव करें");
  const ci=el("button",{class:"btn",onclick:()=>copy(inviteText(),ci,"कॉपी हो गया — WhatsApp में पेस्ट करें")},...ico("copy","निमंत्रण संदेश कॉपी करें"));
  return [el("h2",null,"QR कोड और लिंक"),
   el("div",{class:"card"},el("h3",{style:"margin-top:0"},L("निमंत्रण संदेश (WhatsApp के लिए)","Invitation message")),el("p",{class:"sample",style:"margin:0 0 6px"},L("ऐप की विशेषताएँ, लिंक और जुड़ने का तरीका — एक बार में कॉपी करें। इसमें पासवर्ड नहीं है।","Features, links and how to join — copy in one tap. No password inside.")),el("pre",{class:"invt"},inviteText()),ci,tourBtn()),
   el("button",{class:"btn big1",style:"width:100%;margin:6px 0 10px",onclick:a4Poster},"🖨 ",L("A4 पोस्टर — तीनों QR एक पेज पर (प्रिंट करें)","A4 poster — all 3 QR codes on one page (print)")),
   el("div",{class:"grid",style:"grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))"},
    el("div",{class:"card center"},el("span",{class:"badge",style:"background:#b5651d"},L("भक्त — LIVE भजन देखें","Devotees — watch LIVE")),el("p",null,L("मंदिर में आए भक्त स्कैन करें → जो भजन LIVE चल रहा है वह उनके फ़ोन पर अपने-आप दिखेगा","Devotees scan → the LIVE bhajan shows on their phone by itself")),qrBox(wlk)),
    el("div",{class:"card center"},el("span",{class:"badge",style:"background:var(--acc)"},"भजन टीम"),el("p",null,"टीम के नए सदस्य स्कैन करें → पासवर्ड डालें → अपनी फ़ोटो और नाम से प्रोफ़ाइल बनाएँ"),qrBox(tl),c1),
    el("div",{class:"card center"},el("span",{class:"badge",style:"background:#4f6b2a"},"अतिथि / Guest"),el("p",null,"अतिथि स्कैन करें → बिना पासवर्ड अतिथि भजन में अपना भजन डालें"),qrBox(gl),c2)),
   admin&&(binBox([...delM.map(x=>binRow(x.name,L("प्रोफ़ाइल · ","Profile · ")+daysLeft(x)+L(" दिन बाकी"," days left"),()=>restoreM(x))),...delB.filter(b=>!delM.some(x=>x.id===b.memberId)).map(b=>binRow(b.title,((byId(members,b.memberId)||{}).name||"")+" · "+daysLeft(b)+L(" दिन बाकी"," days left"),()=>restoreB(b)))],L("रीसायकल बिन (आयोजक)","Recycle bin (organiser)"))||el("p",{class:"sample"},L("रीसायकल बिन खाली है।","Recycle bin is empty."))),
   admin&&el("div",{class:"card"},el("h3",{style:"margin-top:0"},"टीम पासवर्ड"),el("p",{style:"margin:0"},"टीम पासवर्ड बदलना हो तो नया लिखें (पुराने सदस्य अंदर ही रहेंगे):"),el("label",{for:"np"},"नया पासवर्ड"),np,sp),
   admin&&el("div",{class:"card"},el("h3",{style:"margin-top:0"},"भगवान जी के फ़ोल्डर की तस्वीरें"),el("p",{class:"sample"},"हर फ़ोल्डर पर भगवान जी की तस्वीर लगाएँ। फ़ोन की गैलरी से अच्छी, साफ़ तस्वीर चुनें। सभी सदस्यों को यही दिखेगी।"),
   el("div",{class:"cgrid"},CATS.filter(c=>!c.f).map(c=>{const fi=el("input",{type:"file",accept:"image/*",hidden:""});fi.onchange=async()=>{const f=fi.files[0];fi.value="";if(!f)return;try{const cv=await cropper(f,{aspect:3/4,max:600,title:c.n+L(" — तस्वीर ठीक करें"," — adjust picture")});if(!cv)return;await db.doc("config/deity_"+c.k).set({img:cv.toDataURL("image/jpeg",.8),at:Date.now()});alertBox(c.n+" की तस्वीर लग गई ✓")}catch(e){alertBox("तस्वीर सेव नहीं हुई।")}};
    return el("div",null,el("button",{class:"cat"+(dimg[c.k]?" pic":""),style:dstyle(c),onclick:()=>fi.click()},el("i",{"aria-hidden":"true"},c.g),c.s,el("small",null,dimg[c.k]?"✓ बदलें":"तस्वीर लगाएँ")),fi,dimg[c.k]?el("button",{class:"btn o sm",style:"width:100%;margin-top:4px",onclick:async()=>{await db.doc("config/deity_"+c.k).delete();alertBox("तस्वीर हटा दी।")}},"हटाएँ"):"")}))),
   admin&&el("div",{class:"card"},el("h3",{style:"margin-top:0"},"आयोजक के लिए"),el("p",null,"मंदिर का अपना बैनर लगाएँ — ऊपर की तस्वीर बदल जाएगी।"),el("button",{class:"btn o",onclick:()=>bf.click()},...ico("gal","बैनर बदलें")),bf,el("button",{class:"btn o",onclick:()=>lf.click()},...ico("gal","लोगो लगाएँ")),lf),
   admin&&tpAdminCard(),
   hsCard(),
   adminCard(),el("div",{class:"center",style:"margin-top:14px"},logoutBtn())]}
};

async function logout(){if(!confirm(L("लॉग आउट करें? आपकी प्रोफ़ाइल और भजन सुरक्षित रहेंगे — दोबारा पासवर्ड डालकर अंदर आ सकते हैं।","Log out? Your profile and bhajans stay safe.")))return;
 if(db){await Promise.all(["teamKeys/","adminKeys/"].map(p=>db.doc(p+uid).delete().catch(()=>{})))}admin=false;setRole("");view={p:"gate"};try{history.replaceState({v:view},"")}catch(e){}render(true);scrollTo(0,0);
 setTimeout(()=>alertBox(L("लॉग आउट हो गए। आपकी प्रोफ़ाइल और भजन सुरक्षित हैं — टीम या आयोजक पासवर्ड डालकर फिर अंदर आएँ।","Logged out. Your profile is safe — enter a password to come back in.")),200)}
const logoutBtn=()=>el("button",{class:"btn o sm lout",onclick:logout},svgI(IC.lock),L("लॉग आउट","Log out")+(admin?L(" (आयोजक)"," (Admin)"):""));
function adminCard(){if(admin)return el("div",{class:"card"},el("b",null,"आप आयोजक (Admin) के रूप में खुले हैं"),el("p",{style:"margin:4px 0"},"आप किसी का भी भजन / फ़ोल्डर सुधार या हटा सकते हैं, पासवर्ड, बैनर और लोगो बदल सकते हैं।"),
  el("button",{class:"btn o sm",onclick:async()=>{try{await db.doc("adminKeys/"+uid).delete()}catch(e){}admin=false;render(true)}},"Admin से बाहर निकलें"));
 const ap=el("input",{type:"password",id:"ap",placeholder:"आयोजक पासवर्ड",style:"width:100%;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:17px Hind,sans-serif;margin:4px 0"});
 const go2=async()=>{if(!db)return alertBox(dbErr||"डेटा से नहीं जुड़े।");try{await db.doc("adminKeys/"+uid).set({pw:ap.value.trim(),at:Date.now()})}catch(e){ap.value="";return alertBox(e&&e.code==="permission-denied"?"आयोजक पासवर्ड गलत है।":"अभी जाँच नहीं हो पाई — इंटरनेट देखें।")}admin=true;render(true)};
 ap.onkeydown=e=>{if(e.key==="Enter")go2()};
 return el("details",{class:"card"},el("summary",{style:"cursor:pointer;font-weight:700"},"आयोजक (Admin)"),el("p",{style:"margin:6px 0"},"सिर्फ़ आयोजक के लिए — टीम पासवर्ड, बैनर, लोगो बदलने और किसी का भी भजन सुधारने के लिए।"),el("label",{for:"ap"},"आयोजक पासवर्ड"),ap,el("button",{class:"btn",onclick:go2},"खोलें"))}
let deferredInstall=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;const b=$("#inst");if(b)b.hidden=false;document.querySelectorAll(".instbtn").forEach(x=>x.hidden=false)});
async function doInstall(){if(!deferredInstall)return;deferredInstall.prompt();try{await deferredInstall.userChoice}catch(e){}deferredInstall=null;$("#inst").hidden=true;document.querySelectorAll(".instbtn").forEach(x=>x.hidden=true)}
$("#inst").onclick=doInstall;
function applyUi(){document.documentElement.lang=ui==="en"?"en":"hi";$("#uil").textContent=ui==="en"?"हिंदी":"English";$("header.top b").textContent=ui==="en"?"EHMCC Bhajan Team":"EHMCC भजन टीम";const ib=$("#inst");if(ib)ib.textContent=L("⬇ ऐप लगाएँ","⬇ Install app")}
$("#hbell").onclick=bellTap;
$("#uil").onclick=()=>{ui=ui==="en"?"hi":"en";try{localStorage.setItem("ehmccUi",ui)}catch(e){}
 lang=ui==="en"?"ro":"hi";try{localStorage.setItem("ehmccLang",lang)}catch(e){}applyUi();render(true)};
applyUi();
function hsCard(close){if(matchMedia("(display-mode: standalone)").matches||navigator.standalone)return null;return el("div",{class:"card hs"},el("h3",{style:"margin-top:0"},"फ़ोन की होम स्क्रीन पर ऐप की तरह लगाएँ"),
 el("button",{class:"btn instbtn",hidden:deferredInstall?null:"",onclick:doInstall},"⬇ एक टैप में ऐप लगाएँ"),
 el("ul",null,el("li",null,el("b",null,"Android (Chrome): "),L("ऊपर ⋮ मेनू → \"होम स्क्रीन पर जोड़ें\" / \"Add to Home screen\"","⋮ menu at the top → \"Add to Home screen\"")),el("li",null,el("b",null,"iPhone (Safari): "),L("नीचे शेयर बटन → \"Add to Home Screen\"","Share button at the bottom → \"Add to Home Screen\""))),
 el("p",{style:"margin:0"},L("होम स्क्रीन पर मंदिर के लोगो वाला \"EHMCC भजन\" ऐप आ जाएगा — उससे सीधे खुलेगा, कोई लॉग-इन नहीं।","The \"EHMCC भजन\" app with the temple logo appears on your home screen — it opens directly, no login.")),close&&el("button",{class:"btn o sm",onclick:close},"समझ गए"))}
setTimeout(loadNit,300);
function setLogo(img){if(img&&/^data:image\/jpeg;base64,/.test(img))$("#logo").replaceChildren(el("img",{src:img,alt:"EHMCC लोगो"}))}
function setBanner(img){const b=$("#banner");if(img&&/^data:image\/jpeg;base64,/.test(img)){b.replaceChildren(el("img",{src:img,alt:"EHMCC भजन टीम"}))}}

let shown="",lastMe="";
const NAV=()=>[["home","home",L("होम","Home")],["prog","list",L("आज के भजन","Today")],["attend","tick",L("उपस्थिति","Attendance")],["all","book",L("सभी भजन","All bhajans")],["invite","add",L("QR / जोड़ें","QR / Invite")]];
const GNAV=()=>[["home","home",L("होम","Home")],["prog","list",L("आज के भजन","Today")],["all","book",L("सभी भजन","All bhajans")],["gate","lock",L("टीम में आएँ","Join team")]];
const TEAMONLY=["invite","attend","dev","reviews"];
let wLang="hi";try{wLang=localStorage.getItem("ehmccLang")||"hi"}catch(e){}if(!LCODES.includes(wLang))wLang="hi";let wZoom=1;
function watchLyr(b){if(bImgs(b).length)return photoLyr(b);const box=el("div",{class:"wlyr"}),k=cat(b.cat).c,pl=!!b.nitya;
 const put=(t,x,ro)=>{const n=el("div",{class:"lyr"+(ro?" "+ro:"")});paintLyr(n,x,k,pl,t);box.replaceChildren(n)};
 if(wLang==="hi"&&!needsConv(b))put(b.title,b.text,false);else{box.append(el("p",{class:"note"},L("भाषा बदल रहे हैं…","Changing language…")));translated(b,wLang).then(r=>put(r.title,r.text,wLang),()=>put(b.title,b.text,false))}
 box.style.setProperty("--rfs",Math.round(22*wZoom)+"px");return box}
pages.jap=()=>[el("h2",{class:"center",style:"margin:6px 0"},"🙏 ",L("जय श्री हनुमान","Jai Shri Hanuman")),japPage()];
pages.watch=()=>{const lb=live&&findB(live),lm=lb&&byId(members,lb.memberId),n=nextSess(),ids=todayIds();
 const lch=langPick(()=>wLang,k=>{wLang=k;try{localStorage.setItem("ehmccLang",k)}catch(e){}render(true)});
 const zb=(t,f)=>el("button",{class:"btn o sm",onclick:()=>{wZoom=Math.max(.7,Math.min(2,wZoom*f));render(true)}},t);
 return [el("div",{class:"whead"},el("b",null,"🙏 ",L("भजन — लाइव","Bhajan — LIVE")),el("small",null,L("जो भजन अभी गाया जा रहा है, वह यहाँ अपने-आप दिखेगा","The bhajan being sung now appears here by itself"))),
  lb?[el("div",{class:"wlive"},el("span",{class:"dot"},"LIVE"),el("div",{style:"flex:1;min-width:0"},el("b",{class:"uc",style:"display:block"},lb.title),lm&&el("small",null,lm.name+L(" गा रहे हैं"," is singing")))),
   el("div",{class:"row",style:"justify-content:space-between;align-items:center;margin:8px 0"},lch,el("div",{class:"row",style:"gap:6px"},zb("A−",1/1.15),zb("A+",1.15))),
   el("div",{class:"card wcard"},el("div",{class:"ttl"},lb.title),stLine(lb),watchLyr(lb)),(wAS.id!==lb.id?(wAS.id=lb.id,wAS.arm(4000)):0,wAS.el)]
  :[(wAS.id=null,wAS.stop(),null),el("div",{class:"card center wwait"},el("div",{style:"font-size:46px"},"🪔"),el("h3",null,L("अभी कोई भजन LIVE नहीं है","No bhajan is LIVE right now")),
    el("p",null,L("जैसे ही गायक 'LIVE' दबाएँगे, भजन इसी पेज पर अपने-आप खुल जाएगा। पेज खुला रखें।","As soon as a singer taps LIVE, the bhajan opens on this page by itself. Keep this page open.")),
    n&&el("p",{class:"note"},L("अगला भजन: ","Next bhajan: "),el("b",null,fmtS(n.s)),sLine(n.s)?" · "+sLine(n.s):"")),
   ids.length?[el("h3",{style:"margin:14px 4px 6px"},L("आज के भजन","Today's bhajans")),ids.map(id=>{const b=findB(id),m=b&&byId(members,b.memberId);return b&&el("button",{class:"card wrow",onclick:()=>sing(id,ids)},el("b",{class:"uc"},b.title),m&&el("small",null,m.name))})]:null],
  japCard(),el("p",{class:"center",style:"margin-top:18px"},el("button",{class:"hlink",onclick:()=>{view={p:"gate"};render(true)}},L("भजन गायक हैं? यहाँ से जुड़ें","Are you a singer? Join here")))]};
function render(force){paintBell();if((isTeam()||role==="guest")&&!document.querySelector(".tour")){let seen="1";try{seen=localStorage.getItem("ehmccTour")}catch(e){}if(!seen)setTimeout(()=>{if(!document.querySelector(".tour"))tour()},900)}if(ui==="en")queueMicrotask(()=>trNode(document.body));
 if(!isTeam()){if(role==="bhakt"&&view.p!=="gate"&&view.p!=="watch"&&view.p!=="jap")view={p:"watch"};else if(role!=="guest"&&role!=="bhakt"&&view.p!=="gate")view={p:"gate"};else if(role==="guest"&&(TEAMONLY.includes(view.p)||(view.p==="join"&&!(view.edit&&(byId(members,view.edit)||{}).guest))))view={p:"home"}}
 const p=view.p,key=p+(view.id||"")+(view.cat||"")+(view.edit||"");
 const tab={jap:"home",reviews:"home",ppl:"home",dev:"home",folder:"home",cat:"home",join:"home",fest:"home",guest:"home",bhajan:"all",nitya:"home"}[p]||p;
 const navs=isTeam()?NAV():role==="guest"?GNAV():[];
 $("#nav").hidden=!navs.length;$("#nav").replaceChildren(...navs.map(([k,i,t])=>el("button",{class:tab===k?"sel":"",onclick:()=>go(k)},svgI(IC[i]),t)));
 const meNow=!!myMember()+"|"+!!myMember(true)+"|"+isTeam();if(meNow!==lastMe){lastMe=meNow;force=true}
 const a=$("#app"),dirty=[...a.querySelectorAll("textarea,input[type=text]:not(#q)")].some(i=>i.value);
 if(!force&&document.querySelector(".crop"))return;
 if(!force&&key===shown&&(dirty||a.querySelector("img[alt='आपकी फ़ोटो'],[data-tick='1']")))return;
 shown=key;
 a.replaceChildren(...pages[p]().flat(2).filter(Boolean));
 const tb=p!=="home"&&p!=="gate"&&p!=="watch"?el("div",{class:"topbar"},el("button",{class:"btn o sm",onclick:back},L("← वापस","← Back")),el("button",{class:"btn sm",onclick:()=>go(isTeam()||role==="guest"?"home":"watch")},svgI(IC.home),L("होम","Home"))):null,lbr=p!=="gate"&&p!=="watch"?liveBar():null;if(tb||lbr)a.prepend(el("div",{class:"stick"},lbr,tb));
 awake(p==="bhajan"||p==="watch");
 if(!db&&loaded)a.prepend(el("p",{class:"note warn"},dbErr||"डेटा से नहीं जुड़ पाया — इंटरनेट देखें।"));
}

{const h=location.hash.slice(1);if(h==="live"){if(!role)setRole("bhakt");view={p:"watch"}}else if(h==="attend"&&role==="team")view={p:"attend"};else if(h==="guest"&&role!=="team"){setRole("guest");view={p:"home"}}else if(h==="team"&&role!=="team")view={p:"gate",focus:1}}
try{history.replaceState({v:view},"")}catch(e){}
render(true);
{let dk=new Date().toDateString();setInterval(()=>{const k=new Date().toDateString();if(k!==dk){dk=k;render()}},60000)}
(async()=>{
 try{const cfg=window.EHMCC_FIREBASE;if(!cfg||!cfg.projectId)throw{user:"ऐप की सेटिंग अभी पूरी नहीं हुई है (डेटाबेस नहीं जुड़ा)। आयोजक से संपर्क करें।"};
  if(!window.firebase)throw{user:"इंटरनेट धीमा है — डेटा नहीं जुड़ पाया। पेज दोबारा खोलें।"};
  firebase.initializeApp(cfg);const fdb=firebase.firestore();try{await fdb.enablePersistence({synchronizeTabs:true})}catch(e){}
  const au=firebase.auth();const u=await new Promise(ok=>{const off=au.onAuthStateChanged(x=>{if(x){off();ok(x)}});au.signInAnonymously().catch(()=>{off();ok(null)})});
  if(!u)throw{user:"ऐप जुड़ नहीं पाया (पहचान चालू नहीं)। आयोजक से संपर्क करें।"};uid=u.uid;
  db=fdb;startSubs();
  const has=async p=>{try{return (await fdb.doc(p).get()).exists}catch(e){return null}};
  const [t,a]=await Promise.all([has("teamKeys/"+uid),has("adminKeys/"+uid)]);admin=!!a;
  if(t||a){if(role!=="team")setRole("team")}else if(t===false&&role==="team"){setRole("");view={p:"gate"}}}catch(e){dbErr=e.user||"डेटा नहीं जुड़ पाया।"}
 loaded=1;
 render(true);
})();
let subsOn=false;function startSubs(){if(subsOn||!db)return;subsOn=true;{const sub=(c,f)=>db.collection(c).onSnapshot(q=>{if(c==="members"&&(!q.metadata.fromCache||q.docs.length))mLoaded=true;f(q.docs.map(x=>({id:x.id,...x.data()})).sort((a,b)=>(a.at||0)-(b.at||0)));render()},e=>{dbErr=L("डेटा नहीं खुल पाया (","Could not open data (")+(e&&e.code||"")+L(")। आयोजक से संपर्क करें।","). Please contact the organiser.");alertBox(dbErr)});
  sub("members",v=>{v=v.filter(m=>!m.sample);members=v.filter(m=>!m.del);delM=v.filter(m=>m.del)});sub("bhajans",v=>{v=v.filter(b=>!b.sample).map(normB);bhajans=v.filter(b=>!b.del);delB=v.filter(b=>b.del)});
  setTimeout(purgeOld,20000);
  db.doc("live/now").onSnapshot(x=>{const d=x.exists?x.data():{};liveRaw=d.bhajanId||null;liveAt=d.at||0;liveTick(true)},()=>{});
  db.doc("program/today").onSnapshot(x=>{const d=x.exists?x.data():{};prog=[...(d.ids||[])];progDay=d.day||"";progStart=d.start||0;render()},()=>{});
  db.doc("config/sched").onSnapshot(x=>{const d=x.exists?x.data():{},ds=a=>Array.isArray(a)?a.filter(y=>typeof y==="string"&&/^\d{4}-\d\d-\d\d$/.test(y)):[];const st=v=>typeof v==="string"?v.slice(0,120):"",tm=v=>typeof v==="string"&&/^\d\d:\d\d$/.test(v)?v:"",ob=v=>v&&typeof v==="object"?{t:st(v.t),alt:st(v.alt),time:st(v.time),place:st(v.place),note:st(v.note),t1:tm(v.t1),t2:tm(v.t2)}:{},inf={};if(d.info&&typeof d.info==="object")Object.entries(d.info).forEach(([k,v])=>{if(/^\d{4}-\d\d-\d\d$/.test(k))inf[k]=ob(v)});
   SCH={days:Array.isArray(d.days)?d.days.filter(n=>Number.isInteger(n)&&n>=0&&n<7):[0,2],off:ds(d.off),extra:ds(d.extra),info:inf,def:ob(d.def)};render()},()=>{});
  db.doc("config/banner").onSnapshot(x=>{if(x.exists)setBanner(x.data().img)},()=>{});
  CATS.filter(c=>!c.f).forEach(c=>db.doc("config/deity_"+c.k).onSnapshot(x=>{const i=x.exists?x.data().img:"";if(i&&/^data:image\/jpeg;base64,/.test(i))dimg[c.k]=i;else delete dimg[c.k];render()},()=>{}));
  db.doc("config/tanpura").onSnapshot(x=>{const d=x.exists?x.data():null;TPR=d&&typeof d.a==="string"&&d.a.length>2e4&&Number.isInteger(d.k)&&d.k>=0&&d.k<12&&d.sr>=8000&&d.sr<=48000?{a:d.a,sr:d.sr,k:d.k,at:d.at||0}:null;if(view.p==="invite")render(true)},()=>{});
  db.doc("config/logo").onSnapshot(x=>{if(x.exists)setLogo(x.data().img)},()=>{});}}
(()=>{
 if("serviceWorker" in navigator){const had=!!navigator.serviceWorker.controller;let rl=false;
  const regSW=()=>navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{r.update().catch(()=>{});document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")r.update().catch(()=>{})})}).catch(()=>{});
  // register after the page has loaded, so saving the offline copy does not slow the first opening
  if(document.readyState==="complete")setTimeout(regSW,2500);else addEventListener("load",()=>setTimeout(regSW,2500));
  const tryRl=()=>{if(had&&!rl&&!document.querySelector(".reader,.crop")&&!document.querySelector("textarea:not(:placeholder-shown)")){rl=true;location.reload();return true}};let pend=false;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(!tryRl())pend=true});document.addEventListener("visibilitychange",()=>{if(pend&&document.visibilityState==="visible")tryRl()});setInterval(()=>{if(pend)tryRl()},4000)}
})();
}
