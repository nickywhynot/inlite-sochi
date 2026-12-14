'use strict'
const $=q=>document.querySelector(q),site='https://sochiinsite.ru/',num='+7 (862) 277-71-59',tel='tel:+78622777159',map='https://yandex.ru/maps/-/CCUJJEARGB'
const paths={
arrow:'M4 12H20M13 5L20 12L13 19',back:'M20 12H4M11 5L4 12L11 19',plus:'M4 12H20M12 4V20',close:'M5 5L19 19M19 5L5 19',up:'M5 19L19 5H6M19 5V18',menu:'M2 8H22M2 16H22',pause:'M8 5V19M16 5V19',play:'M6 4L20 12L6 20Z',calendar:'M6 5H18Q21 5 21 8V18Q21 21 18 21H6Q3 21 3 18V8Q3 5 6 5ZM3 10H21M8 3V7M16 3V7M8 15H9M13 15H14',pin:'M19.5 10C19.5 15 12 22 12 22S4.5 15 4.5 10A7.5 7.5 0 1 1 19.5 10ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10',phone:'M5 3L8 3L10 8L8 10Q10 14 14 16L16 14L21 16V19Q20 22 16 21Q5 18 3 8Q2 4 5 3Z',heart:'M12 21C-8 9 7 -1 12 7C17 -1 32 9 12 21ZM3 12H8L10 9L13 15L15 12H21',brain:'M12 5Q8 0 6 6Q1 7 4 12Q0 16 6 18Q8 23 12 19Q16 23 18 18Q24 16 20 12Q23 7 18 6Q16 0 12 5V19M6 6Q6 10 9 10M18 6Q18 10 15 10M6 18Q5 14 9 14M18 18Q19 14 15 14',steth:'M6 3H3V8A5 5 0 0 0 13 8V3H10M8 13V16A5.5 5.5 0 0 0 19 16V13M21.5 10a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0',leaf:'M3 21L15 9M6 18Q-1 6 21 3Q21 23 6 18Z',home:'M3 10L12 3L21 10V21H3ZM9 14H15M12 11V17',pulse:'M2 12H7L10 3L14 21L17 12H22'}
function ic(name){return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'}
const doc=[
['Мария Николаевна','Липилина','Кардиолог, диетолог','lipilina-marija-nikolaevna','assets/dr9.jpg'],
['Владимир Николаевич','Дадей','Врач УЗИ','dadej-vladimir-nikolaevich','assets/dr11.jpg'],
['Ольга Борисовна','Спиридонова','Психиатр-нарколог','spiridonova-olga-borisovna','assets/dr8.jpg'],
['Кристина Васильевна','Бабийчук','Дерматолог-венеролог, трихолог, косметолог','babijchuk-kristina-vasilevna','assets/dr10.jpg']]
const services=[
['brain','Психиатрия','Приём взрослых и детей, консультации психотерапевта и психолога.',['Взрослый психиатр','psihiatr'],['Детский психиатр','detskij-psihiatr'],['Психотерапевт','psihoterapevt'],['Психолог','psiholog']],
['pulse','Неврология','Консультация невролога в центре. Уточните время приёма у администратора.',['Невролог','nevrolog']],
['heart','Кардиология','Приём кардиолога и электрокардиография.',['Кардиолог','kardiolog'],['ЭКГ','ekg-kardiogramma']],
['leaf','Наркология','Вызов нарколога на дом, лечение в стационаре и реабилитация.',['Нарколог на дом','narkolog-na-dom'],['Стационар','vyvod-iz-zapoja-v-stacionare']],
['steth','Терапия','Консультации терапевта в клинике и выезд врача на дом.',['Терапевт','terapevt'],['Врач на дом','vrach-na-dom']],
['home','Диагностика','Ультразвуковые исследования и лабораторные анализы.',['УЗИ','uzi'],['Анализы','analizy']]]
const link=(url,label)=>'<a href="'+(url.startsWith('http')?url:site+url)+'" target="_blank" rel="noopener">'+label+ic('up')+'</a>'
const book=(label='Записаться',what='')=>'<button class="cta" data-book="'+what+'">'+ic('calendar')+label+'</button>'
const address='<a href="'+map+'" target="_blank" rel="noopener">'+ic('pin')+'Сочи, ул. Свердлова, 55</a>',phone='<a href="'+tel+'">'+num+'</a>'

const nav='<nav><a href="#about">О центре</a><a href="#services">Направления</a><a href="#team">Специалисты</a><a href="#contact">Контакты</a></nav>'

let index=0, raf, time=0, inView=true
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let playing=!reduced.matches
function change(i){index=(i+doc.length)%doc.length
let [first,last,special,slug,img]=doc[index]
$('#face').innerHTML='<img src="'+img+'" alt="'+first+' '+last+'">'
$('.name').innerHTML='<h3>'+last+' <br>'+first+'</h3><p>'+special+'</p>'+link('vrachi/'+slug,'Профиль врача')+book('Записаться',last+' '+first)
document.querySelectorAll('[data-doc]').forEach((el,k)=>el.setAttribute('aria-pressed',k===index))}

const modal=$('dialog')
function show(title,html){
$('#inside').innerHTML='<h2 id="modalHeading">'+title+'</h2>'+html
if(!modal.open)modal.showModal()
$('.close').focus()
}
$('.close').innerHTML=ic('close')
document.addEventListener('click',e=>{
let el=e.target.closest('button,a')
if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
if(!el)return
const d=el.dataset
if(el.tagName==='A'&&el.hash&&modal.open)modal.close()
if('menu'in d)show('Инлайт',nav+phone)
if('step'in d)change(index+Number(d.step))
if('doc'in d)change(+d.doc)
if('service'in d){let [ico,title,p,...links]=services[+d.service];show(title,'<p>'+p+'</p>'+links.map(([name,url])=>link(url,name)).join('')+book('Записаться',title))}
if('home'in d)show('Врач на дом','<p>Позвоните в центр, чтобы уточнить время выезда и стоимость.</p>'+link('vrach-na-dom','Условия выезда')+'<a class="cta" href="'+tel+'">'+ic('phone')+num+'</a>')
if('book'in d)show('Запись на приём','<p>'+(d.book?'<strong>'+d.book+'</strong><br>':'')+'Позвоните в «Инлайт», чтобы согласовать время и уточнить стоимость приёма.</p><a class="cta" href="'+tel+'">'+ic('phone')+num+'</a><a href="tel:+78005113661">8 (800) 511-36-61 · Бесплатно по РФ</a>'+address)
})
function sync(){
cancelAnimationFrame(raf)
document.documentElement.classList.toggle('still',!playing)
$('#motion').innerHTML=ic(playing?'pause':'play')
$('#motion').title=playing?'Остановить анимацию':'Включить анимацию'
$('#motion').setAttribute('aria-label',$('#motion').title)
if(inView&&!document.hidden)draw()
}
$('#motion').onclick=()=>{playing=!playing;sync()}

function draw(){
let c=$('canvas'),ctx=c.getContext('2d'),last=0
if(!ctx)return
c.width=c.height=1080
function frame(t){
if(t-last>=32||!last){
if(playing&&last)time+=Math.min(50,t-last)/1000
last=t;ctx.clearRect(0,0,1080,1080)
const angle=time*.34,pi=Math.PI
ctx.globalCompositeOperation='lighter'
ctx.lineWidth=1.45
for(let j=0;j<175;j++){
let q=j/175*2*pi,bright=.26+.19*Math.sin(q*2+angle)
ctx.strokeStyle=q<pi?'rgba(75,197,173,'+bright+')':'rgba(248,192,132,'+bright+')'
ctx.beginPath()
for(let i=0;i<=220;i++){
let a=i/220*2*pi+q,b=q+1.5*Math.sin(2*a+angle)+a,rad=298+110*Math.cos(b)+36*Math.sin(3*a-angle)
let x=rad*Math.cos(a),y=rad*Math.sin(a),z=147*Math.sin(b)+79*Math.sin(a*3+angle)
let h=y*.72+z*.69
ctx.lineTo(540+x*.89+h*.46,540+h*.89-x*.46)}
ctx.stroke()
}}
if(playing)raf=requestAnimationFrame(frame)}
frame(0)
}
$('.close').onclick=()=>modal.close()
reduced.addEventListener('change',()=>{playing=!reduced.matches;sync()})
document.addEventListener('visibilitychange',sync)
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()}).observe($('canvas'))
change(0)
sync()