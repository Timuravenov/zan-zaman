const paths=[
'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
'M12 2v20m-5 0h10M2 6l10-2 10 2M5 6l-4 8h8L5 6m14 0-4 8h8l-4-8M1 14q4 6 8 0m6 0q4 6 8 0',
'M4 2h11l4 4v4M15 2v5h4M4 2v20h8M7 8h4m-4 4h3m10 4a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm-1 3 3 3',
'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM5 21v-1a7 6 0 0 1 14 0v1M5 6a3 3 0 0 0 0 6m14-6a3 3 0 0 1 0 6M1 19q0-4 4-4m18 4q0-4-4-4']
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const translated=all('[data-k]').map(el=>[el,el.innerHTML])
const articles=[
[1,'Казахстанская правда','Правовая культура формируется через конкретные практики','Құқықтық мәдениет нақты тәжірибе арқылы қалыптасады','https://kazpravda.kz/n/pravovaya-kultura-formiruetsya-cherez-konkretnye-praktiki/'],
[2,'Astana TV','Как новая Конституция защищает интересы общественников и активистов','Жаңа Конституция қоғам белсенділерінің мүдделерін қалай қорғайды?','https://astanatv.kz/ru/news/181292/'],
[2,'Astana Medical University','Студенты Медицинского университета Астана на конкурсе «Полилог-2025»','Астана медицина университетінің студенттері «Полилог-2025» байқауында','https://amu.edu.kz/en/infocenter/news/16498/?changeLang=true'],
[1,'Казахстанская правда','Основы сильного и справедливого общества','Күшті әрі әділетті қоғамның негіздері','https://kazpravda.kz/n/osnovy-silnogo-i-spravedlivogo-obshchestva/']]
let kk=false,filter=0
function render(){
 document.documentElement.lang=kk?'kk':'ru'
 $('#lang').textContent=kk?'РУС':'ҚАЗ'
 translated.forEach(([el,ru])=>el.innerHTML=kk?el.dataset.k:ru)
 document.title=$('#about h2').textContent
 all('summary').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',`<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`))
 all('.filters button').forEach((b,i)=>{b.classList.toggle('active',i===filter);b.setAttribute('aria-pressed',i===filter)})
 $('#articles').innerHTML=articles.filter(a=>!filter||filter===a[0]).map(a=>`<a href="${a[4]}"><span>${a[1]}${a[0]===1?'<br>Тимур Авенов':''}</span>${a[kk?3:2]}</a>`).join('')
 all('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
}
$('#lang').onclick=()=>{kk=!kk;render()}
all('.filters button').forEach((b,i)=>b.onclick=()=>{filter=i;render()})
function menu(open){$('#links').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'))
$('#links').onclick=()=>menu(false)
document.onkeydown=e=>{if(e.key==='Escape')menu(false)}
render()
