'use strict'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],langs=['ru','kk','en']
let l=Math.max(0,langs.indexOf(localStorage.getItem('lang'))),tab=0,news=[]
const t=s=>s.split('|')[l]||s.split('|')[0],esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const title='Центр правового просвещения населения|Халықты құқықтық ағарту орталығы|Center of Legal Education of the Population'
const email='timuravenov2@gmail.com', insta='https://www.instagram.com/zan_zaman.kz/',author='https://www.instagram.com/avenovtimur/',tok='https://www.tiktok.com/@pravovkadre'
const links=['Правовая помощь|Құқықтық көмек|Legal help','Обучение|Оқу|Courses','Проекты|Жобалар|Projects','Медиатека|Медиатека|Media','О центре|Орталық туралы|About us','Партнёрам|Серіктестерге|For partners']
const ids=['help','learn','projects','press','about','partners']
const req=['Консультация|Кеңес алу|Consultation','Запись на мероприятие|Іс-шараға жазылу|Event registration','Вступление в Центр|Орталыққа мүше болу|Membership','Предложить сотрудничество|Серіктестік ұсыну|Propose a partnership','Запросить документы|Құжаттарды сұрату|Request documents']
const icons={
family:'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17 4q6 3 0 7m1 4q4 1 4 6',
work:'M3 6h18q1 0 1 2v11q0 2-2 2H4q-2 0-2-2V8q0-2 1-2ZM8 6V3h8v3M2 11q9 4 20 0m-10 1v3',
home:'M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7',
safe:'M12 2l9 4v5q0 7-9 11Q3 18 3 11V6zM8 12l3 3 5-6',
web:'M5 17H3V4h18v13h-2M9 21h6m-3-4v4M8 17h8v-6H8zm2-6V9a2 2 0 0 1 4 0v2',
rights:'M12 2v19M6 21h12M3 6l9-2 9 2M5 6l-4 9h8zm14 0-4 9h8zM1 15q4 5 8 0m6 0q4 5 8 0',
support:'M2 7l10 2 10-2M12 9v5m-6 8 6-8 6 8M14 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
doc:'M5 2h10l5 5v15H5zM14 2v6h6M9 12h7m-7 5h5',
eye:'M1 12Q12-4 23 12 12 28 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
arrow:'M3 12h18m-7-7 7 7-7 7',ai:'M10 3q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9Zm9-2v6m-3-3h6m-3 13v5m-2.5-2.5h5',menu:'M2 6h20M2 12h20M2 18h20'}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`
const law=k=>'https://adilet.zan.kz/'+(l===1?'kaz':'rus')+'/docs/'+k
const topics=[
['family','Семейное право|Отбасы құқығы|Family law','Алименты, развод, права ребёнка|Алимент, ажырасу, бала құқығы|Child support, divorce, children','алимент брак развод дети ребёнок бала неке child divorce',
'По вопросу содержания ребёнка уточните, есть ли соглашение между родителями. Соберите сведения о расходах и платежах. Обязанности родителей описаны в статье 138 Кодекса о браке и семье.|Баланы асырау бойынша ата-аналар арасында келісім бар-жоғын анықтаңыз. Шығындар мен төлемдер туралы деректерді жинаңыз. Неке және отбасы туралы кодекстің 138-бабын қараңыз.|For child support, check for a parental agreement. Collect expense and payment records. See Article 138 of the Marriage and Family Code.','K1100000518'],
['work','Трудовое право|Еңбек құқығы|Employment','Зарплата, договор, увольнение|Жалақы, шарт, жұмыстан шығу|Pay, contracts, dismissal','работа работодатель зарплат труд уволь отпуск жалақы еңбек жұмыс pay fired salary job',
'Сравните условия трудового договора с расчётными листками и приказами работодателя. Запишите даты и суммы расхождений. Содержание договора описано в статье 28 Трудового кодекса.|Еңбек шартын есеп айырысу парақтарымен және бұйрықтармен салыстырыңыз. Сәйкессіздік күндері мен сомаларын жазыңыз. Еңбек кодексінің 28-бабын қараңыз.|Compare your contract with payslips and employer orders. Note dates and discrepancies. Article 28 of the Labour Code covers contract contents.','K1500000414'],
['home','Жилищное право|Тұрғын үй құқығы|Housing','Аренда, жильё, ОСИ|Жалдау, баспана, МИБ|Rent, housing, owners’ associations','квартир дом аренда жиль оси жкх пәтер жалдау rent tenant housing',
'Для спора об аренде подготовьте договор, акт передачи и квитанции. Для вопроса по ОСИ запросите решение собрания и расчёт суммы. Сверьтесь с законом «О жилищных отношениях».|Жалдау дауы үшін шарт, қабылдау актісі мен түбіртектерді жинаңыз. МИБ мәселесі бойынша жиналыс шешімі мен есепті сұраңыз. «Тұрғын үй қатынастары туралы» заңды қараңыз.|For rental disputes, gather the lease, handover record and receipts. For association charges, ask for meeting minutes and a breakdown. See the Housing Relations Act.','Z970000094_'],
['safe','Защита женщин|Әйелдерді қорғау|Women’s rights','Насилие и безопасность|Зорлық пен қауіпсіздік|Abuse and safety','насил бьёт угроза опасност женщ домашн зорлық қауіп әйел abuse violence threat',
'Если есть непосредственная угроза, по возможности перейдите в безопасное место и звоните 102 или 112. По вопросам семьи, защиты женщин и детей круглосуточно работает 111. Не ждите ответа по почте.|Тікелей қауіп төнсе, мүмкіндігінше қауіпсіз жерге барып, 102 немесе 112 нөміріне қоңырау шалыңыз. Отбасы, әйелдер мен балаларды қорғау бойынша 111 тәулік бойы жұмыс істейді. Хат жауабын күтпеңіз.|In immediate danger, move to safety if possible and call 102 or 112. Call 111 at any time for family, women’s and children’s support. Do not wait for email.','https://www.gov.kz/situations/677/1457?lang=ru'],
['web','Цифровая безопасность|Цифрлық қауіпсіздік|Digital safety','Мошенничество, данные|Алаяқтық, деректер|Fraud, privacy','банк карта смс мошен обман интернет код ақша алаяқ scam fraud bank online',
'Прервите подозрительный звонок. Не сообщайте коды. При попытке списания заблокируйте карту через банк. Сохраните сообщения и сообщите о мошенничестве в полицию по номеру 102.|Күдікті қоңырауды тоқтатыңыз. Кодты айтпаңыз. Ақша шешу әрекеті болса, банк арқылы картаны бұғаттаңыз. Хабарларды сақтап, 102 нөміріне хабарласыңыз.|End suspicious calls. Never share codes. If a charge was attempted, block the card through your bank. Save messages and report fraud to police on 102.','https://www.gov.kz/situations/733/intro?lang=ru'],
['rights','Права граждан|Азаматтардың құқықтары|Civil rights','Обращения и жалобы|Өтініштер мен шағымдар|Requests and complaints','заявление жалоб обращен суд акимат өтініш шағым complaint petition authority',
'Укажите орган, опишите факты по датам и сформулируйте просьбу. Проверьте требования статьи 63 АППК. Для обращения в госорган можно воспользоваться eOtinish и сохранить номер обращения.|Мекеме атауын, күндер бойынша деректерді және өтінішіңізді көрсетіңіз. ӘРПК 63-бабының талаптарын тексеріңіз. eOtinish арқылы жолдап, тіркеу нөмірін сақтаңыз.|Name the agency, arrange the facts by date and state your request. Check Article 63 of the Administrative Procedure Code. Use eOtinish for government submissions and keep your reference number.','K2000000350'],
['support','Социальная защита|Әлеуметтік қорғау|Social support','Инвалидность, доступность|Мүгедектік, қолжетімділік|Disability, accessibility','инвалид льгот пособие доступн пенси мүгедек жәрдемақы benefit disability accessibility',
'Определите, какая услуга или мера поддержки вам нужна. Если получен отказ, сохраните решение и уточните основание. Сверьте условия с Социальным кодексом.|Қажетті қызметті не қолдау түрін анықтаңыз. Бас тарту туралы шешімді сақтап, себебін нақтылаңыз. Әлеуметтік кодекспен салыстырыңыз.|Identify the service or support you need. If refused, keep the decision and ask for reasons. Review eligibility in the Social Code.','K2300000224']]
const docName='Генератор документов|Құжат құрастыру|Document builder'
const ext=(href,label)=>`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
const act=(key,label,cls='')=>`<button data-act="${key}" class="${cls}">${label}</button>`
const heading=(n,label)=>`<h2>${t(label||links[n])}</h2>`
const slides=['astana.jpg','polilog.jpg','timur.jpg']
const amu='https://amu.edu.kz/en/infocenter/news/16498/?changeLang=true',kp='https://kazpravda.kz/n/pravovaya-kultura-formiruetsya-cherez-konkretnye-praktiki/'
const media=[
[1,'24KZ','Конституционная реформа|Конституциялық реформа|Constitutional reform','https://24.kz/ru/tv-projects/gost-dnya/752901-konstitutsionnaya-reforma-timur-avenov'],
[1,'TikTok · @pravovkadre','Фильм о домашнем насилии|Тұрмыстық зорлық туралы фильм|Short film on domestic violence',tok+'/video/7718798463563042056'],
[2,'Казахстанская правда','Правовая культура формируется через конкретные практики|Құқықтық мәдениет нақты тәжірибе арқылы қалыптасады|How practice shapes legal culture',kp],
[3,'Astana TV','Права общественных активистов|Қоғам белсенділерінің құқықтары|Civil society and constitutional rights','https://astanatv.kz/ru/news/181292/'],
[2,'DOI · 2026','Правовое регулирование использования атомной энергии в Казахстане|Қазақстанда атом энергиясын пайдалануды құқықтық реттеу|Regulating nuclear energy in Kazakhstan','https://doi.org/10.52026/2788-5291_2026_81_3_307'],
[3,'Astana Medical University','Студенты Астаны на конкурсе «Полилог-2025»|Астана студенттері «Полилог-2025» байқауында|Astana students at Polylogue 2025',amu],
[1,'24KZ','Амнистия в Казахстане|Қазақстандағы рақымшылық|Amnesty in Kazakhstan','https://24.kz/ru/tv-projects/gost-dnya/774733-amnistiya-v-kazakhstane-timur-avenov'],
[2,'Казахстанская правда','Основы сильного и справедливого общества|Күшті әрі әділетті қоғамның негіздері|Foundations of a strong and fair society','https://kazpravda.kz/n/osnovy-silnogo-i-spravedlivogo-obshchestva/'],
[1,'Instagram','Заң Заман · Reels',insta+'reels/']]


