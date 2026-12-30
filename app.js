const strings={"en": ["Room code", "Copy code", "Copied", "Share the seven-character code. It expires in ten minutes. Friendly matches do not change Elo.", "Room unavailable. Check the code or ask for a new invitation.", "Friends", "Join"], "ru": ["Код комнаты", "Скопировать код", "Скопировано", "Поделитесь кодом из семи символов. Он действует 10 минут. Рейтинг не меняется.", "Комната недоступна. Проверьте код или запросите новое приглашение.", "Друзья", "Присоединиться"], "uk": ["Код кімнати", "Копіювати код", "Скопійовано", "Поділіться кодом із 7 символів. Він діє 10 хвилин. Рейтинг не зміниться.", "Кімната недоступна. Перевірте код або попросіть нове запрошення.", "Друзі", "Приєднатися"], "uz": ["Xona kodi", "Kodni nusxalash", "Nusxalandi", "7 belgili kodni ulashing. U 10 daqiqa amal qiladi. Elo o‘zgarmaydi.", "Xona mavjud emas. Kodni tekshiring yoki yangi taklif so‘rang.", "Do‘stlar", "Qo‘shilish"], "kk": ["Бөлме коды", "Кодты көшіру", "Көшірілді", "7 таңбалы кодты бөлісіңіз. Ол 10 минут жарамды. Elo өзгермейді.", "Бөлме қолжетімсіз. Кодты тексеріңіз немесе жаңа шақыру сұраңыз.", "Достар", "Қосылу"], "kaa": ["Бөлме коды", "Кодты көширип алыў", "Көширилди", "7 белгили кодты бөлисиң. Ол 10 минут жарамлы. Elo өзгермейди.", "Бөлмеге кирип болмайды. Кодты тексериң ямаса жаңа шақырыў сораң.", "Дослар", "Қосылыў"], "tr": ["Oda kodu", "Kodu kopyala", "Kopyalandı", "7 karakterli kodu paylaş. 10 dakika geçerli. Elo değişmez.", "Odaya erişilemiyor. Kodu kontrol et veya yeni davet iste.", "Arkadaşlar", "Katıl"], "es": ["Código de sala", "Copiar código", "Copiado", "Comparte el código de 7 caracteres. Caduca en 10 minutos. El Elo no cambia.", "Sala no disponible. Comprueba el código o pide otra invitación.", "Amigos", "Unirse"], "pt-BR": ["Código da sala", "Copiar código", "Copiado", "Compartilhe o código de 7 caracteres. Vale por 10 minutos. Não altera o Elo.", "Sala indisponível. Confira o código ou peça outro convite.", "Amigos", "Entrar"], "fr": ["Code du salon", "Copier le code", "Copié", "Partagez le code de 7 caractères. Valable 10 minutes. Sans effet sur l’Elo.", "Salle indisponible. Vérifiez le code ou demandez une nouvelle invitation.", "Amis", "Rejoindre"], "de": ["Raumcode", "Code kopieren", "Kopiert", "Teile den 7-stelligen Code. Er gilt 10 Minuten. Elo bleibt gleich.", "Raum nicht verfügbar. Prüfe den Code oder bitte um eine neue Einladung.", "Freunde", "Beitreten"], "it": ["Codice stanza", "Copia codice", "Copiato", "Condividi il codice di 7 caratteri. Vale 10 minuti. Elo invariato.", "Stanza non disponibile. Verifica il codice o richiedi un nuovo invito.", "Amici", "Entra"], "pl": ["Kod pokoju", "Kopiuj kod", "Skopiowano", "Udostępnij kod z 7 znaków. Jest ważny 10 minut. Elo się nie zmienia.", "Pokój niedostępny. Sprawdź kod lub poproś o nowe zaproszenie.", "Znajomi", "Dołącz"], "ar": ["رمز الغرفة", "نسخ الرمز", "تم النسخ", "شارك الرمز المكون من ٧ خانات. صلاحيته ١٠ دقائق ولا يتغير التصنيف.", "الغرفة غير متاحة. تحقق من الرمز أو اطلب دعوة جديدة.", "الأصدقاء", "انضمام"], "hi": ["कमरे का कोड", "कोड कॉपी करें", "कॉपी हो गया", "7 अक्षरों का कोड साझा करें। यह 10 मिनट तक मान्य है। Elo नहीं बदलेगा।", "कमरा उपलब्ध नहीं है। कोड जाँचें या नया निमंत्रण माँगें।", "दोस्त", "जुड़ें"], "id": ["Kode ruang", "Salin kode", "Disalin", "Bagikan kode 7 karakter. Berlaku 10 menit. Elo tidak berubah.", "Ruang tidak tersedia. Periksa kode atau minta undangan baru.", "Teman", "Gabung"], "vi": ["Mã phòng", "Sao chép mã", "Đã sao chép", "Chia sẻ mã 7 ký tự. Có hiệu lực 10 phút. Không đổi Elo.", "Phòng không khả dụng. Kiểm tra mã hoặc xin lời mời mới.", "Bạn bè", "Tham gia"], "th": ["รหัสห้อง", "คัดลอกรหัส", "คัดลอกแล้ว", "แชร์รหัส 7 ตัว ใช้ได้ 10 นาที ไม่กระทบ Elo", "เข้าห้องไม่ได้ ตรวจสอบรหัสหรือขอคำเชิญใหม่", "เพื่อน", "เข้าร่วม"], "ja": ["ルームコード", "コードをコピー", "コピーしました", "7文字のコードを共有してください。有効期限は10分でレートは変わりません。", "ルームに入れません。コードを確認するか、招待を送り直してもらってください。", "フレンド", "参加"], "ko": ["방 코드", "코드 복사", "복사됨", "7자리 코드를 공유하세요. 10분 동안 유효하며 점수는 바뀌지 않습니다.", "방에 입장할 수 없습니다. 코드를 확인하거나 새 초대를 요청하세요.", "친구", "참여"], "zh-Hans": ["房间码", "复制房间码", "已复制", "分享 7 位房间码，10 分钟内有效。友谊赛不影响积分。", "房间不可用。请检查房间码或索取新邀请。", "好友", "加入"], "zh-Hant": ["房間代碼", "複製房間代碼", "已複製", "分享 7 位房間代碼，10 分鐘內有效。友誼賽不影響積分。", "無法進入房間。請確認代碼或索取新邀請。", "好友", "加入"]};
const instructions={"en": "In TAMOKI, open Friends → Join and enter this code. Room codes expire after 10 minutes. If the room has closed, ask your friend for a new link.", "ru": "В TAMOKI открой «Друзья» → «Присоединиться» и введи код. Код действует 10 минут. Если комната закрылась, попроси друга прислать новую ссылку.", "uz": "TAMOKI’da «Do‘stlar» → «Qo‘shilish» bo‘limini oching va kodni kiriting. Kod 10 daqiqa amal qiladi. Xona yopilgan bo‘lsa, do‘stingizdan yangi havola so‘rang.", "kaa": "TAMOKI ойынында «Дослар» → «Қосылыў» бөлимин ашың ҳәм кодты киргизиң. Код 10 минут жарамлы. Бөлме жабылған болса, досыңыздан жаңа силтеме сораң."};
const el=id=>document.getElementById(id), page=document.documentElement.lang, languages=['en','ru','uz','kaa']
let pref
try {pref=localStorage.getItem('tamoki.lang')}catch{}
const detected=navigator.languages.flatMap(t=>[t,t.startsWith('zh')?(/Hant|TW|HK/.test(t)?'zh-Hant':'zh-Hans'):t.startsWith('pt')?'pt-BR':t.split('-')[0]]).find(t=>strings[t])||'en'
const q=new URLSearchParams(location.search),path=location.pathname,short=path.match(/^\/([0-9a-f]{7})$/i)?.[1]
const room=q.has('code')||!['/',...languages.map(l=>'/'+l+'/')].includes(path)
const key=languages.includes(pref)?pref:detected
if(room&&languages.includes(key)&&key!==page&&(path==='/'||short)&&!location.hash&&((short&&!q.size)||path==='/')){
 document.documentElement.lang=key
 fetch('/'+key+'/').then(r=>r.text()).then(html=>{
 const langPage=new DOMParser().parseFromString(html,'text/html')
 for(const selector of ['nav a:last-child','footer','#back'])document.querySelector(selector).replaceWith(langPage.querySelector(selector))
 }).catch(()=>{})
}
if(path==='/'&&!room&&languages.includes(key)&&key!=='en')location.replace('/'+key+'/'+location.hash)
el('lang').onchange=e=>{
 const lang=e.target.value
 try{localStorage.setItem('tamoki.lang',lang)}catch{}
 if(!room)location.assign('/'+lang+'/')
 else if(lang!==page)location.assign('/'+lang+'/?'+(short&&!q.size?'code='+short:q.has('code')?q:'code='))
}
if(room){
 document.body.className='room'
 el('details').hidden=true;document.querySelector('.actions').hidden=true
 const lang=path==='/'||short?key:page
 el('lang').value=languages.includes(lang)?lang:page
 const [label,copy,done,info,invalid,friend,join]=strings[lang]
 const v=short||q.get('code')||''
 const valid=!location.hash&&(short?!q.size:q.size===1&&['/',...languages.map(l=>'/'+l+'/')].includes(path))&&/^[a-f0-9]{7}$/i.test(v)
 document.querySelector('main section').lang=lang
 document.querySelector('main section').dir=lang==='ar'?'rtl':'ltr'
 el('label').textContent=valid?label:invalid
 el('info').textContent=valid?(instructions[lang]||friend+' → '+join+'. '+info):''
 if(valid){
 const b=el('copy'),code=el('code')
 code.hidden=b.hidden=false;code.textContent=v.toUpperCase();b.textContent=copy
 b.onclick=async()=>{try{await navigator.clipboard.writeText(code.textContent);b.textContent=done}catch{const r=document.createRange();r.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(r)}}
 }else el('back').hidden=false
}
const d=document.querySelector('dialog'),video=d.querySelector('video')
el('play').onclick=()=>{d.showModal();video.play().catch(()=>{})}
el('close').onclick=()=>d.close()
d.onclose=()=>video.pause()
el('share').onclick=async()=>{
 const url='https://tamoki.app/'
 try{if(navigator.share)await navigator.share({title:'TAMOKI',url})
 else{await navigator.clipboard.writeText(url);el('share').textContent=ui[2]}}
 catch(e){if(e.name!=='AbortError')el('share').textContent=url}
}

