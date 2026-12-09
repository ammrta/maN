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
 const missing=[];if(!service)missing.push(matches.length>1?'В запросе несколько услуг. Выберите одну для этой заявки.':'Выберите услугу.');if(!date)missing.push('Укажите срок.');if(!contact)missing.push('Добавьте контакт.');
 return {service,date,dateHint,volume:volume?volume[0]:'',contact,topic:topic.slice(0,200),budget,missing,raw:text};
}