const regions=['Астана|Астана|Astana','Акмолинская область|Ақмола облысы|Akmola Region','Костанайская область|Қостанай облысы|Kostanay Region']
const tags=['Все|Барлығы|All','Видео|Бейне|Video','Статьи|Мақалалар|Articles','Новости и СМИ|Жаңалықтар мен БАҚ|News & press']
const access='Для слабовидящих|Нашар көретіндерге|High contrast'
const videoLabel='О центре за 20 секунд|Орталық туралы 20 секундта|20-second introduction'
const searchLabel='Введите вопрос или тему|Сұрақ не тақырып жазыңыз|Type a question or topic'
const sub='Узнайте, как защитить свои права в Казахстане. Разборы жизненных ситуаций, образцы документов и бесплатные курсы.|Қазақстанда өз құқығыңызды қорғауды үйреніңіз. Өмірлік мысалдар, құжат үлгілері және тегін курстар.|Learn how to protect your rights in Kazakhstan with practical guides, document templates and free courses.'
const bio='Тимур Авенов руководит Центром. В 2025 году в Академии правоохранительных органов он защитил диссертацию по административной ответственности за нарушения порядка проведения публичных мероприятий. Работал в сфере научных исследований законодательства.|Тимур Авенов Орталықты басқарады. 2025 жылы Құқық қорғау органдары академиясында жария іс-шараларды өткізу тәртібін бұзғаны үшін әкімшілік жауаптылық туралы диссертация қорғады. Заңнаманы ғылыми зерттеу саласында жұмыс істеді.|Timur Avenov heads the Center. In 2025 he defended his dissertation at the Law Enforcement Academy on administrative liability related to public events. His professional background includes legislative research.'
function render(){
 document.documentElement.lang=langs[l];document.title=t(title)
 document.body.classList.toggle('contrast',localStorage.getItem('contrast')==='1')
 $('#page').innerHTML=`
<header><div class="wrap bar">
<a href="#top" class="brand"><img src="logo.png" alt="">${t(title)}</a>
<nav>${ids.map((id,i)=>`<a href="#${id}">${t(links[i])}</a>`).join('')}<a href="#contact">${t('Контакты|Байланыс|Contact')}</a></nav>
<button id="access" aria-label="${t(access)}" title="${t(access)}" aria-pressed="${document.body.classList.contains('contrast')}">${icon('eye')}</button>
<select id="lang" aria-label="Язык / Тіл / Language">${['РУС','ҚАЗ','EN'].map((x,i)=>`<option ${i===l?'selected':''}>${x}</option>`).join('')}</select>
<button id="menu" aria-label="Меню / Menu" aria-expanded="false">${icon('menu')}</button></div></header>
<main id="top"><section class="hero"><video poster="astana.jpg" muted playsinline loop preload="none" aria-hidden="true"></video><div class="wrap">
<div class="over">${t('Региональное общественное объединение|Аймақтық қоғамдық бірлестік|Regional public association')}</div>
<h1>${t('Знайте свои права.<br><em>Защищайте их.</em>|Құқығыңызды біліңіз.<br><em>Оны қорғаңыз.</em>|Know your rights.<br><em>Protect them.</em>')}</h1>
<p>${t(sub)}</p><div class="row"><a class="cta" href="#help">${t(links[0])}${icon('arrow')}</a>${act('video','<span class="play">▶</span>'+t(videoLabel),'watch')}</div>
<button id="pause" hidden aria-label="Пауза / Pause">Ⅱ</button></div></section>
<div class="wrap"><form id="search">${icon('search')}<input type="search" required maxlength="180" aria-label="${t(searchLabel)}" placeholder="${t('Вопрос или тема|Сұрақ немесе тақырып|Question or topic')}"><button class="primary">${t('Найти|Іздеу|Search')}</button></form>
<div id="result" aria-live="polite"></div></div>
<section class="wrap block" id="help"><div class="heading">${heading(0)}${act('ai',icon('ai')+'Заң көмекшісі','assistant')}</div>
<div class="grid">${topics.map(([k,name,info],i)=>act('topic'+i,`${icon(k)}<strong>${t(name)}</strong><small>${t(info)}</small>`,'card')).join('')}${act('doc',`${icon('doc')}<strong>${t(docName)}</strong><small>${t('Заявление, жалоба, запрос|Арыз, шағым, сұрау|Letter, complaint, inquiry')}</small>`,'card dark')}</div>
<div class="row note">${t('Материалы для ознакомления. Для разбора вашей ситуации обратитесь к специалисту.|Материалдар танысуға арналған. Жағдайыңызды маманмен талқылаңыз.|For information only. Seek professional advice for your circumstances.')}${act('req0',t(req[0])+' →')}</div></section>
<section class="tint" id="learn"><div class="wrap block"><div class="heading">${heading(1,'Бесплатные мини-курсы|Тегін шағын курстар|Free short courses')}<span id="progress"></span></div>
<div class="three">${[1,4,5].map((i,n)=>act('course'+i,`<small>0${n+1} / 03</small><strong>${t(topics[i][1])}</strong>${t('Пройти урок и тест|Сабақ пен тест|Lesson and quiz')} →`,'card')).join('')}</div></div></section>
<section class="wrap block" id="projects">${heading(2)}<div class="two projects">
<article><div class="poster"><span>Заң<br><em>Заман</em></span></div><h3>Заң Заман</h3><p>${t('Правовые истории в коротких фильмах на русском и казахском языках.|Қазақ және орыс тілдеріндегі құқық туралы қысқа фильмдер.|Short legal stories in Russian and Kazakh.')}</p>${ext(insta,'Instagram')} · ${ext(tok,'TikTok')}</article>
<article><img loading="lazy" src="polilog.jpg" alt="Полилог 2025"><h3>${t('Полилог-2025|Полилог-2025|Polylogue 2025')}</h3><p>${t('Студенты Астаны за три минуты рассказали о справедливости, доверии и правовой культуре.|Астана студенттері үш минут ішінде әділдік, сенім және құқықтық мәдениет туралы айтты.|Students in Astana gave three-minute speeches about justice, trust and legal culture.')}</p>${ext(amu,t('Как прошёл конкурс|Байқау туралы|Event report'))}</article></div>
${act('req1',t('Узнать о ближайших мероприятиях|Келесі іс-шараларды сұрау|Ask about upcoming events'),'primary')}</section>
<section id="press" class="tint"><div class="wrap block"><div class="heading">${heading(3)}<input id="filter" type="search" placeholder="${t('Поиск по медиатеке|Медиадан іздеу|Search media')}" aria-label="${t(links[3])}"></div><div class="row filters">${tags.map((v,i)=>act('tab'+i,t(v))).join('')}</div><div id="feed"></div></div></section>
<section class="wrap block" id="about">${heading(4)}
<div class="two"><div><p>${t('С 2025 года мы помогаем людям понимать законы Казахстана. Проводим занятия и конкурсы, консультируем граждан и изучаем, как применяются законы.|2025 жылдан бері Қазақстан заңдарын түсінуге көмектесеміз. Сабақтар мен байқаулар өткіземіз, азаматтарға кеңес береміз және заңдардың қолданылуын зерттейміз.|Since 2025 we have helped people understand Kazakhstan’s laws through workshops, competitions, consultations and legal research.')}</p>
<div class="stats">${['3|Региона|Өңір|Regions','2|Языка видео|Бейне тілі|Video languages','7|Тем на сайте|Сайт тақырыбы|Guide topics'].map(s=>`<span><b>${s[0]}</b>${t(s.slice(2))}</span>`).join('')}</div>
<div class="row regions">${regions.map((v,i)=>act('map'+i,t(v))).join('')}</div><p id="region" aria-live="polite"></p></div>
<div class="map"><img src="kz.svg" alt="${t('Карта Казахстана|Қазақстан картасы|Map of Kazakhstan')}">${regions.map((v,i)=>`<button style="left:${[59,55,41][i]}%;top:${[31,17,18][i]}%" data-act="map${i}" aria-label="${t(v)}"></button>`).join('')}</div></div>
<div class="two profile"><img loading="lazy" src="timur.jpg" alt="Тимур Авенов"><div><small>${t('Руководитель Центра|Орталық басшысы|Head of the Center')} · PhD</small><h3>${t('Тимур Авенов|Тимур Авенов|Timur Avenov')}</h3><p>${t(bio)}</p>${act('bio',t('Биография и публикации|Өмірбаян және жарияланымдар|Profile and publications')+' →','primary')}</div></div></section>
<section id="partners" class="navy"><div class="wrap block two"><div>${heading(5,'Партнёрам и донорам|Серіктестер мен донорларға|For donors & partners')}<p>${t('Предлагаем совместно проводить занятия, изучать правовые проблемы и создавать образовательные фильмы.|Сабақтар өткізуге, құқықтық мәселелерді зерттеуге және білім беру фильмдерін жасауға шақырамыз.|Partner with us on workshops, legal research and educational films.')}</p>${act('req3',t(req[3]),'cta')}</div><div>
<p>${t('«Полилог-2025» организован совместно с Министерством культуры и информации РК при поддержке Офиса программ ОБСЕ в Астане.|«Полилог-2025» ҚР Мәдениет және ақпарат министрлігімен бірге Астанадағы ЕҚЫҰ бағдарламалар офисінің қолдауымен ұйымдастырылды.|The Ministry of Culture and Information co-organised Polylogue 2025 with support from the OSCE Programme Office in Astana.')}</p>
<div class="resources"><a href="center.pdf" target="_blank">${t('Презентация Центра|Орталық таныстырылымы|Center profile')} · PDF ↗</a>${act('report',t('Устав и отчёт о работе|Жарғы және жұмыс есебі|Charter and activity report')+' →')}${act('req4',t('Запросить финансовую отчётность|Қаржы есебін сұрату|Request financial statements')+' →')}</div></div></div></section>
</main>
<footer class="wrap block" id="contact"><div class="two"><div>${heading(0,'Связаться с нами|Байланыс|Contact us')}<a href="mailto:${email}">${email}</a><p>${t('Астана, Казахстан|Астана, Қазақстан|Astana, Kazakhstan')}</p><div class="row">${ext(insta,'Instagram')}${ext(tok,'TikTok')}${ext(author,'@avenovtimur')}</div></div><div class="resources">${req.slice(0,3).map((r,i)=>act('req'+i,t(r)+' →')).join('')}<div class="row">${t('Поделиться|Бөлісу|Share')}${ext('https://wa.me/?text='+encodeURIComponent(document.title+' https://timuravenov.github.io/zan-zaman/'),'WhatsApp')}${ext('https://t.me/share/url?url=https%3A%2F%2Ftimuravenov.github.io%2Fzan-zaman%2F','Telegram')}</div></div></div>
<div class="credits">© ${t(title)} · ${act('credits',t('Источники и авторы|Дереккөздер|Credits'))} · <a href="#top">↑</a></div></footer>`
 $('#lang').onchange=e=>{l=e.target.selectedIndex;localStorage.setItem('lang',l);render()}
 $('#access').onclick=()=>{localStorage.setItem('contrast',document.body.classList.toggle('contrast')?'1':'0');$('#access').setAttribute('aria-pressed',document.body.classList.contains('contrast'))}
 $('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
 $('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}
 if(innerWidth>650)$('#search input').placeholder=t('Например, что делать, если задержали зарплату?|Мысалы, жалақы кешіксе не істеу керек?|For example, what if my wages are late?');$('#filter').oninput=feed;feed();map(0);progress()
 $('#search').onsubmit=e=>{e.preventDefault();search($('#search input').value,$('#result'))}
 const v=$('.hero video')
 if(!matchMedia('(prefers-reduced-motion: reduce), (max-width: 700px)').matches&&!navigator.connection?.saveData){
 v.src='intro.mp4';v.muted=true;v.play().then(()=>$('#pause').hidden=false).catch(()=>{})
 $('#pause').onclick=()=>{if(v.paused)v.play();else v.pause();$('#pause').textContent=v.paused?'▶':'Ⅱ'}}
}


const modal=$('#modal')
function show(name,s){$('#inside').innerHTML=`<h2>${t(name)}</h2>${s}`;if(!modal.open)modal.showModal();modal.scrollTop=0;$('#close').focus()}
$('#close').onclick=()=>modal.close()
modal.onclose=()=>{if(!modal.open)$('#inside').replaceChildren()}
function feed(){
 const q=$('#filter').value.toLowerCase().trim()
 all('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',tab===i))
 $('#feed').innerHTML=[...news,...media].filter(([i,n,s])=>(!tab||i===tab)&&(n+' '+s).toLowerCase().includes(q)).map(([i,n,s,u,photo])=>ext(u,`${photo&&/^https:\/\//.test(photo)?`<img loading="lazy" alt="" referrerpolicy="no-referrer" src="${esc(photo)}">`:''}<small>${esc(n)} · ${t(tags[i])}</small><strong>${esc(t(s))}</strong>`)).join('')||t('Попробуйте другое слово|Басқа сөзді енгізіңіз|Try another search')
}
function map(i){
 all('[data-act^="map"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.act==='map'+i))
 $('#region').innerHTML=`<b>${t(regions[i])}</b> · ${i?act('req3',t(req[3])):ext(amu,t('Конкурс «Полилог»|«Полилог» байқауы|Polylogue contest'))}`
}
const guide=i=>{
 const a=topics[i]
 return `<p>${t(a[4])}</p><p>${ext(a[5].startsWith('http')?a[5]:law(a[5]),a[5].startsWith('http')?'Gov.kz':'Әділет')}${i===5?' · '+ext('https://eotinish.kz/','eOtinish'):''}</p>`
}
function topic(i){
 show(topics[i][1],guide(i)+`<div class="row">${i===3?'<a class="primary" href="tel:102">102</a><a class="primary" href="tel:111">111</a>':act('doc'+i,t(docName),'primary')+act('req0',t(req[0]))}</div><hr><p>${t('Видео и материалы|Бейне және материалдар|Videos & resources')}</p>${ext([insta,insta,insta,media[1][3],insta,media[0][3],insta][i],i===5?'24KZ':i===3?'TikTok':'Заң Заман · Instagram')}`)
}
function search(q,box){
 const words=q.toLowerCase().replace(/ё/g,'е').match(/[\p{L}0-9]{3,}/gu)||[]
 const ranked=topics.map((a,i)=>[i,words.filter(w=>(a[1]+' '+a[2]+' '+a[3]).toLowerCase().replace(/ё/g,'е').split(/[ ,|]/).some(s=>s.length>=3&&(w.startsWith(s)||s.startsWith(w.slice(0,5))))).length]).sort((a,b)=>b[1]-a[1]).filter(x=>x[1])
 const first=ranked[0]?.[0]
 const found=media.filter(a=>words.some(w=>w.length>=5&&a[2].toLowerCase().includes(w)))
 box.innerHTML=`<div class="answer">${first==null?t('Уточните вопрос или выберите тему ниже.|Сұрақты нақтылаңыз немесе тақырыпты таңдаңыз.|Refine your question or choose a topic below.'):`<strong>${t(topics[first][1])}</strong>`+guide(first)}<div class="row">${(ranked.length?ranked:topics.map((_,i)=>[i])).map(([i])=>act('topic'+i,t(topics[i][1])+' →')).join('')}${act('doc',t(docName)+' →')}</div>${found.map(a=>`<p>${ext(a[3],t(a[2]))}</p>`).join('')}</div>`
}
let encoder,embeddings
function ai(){
 show('Заң көмекшісі',`<p>${t('Подберу памятку и официальный источник. Не вводите личные данные. Это справочная информация.|Жадынама мен ресми дереккөзді табамын. Жеке деректерді енгізбеңіз. Ақпарат анықтама үшін берілген.|Find a guide and official source. Do not enter personal details. For information only.')}</p>
 <form id="ask"><input required maxlength="180" placeholder="${t(searchLabel)}" aria-label="${t(searchLabel)}"><button class="primary">${t('Подобрать ответ|Жауап табу|Find an answer')}</button></form>
 <div id="answer" aria-live="polite"></div><hr>
 <small>${t('Сразу доступен поиск по ключевым словам. Для поиска по смыслу загрузите модель MiniLM с Hugging Face и библиотеку jsDelivr (около 120 МБ). Запрос обрабатывается на устройстве.|Сөзбен іздеу дайын. Мағыналық іздеу үшін Hugging Face MiniLM және jsDelivr жүктеңіз (120 МБ шамасында). Сұрақ құрылғыда өңделеді.|Keyword search is ready. Semantic search uses MiniLM from Hugging Face and jsDelivr (about 120 MB). Queries are processed on your device.')}</small>
 <button id="enable">${encoder?t('ИИ включён|ЖИ қосылды|AI enabled'):t('Включить ИИ-поиск|ЖИ іздеуін қосу|Enable AI search')}</button>`)
 const target=$('#answer'),enable=$('#enable')
 enable.disabled=!!encoder
 enable.onclick=async()=>{
  enable.disabled=true;enable.textContent=t('Загрузка…|Жүктелуде…|Loading…')
  try{
   const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2/dist/transformers.min.js')
   env.allowLocalModels=false;env.backends.onnx.wasm.numThreads=1
   const model=await pipeline('feature-extraction','Xenova/paraphrase-multilingual-MiniLM-L12-v2',{dtype:'q8',device:'wasm'})
   const embed=async values=>(await model(values,{pooling:'mean',normalize:true})).tolist()
   embeddings=await embed(topics.map(a=>a.slice(1,4).join(' ')));encoder=embed
   enable.textContent=t('ИИ включён|ЖИ қосылды|AI enabled')
  }catch{enable.textContent=t('Модель недоступна. Повторить|Модель қолжетімсіз. Қайталау|Model unavailable. Retry');enable.disabled=false}
 }
 $('#ask').onsubmit=async e=>{
  e.preventDefault();const q=$('#ask input').value;search(q,target)
  if(!encoder)return
  try{const [vec]=await encoder([q]),scores=embeddings.map(a=>a.reduce((sum,x,i)=>sum+x*vec[i],0)),best=scores.indexOf(Math.max(...scores))
  if(scores[best]>.22)target.insertAdjacentHTML('afterbegin',act('topic'+best,'MiniLM · '+t(topics[best][1])+' →','assistant'))}catch{encoder=null;enable.disabled=false;enable.textContent=t('Повторить|Қайталау|Retry')}
 }
}
const notes='Не указывайте ИИН, банковские данные или копии документов.|ЖСН, банк деректерін немесе құжат көшірмелерін енгізбеңіз.|Do not include identification numbers, bank details or document copies.'
function request(i){
 show(req[i],`<p>${t('Заявку нужно отправить из своей почты. Дату и участие подтвердит Центр.|Өтінішті өз поштаңыздан жіберіңіз. Уақыт пен қатысуды Орталық растайды.|Send the request from your email. The Center will confirm participation and dates.')}</p>
 <form id="request"><label>${t('Имя|Аты|Name')}<input required maxlength="70"></label><label>${t(['Тема и удобное время|Тақырып пен уақыт|Topic and preferred time','Мероприятие или запрос расписания|Іс-шара немесе кесте сұрауы|Event or schedule request','Почему хотите стать участником?|Неліктен мүше болғыңыз келеді?|Why would you like to join?','Организация и идея проекта|Ұйым мен жоба идеясы|Organisation and proposal','Документ и отчётный период|Құжат пен кезең|Document and reporting period'][i])}<textarea required maxlength="550"></textarea></label><small>${t(notes)}</small><button class="primary">${t('Открыть почту|Поштаны ашу|Open email app')}</button><a href="mailto:${email}">${email}</a></form>`)
 $('#request').onsubmit=e=>{e.preventDefault();location.href=`mailto:${email}?subject=${encodeURIComponent(t(req[i]))}&body=${encodeURIComponent($('#request input').value+'\n'+$('#request textarea').value)}`}
}
function doc(i){
 show(docName,`<form id="builder"><select aria-label="${t(docName)}">${['Заявление|Арыз|Application','Жалоба|Шағым|Complaint','Запрос информации|Ақпарат сұрау|Information request'].map(a=>`<option>${t(a)}</option>`).join('')}</select>
 ${['Кому|Кімге|To','От кого|Кімнен|From','Обстоятельства и даты|Мән-жайлар мен күндер|Facts and dates','Что вы просите?|Не сұрайсыз?|What are you requesting?'].map((v,n)=>`<label>${t(v)}${n<2?'<input required maxlength="180">':'<textarea required maxlength="3000"></textarea>'}</label>`).join('')}
 <small>${t('Черновик создаётся на устройстве. Проверьте реквизиты и порядок подачи перед отправкой.|Жоба құрылғыда жасалады. Жіберу алдында деректер мен тәртіпті тексеріңіз.|Drafts stay on your device. Check formal requirements before submission.')}</small>
 <button class="primary">${t('Скачать черновик|Жобаны жүктеу|Download draft')} · TXT</button></form>`)
 $('#builder').onsubmit=e=>{
 e.preventDefault();const [a,b,c,d]=all('#builder input,#builder textarea').map(a=>a.value.trim())
 const s=[t('Кому|Кімге|To')+': '+a,t('От кого|Кімнен|From')+': '+b,'', $('#builder select').value,topics[i]?t(topics[i][1]):'',c,'',t('Прошу|Өтінемін|Request')+': '+d,'',new Date().toLocaleDateString(),t('Подпись|Қолтаңба|Signature')+' __________'].join('\r\n')
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\uFEFF',s],{type:'text/plain;charset=utf-8'}));link.download='draft.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),15000)
 }
}
const tests={1:['Где искать условия оплаты?|Жалақы шарттары қайда жазылады?|Where do you check pay terms?','В трудовом договоре|Еңбек шартында|Employment contract','В рекламе|Жарнамада|An advert'],4:['Звонящий просит код из СМС. Как поступить?|Қоңырау шалушы код сұрады. Не істейсіз?|A caller wants an SMS code. What next?','Назвать код|Кодты айту|Read the code','Завершить звонок|Қоңырауды аяқтау|End the call'],5:['Что сохранить после подачи обращения?|Өтініш берген соң нені сақтау керек?|What do you keep after submission?','Номер обращения|Тіркеу нөмірі|Reference number','Только главную страницу|Тек басты бетті|Only the homepage']}
const done=()=>Object.keys(tests).filter(k=>localStorage.getItem('pass'+k)).length
function progress(){$('#progress').textContent=t('Пройдено|Орындалды|Completed')+' '+done()+' / 3'}
function course(i){
 const a=tests[i]
 show(topics[i][1],guide(i)+`<hr><h3>${t(a[0])}</h3><div class="resources">${a.slice(1).map((v,j)=>`<button class="choice">${j+1}. ${t(v)}</button>`).join('')}</div><p id="score" aria-live="polite"></p>`)
 all('.choice').forEach((b,j)=>b.onclick=()=>{const ok=j===(i===4?1:0);if(ok){localStorage.setItem('pass'+i,1);progress()}$('#score').textContent=t(ok?'Верно! Урок пройден.|Дұрыс! Сабақ аяқталды.|Correct! Lesson completed.':'Перечитайте памятку и попробуйте ещё раз.|Жадынаманы оқып, қайта көріңіз.|Review the guide and try again.')})
}