if(!room){
const menu=el('menu'),label=menu.ariaLabel,nav=el('links'),links=[...nav.querySelectorAll('a[href^="#"]')]
function toggle(on){
 menu.setAttribute('aria-expanded',String(on))
 menu.ariaLabel=on?menu.dataset.close:label
 menu.textContent=on?'×':'☰'
 nav.classList.toggle('open',on)
}
menu.onclick=()=>{toggle(!nav.classList.contains('open'));if(nav.classList.contains('open'))links[0].focus()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggle(false)})
function active(){let key=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.48).pop()
for(let a of links)if(a===key)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
addEventListener('scroll',active,{passive:true});active()
for(let b of document.querySelectorAll('#rivals button'))b.onclick=()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')
const mini=el('mini'),steps=[...el('steps').children]
steps.forEach((b,i)=>b.onclick=()=>{
 for(let c of steps)c.setAttribute('aria-pressed',String(b===c))
 mini.dataset.step=i
 mini.style.setProperty('--x','0%')
 mini.classList.remove('go')
 void mini.offsetWidth
 mini.classList.add('go')
 el('hint').textContent=i?b.textContent.slice(3):hint
})
const hint=el('hint').textContent
for(const [i,b] of [...mini.querySelectorAll('button')].entries())b.onclick=()=>{
 mini.dataset.step='done';mini.style.setProperty('--x',[-100,100,0][i]+'%')
 mini.style.setProperty('--y',i===2?'-100%':'0%')
 el('hint').textContent=b.ariaLabel
 steps[0].focus({preventScroll:true})
}
let ob=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('seen',e.isIntersecting)))
document.querySelectorAll('figure,.secret,#mini,#review').forEach(e=>ob.observe(e))
document.onvisibilitychange=()=>document.body.classList.toggle('paused',document.hidden)
}
if(room)document.querySelector('.brand').href='/'+page+'/'
else document.querySelector('.brand').href='#top'
