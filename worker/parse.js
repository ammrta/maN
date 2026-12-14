export function interpret(text,today){
 const clean=text.toLowerCase().replace(/ё/g,'е');
 const patterns={diploma:/дипл[ао]?м|вкр|diplom/iu,essay:/реф[еи]?рат|рефера|реф\b|referat/iu,presentation:/пр[еи]?з[еи]?нт|през[ауые]|слайд|ppt|powerpoint|presentation/iu};
 const matches=Object.entries(patterns).filter(([,re])=>re.test(clean)).map(([key])=>key);
 const service=matches.length===1?matches[0]:null;
 const base=new Date(/^\d{4}-\d{2}-\d{2}$/.test(today||'')?today+'T12:00:00Z':new Date().toISOString().slice(0,10)+'T12:00:00Z');
 const dateAfter=n=>{const d=new Date(base);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
 let date='',dateHint='';
 const numeric=clean.match(/(?:к |до |на |дедлайн[: ]*)?(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?/);
 if(numeric){let year=numeric[3]?Number(numeric[3]):base.getUTCFullYear();if(year<100)year+=2000;let d=new Date(Date.UTC(year,Number(numeric[2])-1,Number(numeric[1]),12));if(d.getUTCMonth()===Number(numeric[2])-1&&d.getUTCDate()===Number(numeric[1])){if(!numeric[3]&&d<base)d.setUTCFullYear(year+1);date=d.toISOString().slice(0,10)}}
 else if(/послезавтра/.test(clean))date=dateAfter(2);
 else if(/завтра/.test(clean))date=dateAfter(1);
 else if(/сегодня/.test(clean))date=dateAfter(0);
 else {const days=clean.match(/через\s+(\d{1,3})\s*(?:дн|день|дня)/);if(days)date=dateAfter(Number(days[1]));else if(/через неделю/.test(clean))date=dateAfter(7);else{const weekdays=[/воскресень/,/понедельник/,/вторник/,/сред[уыа]/,/четверг/,/пятниц/,/суббот/];const day=weekdays.findIndex(re=>re.test(clean));if(day>=0){date=dateAfter((day-base.getUTCDay()+7)%7||7);dateHint='Ближайший указанный день — проверьте дату.'}}}
 const volume=clean.match(/(\d{1,3})\s*(слайд[а-я]*|стр(?:аниц[а-я]*)?\.?)/u);
 const contact=text.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}|@[a-zA-Z][\w]{3,}|\+\d[\d ()-]{7,}\d/i)?.[0]||'';
 const topic=text.match(/(?:по теме|тема)\s*[:—-]?\s*[«"]([^»"\n]+)[»"]/i)?.[1]||text.match(/(?:по теме|тема)\s*[:—-]?\s*([^\n.!?]+)/i)?.[1]||'';
 const budget=text.match(/(?:бюджет\s*)?(\d[\d ]{0,7})\s*(₽|руб\w*|byn|бел\w*\s*руб\w*|€|евро|eur|\$|usd|pln|злот\w*)/iu)?.[0]||'';
 const missing=[];if(!service)missing.push(matches.length>1?'В запросе несколько услуг. Выберите одну для этой заявки.':'Выберите услугу.');if(!date)missing.push('Укажите срок.');
 return {service,date,dateHint,volume:volume?volume[0]:'',contact,topic:topic.slice(0,200),budget,missing,raw:text};
}

// Character-trigram nearest neighbour classifier, tolerant of inflection and typos.
const examples={
 diploma:['praca dyplomowa','licencjat','licencjacka','magisterska','magisterka','inżynierska','thesis','dissertation','диплом','магистерская','бакалаврская'],
 presentation:['prezentacja','slajdów','prezka','powerpoint','presentation','slides','презентация','слайды','презу'],
 essay:['referat','essay','wypracowanie','реферат','эссе']
};
const grams=w=>new Set((' '+w).match(/(?=.{3})/g)?.map((_,i)=>(' '+w).slice(i,i+3))||[]);
const training=Object.entries(examples).flatMap(([service,words])=>words.map(w=>[service,grams(w)]));
function inferService(text){
 let best=.54,choice=null;
 for(const word of text.match(/[\p{L}]{5,}/gu)||[]){
  const x=grams(word);
  for(const [service,y] of training){
   let common=0;
   for(const g of x)if(y.has(g))common++;
   const score=2*common/(x.size+y.size);
   if(score>best){best=score;choice=service}
  }
 }
 return choice;
}
export function suggest(text,today){
 const p=interpret(text,today),s=text.toLowerCase();
 const service=p.service||inferService(s)||'other';
 const edit=/popraw|korekt|edyt|edit|revise|правк|исправ|редакт/.test(s);
 const planId=service==='diploma'?/premium|премиум/.test(s)?'diploma-premium':edit?'diploma-edit':/rozdział|chapter|раздел|глав[ауые]/.test(s)?'diploma-sections':'diploma-full':
 service==='presentation'?edit?'presentation-edit':/dodaj|dopis|kilka|add |добав|несколько/.test(s)?'presentation-slides':'presentation-full':
 service==='essay'?'essay-full':'other-custom';
 const n=Number(s.match(/(\d{1,4})\s*(?:stron|str\b|pages?|стр)/)?.[1]);
 const days=/jutro|tomorrow/.test(s)?1:Number(s.match(/(?:za|w|in|within|через|за)\s*(\d{1,3})\s*(?:dni|dzień|days?|дн|ден)/)?.[1]);
 let date=p.date;
 if(!date&&days&&/^\d{4}-\d\d-\d\d$/.test(today)&&Number.isFinite(Date.parse(today)))date=new Date(Date.parse(today)+days*86400000).toISOString().slice(0,10);
 const delta=date?(Date.parse(date)-Date.parse(today))/86400000:Infinity;
 return {planId,date,topic:(p.topic||text.match(/(?:temat|topic|about)\s*[:–-]?\s*([^,;.\n]+)/i)?.[1]||'').trim().slice(0,200),
 education:/magist|master|магистр/.test(s)?'master':'bachelor',
 pages:n>120?'120+':n>80?'80-120':n>50?'50-80':'30-50',
 speed:delta<=2||/экспресс|express|ekspres/.test(s)?'express':delta<=6||/piln|urgent|сроч/.test(s)?'urgent':delta<=14?'fast':'standard',
 language:/angiel|english|англ/.test(s)?'Английский':/polsk|polish|польск/.test(s)?'Польский':/rosyj|russian|русск/.test(s)?'Русский':/białorus|белорус|belarusian/.test(s)?'Белорусский':null};
}
