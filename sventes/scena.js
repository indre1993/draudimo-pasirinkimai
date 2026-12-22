// Tekstai: čia galima keisti, pridėti ar išmesti „draudimus“. Kiekvienas tęsia žodį „Draudžiu“.
const WISHES = [
  'skaičiuoti suvalgytus mandarinus.',
  'atsakinėti į darbo laiškus prie Kūčių stalo.',
  'klausti giminių: „Tai kada vestuvės? O vaikai?“',
  'sakyti „man nieko nereikia“, kai labai reikia.',
  'plauti indus, kol visi dar sėdi prie stalo.',
  'jaudintis, kad mišrainė ne tokia kaip mamos.',
  'lyginti dovanų popierių ir slėpti jį kitiems metams.',
  'lipti ant svarstyklių iki sausio vidurio.',
  'žiūrėti į telefoną, kai vaikas rodo dovaną.',
  'lyginti savo eglutę su kaimynų.',
  'eiti miegoti be dar vieno kūčiuko.',
  'atidėlioti skambutį močiutei.',
  'atsiprašinėti, kad namai ne idealūs.',
  'pykti ilgiau nei penkias minutes.',
  'sėdėti kampe, kai visi šoka.',
  'kaltinti katę dėl nuverstos eglutės.',
  'sakyti „tik vieną gabaliuką“ ir tuo patikėti.',
  'slėpti geriausius saldainius nuo savų.',
  'taupyti apkabinimus.'
];
const ORN = `<svg class="orn" viewBox="0 0 210 290"><rect x="12" y="12" width="186" height="266" rx="10"/>
<path d="M105 45 165 145 105 245 45 145ZM45 145H165M105 45 85 145 105 245 125 145ZM105 12V45M105 245V278M45 145 12 145M165 145H198M45 45 60 70 45 95 30 70ZM165 45 180 70 165 95 150 70ZM45 195 60 220 45 245 30 220ZM165 195 180 220 165 245 150 220Z"/></svg>`;
const rh=(x,y,w,h)=>`<path d="M${x} ${y} ${x+w} ${y+h} ${x} ${y+2*h} ${x-w} ${y+h}ZM${x-w} ${y+h}H${x+w}"/><path class="s" d="M${x} ${y} ${x-w*.3} ${y+h} ${x} ${y+2*h} ${x+w*.35} ${y+h}Z"/>`;
const SODAS = `<path class="s" d="M150-900V0"/>${rh(150,0,100,130)}<path class="s" d="M50 130V175M250 130V175M150 260V290"/>${rh(50,175,38,50)}${rh(250,175,38,50)}${rh(150,290,55,72)}`;

function buildStage(el, img){
  el.innerHTML = `<div class="sun"></div>
  <svg class="sodas" viewBox="0 0 300 440" style="left:-20px;top:40px"></svg>
  <svg class="sodas" viewBox="0 0 300 440" style="left:850px;top:-40px;width:210px"></svg>
  <div class="back"></div><img class="me" src="${img}" alt="Šviesiaplaukė moteris tamsiu švarku šypsosi"><div class="front"></div>`;
  const sod=[...el.querySelectorAll('.sodas')]; sod.forEach(s=>s.innerHTML=SODAS);
  const back=el.querySelector('.back'), front=el.querySelector('.front'), me=el.querySelector('.me'), sun=el.querySelector('.sun');
  const N=13, minis=[...Array(N)].map(()=>{const d=document.createElement('div');d.className='mini';d.innerHTML=ORN;back.append(d);return d});
  // angle: rato pasukimas, time: sekundės, (px,py): žiūrovo rankos padėtis nuo -1 iki 1
  return function pose(angle,time,px=0,py=0){
    minis.forEach((d,i)=>{
      const a=angle+i*2*Math.PI/N, z=Math.cos(a), s=.74+.26*z;
      const x=540+640*Math.sin(a)+px*22*z, y=640+330*z+Math.sin(time*1.3+i)*9-py*10*z;
      const host=z>0?front:back; if(d.parentNode!==host)host.append(d);
      d.style.zIndex=Math.round(100+z*50);
      d.style.transform=`translate(${x}px,${y}px) rotate(${Math.sin(a)*16}deg) scale(${s})`;
    });
    sod.forEach((s,i)=>s.style.transform=`rotate(${Math.sin(time*.9+i*2)*3.2+px*3}deg)`);
    me.style.transform=`translate(${-px*10}px,0)`;
    sun.style.transform=`translate(${px*16}px,${py*12}px)`;
  };
}