function movie(){
 const texts=[title,'Полилог · Астана, 2025|Полилог · Астана, 2025|Polylogue · Astana, 2025','Тимур Авенов · Руководитель Центра|Тимур Авенов · Орталық басшысы|Timur Avenov · Head of the Center','Заң Заман · @zan_zaman.kz']
 show(videoLabel,`<video controls autoplay playsinline poster="astana.jpg" src="intro.mp4"></video><h3 id="caption">${t(title)}</h3><p>${t(sub)}</p>`)
 const v=$('#inside video');const caption=$('#caption');v.ontimeupdate=()=>caption.textContent=t(texts[Math.min(3,Math.floor(v.currentTime/5))])
}
const award='На XII Гражданском форуме в Астане Центр получил премию за лучший видеоролик о реализованном проекте.|Астанадағы XII Азаматтық форумда Орталық іске асырылған жоба туралы үздік бейнеролик үшін марапат алды.|At the XII Civil Forum in Astana the Center received an award for the best video about a completed project.'
const purpose='Раздел 2 устава предусматривает правовое просвещение, исследования, консультации, выпуск учебных материалов и сотрудничество с образовательными и международными организациями.|Жарғының 2-бөлімі құқықтық ағартуды, зерттеулерді, кеңес беруді, оқу материалдарын шығаруды және білім беру ұйымдарымен, халықаралық ұйымдармен ынтымақтастықты көздейді.|Section 2 of the charter covers legal education, research, consultations, teaching materials and collaboration with educational and international organisations.'
function profile(){
 show('Тимур Авенов · PhD|Тимур Авенов · PhD|Timur Avenov · PhD',`<img src="timur.jpg" alt="Timur Avenov"><p>${t(bio)}</p><p>${ext('https://academy-gp.kz/?lang=ru&p=25466',t('Защита диссертации|Диссертация қорғау|Dissertation defence'))} · ${ext(author,'Instagram')}</p><p>${t(award)}</p><div class="resources">${media.filter((a,i)=>a[0]===2||[0,6].includes(i)).map(a=>ext(a[3],t(a[2]))).join('')}</div>`)
}
function report(){show('О работе Центра|Орталық жұмысы|Center activities',`<p>${t(purpose)}</p><h3>2025</h3><p>${t(award)} ${ext(kp,'Казахстанская правда')}</p><p>${$('.projects article:last-child p').textContent} ${ext(amu,'AMU')}</p>${act('req4',t(req[4]),'primary')}`)}
function credits(){show('Источники|Дереккөздер|Sources',`<p>Central Downtown Astana 1 · ${ext('https://commons.wikimedia.org/wiki/File:Central_Downtown_Astana_1.jpg','Ken and Nyetta')} · ${ext('https://creativecommons.org/licenses/by/2.0/','CC BY 2.0')} · crop, overlay, video</p><p>${ext(kp,'Казахстанская правда · Тимур Авенов')}</p><p>${ext(amu,'Astana Medical University · Полилог')}</p><p>${ext('https://github.com/johan/world.geo.json','Kazakhstan · GeoJSON')}</p><p>${ext('https://huggingface.co/Xenova/paraphrase-multilingual-MiniLM-L12-v2','MiniLM')}</p>`)}
document.addEventListener('click',e=>{
 const key=e.target.closest('[data-act]')?.dataset.act;if(!key)return
 const [,name,n]=key.match(/^([a-z]+)(\d*)$/)
 const actions={topic,course,req:request,doc,map,tab:i=>{tab=i;feed()},video:movie,report,bio:profile,credits,ai}
 actions[name]?.(n===''?-1:+n)
})
document.onkeydown=e=>{if(e.key==='Escape'){$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)}}
render()
if(location.protocol!=='file:')fetch('updates.json',{cache:'no-cache'}).then(r=>r.json()).then(rows=>{
 news=rows.filter(a=>Array.isArray(a)&&[1,2,3].includes(a[0])&&typeof a[1]==='string'&&typeof a[2]==='string'&&/^https:\/\//.test(a[3]));feed()
}).catch(()=>{})
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()

