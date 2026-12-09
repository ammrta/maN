/* UI strings only. User text and original order records are never translated. */
(() => {
const translations = {
'ВАША ЗАДАЧА. ПРОЩЕ.':['YOUR TASK. SIMPLER.','TWOJE ZADANIE. PROŚCIEJ.'],
'Что делаем':['What do you need','Co robimy'],
'Диплом':['Thesis','Praca dyplomowa'], 'Реферат':['Essay','Referat'], 'Презентация':['Presentation','Prezentacja'], 'Другое':['Other','Inne'],
'4 тарифа':['4 options','4 warianty'], '3 тарифа':['3 options','3 warianty'], 'По вашей теме':['On your topic','Na Twój temat'],
'Если вашей задачи нет в списке':['For anything else you need','Jeśli nie widzisz swojego zadania'], 'Обсудим':['Let’s discuss','Porozmawiajmy'],
'Главная':['Home','Główna'], 'Чаты':['Chats','Czaty'], 'Мои заказы':['My orders','Moje zamówienia'], 'Мои заявки':['My orders','Moje zamówienia'],
'Документы':['Documents','Dokumenty'], 'Мои документы':['My documents','Moje dokumenty'], 'Язык':['Language','Język'],
'Назад':['Back','Wstecz'], 'Выберите подходящий':['Choose an option','Wybierz wariant'], 'Цена по запросу':['Price on request','Cena na zapytanie'],
'Правки готового диплома':['Thesis revisions','Poprawki gotowej pracy'], 'Редактирование и доработка вашего текста':['Editing and improving your text','Redakcja i dopracowanie tekstu'],
'Единичные разделы':['Individual sections','Pojedyncze rozdziały'], 'Отдельная глава или раздел':['A chapter or a section','Osobny rozdział lub część'],
'Полноценный диплом':['Full thesis','Pełna praca dyplomowa'], 'Работа целиком по вашим требованиям':['A complete project based on your requirements','Cała praca zgodnie z wymaganiami'],
'Премиум':['Premium','Premium'], 'Полноценный диплом · антиплагиат · правки':['Full thesis · plagiarism check · revisions','Pełna praca · kontrola antyplagiatowa · poprawki'],
'Редактирование готовой':['Edit an existing presentation','Redakcja gotowej prezentacji'], 'Правки содержания и оформления':['Content and design revisions','Poprawki treści i wyglądu'],
'Несколько слайдов':['A few slides','Kilka slajdów'], 'Дополнение существующей презентации':['Extend an existing presentation','Uzupełnienie istniejącej prezentacji'],
'Презентация с нуля':['Presentation from scratch','Prezentacja od podstaw'], 'Структура, содержание и оформление':['Structure, content and design','Struktura, treść i wygląd'],
'По вашей теме и требованиям':['Your topic and requirements','Twój temat i wymagania'], 'Опишите задачу — обсудим в чате':['Describe your task — we’ll discuss it in chat','Opisz zadanie — omówimy je na czacie'],
'Обновить':['Refresh','Odśwież'], 'Ваши данные':['Your details','Twoje dane'], 'Подставим в следующий заказ.':['We’ll fill these in for your next order.','Uzupełnimy je przy następnym zamówieniu.'],
'Имя':['First name','Imię'], 'Фамилия':['Last name','Nazwisko'], 'Учебное заведение':['University or school','Uczelnia lub szkoła'], 'Специальность':['Field of study','Kierunek studiów'],
'Сохранить':['Save','Zapisz'], 'Добавить':['Add','Dodaj'], 'Методичка, исходники, готовые работы. До 10 МБ на файл.':['Guidelines, source files, completed work. Up to 10 MB per file.','Wytyczne, pliki źródłowe, gotowe prace. Do 10 MB na plik.'],
'Заявки':['Orders','Zamówienia'], 'Тарифы':['Pricing','Cennik'], 'Экспорт':['Export','Eksport'], 'Поиск':['Search','Szukaj'], 'Статус':['Status','Status'], 'Все статусы':['All statuses','Wszystkie statusy'],
'Новая':['New','Nowe'], 'Уточнение':['Clarifying details','Ustalanie szczegółów'], 'В работе':['In progress','W realizacji'], 'На проверке':['In review','Do sprawdzenia'], 'Завершена':['Completed','Zakończone'], 'Готово':['Done','Gotowe'],
'Стартовые цены. Пустое поле — цена по запросу.':['Starting prices. Leave blank for a quote.','Ceny początkowe. Puste pole oznacza cenę na zapytanie.'], 'Сохранить тарифы':['Save pricing','Zapisz cennik'], 'По запросу':['On request','Na zapytanie'],
'Заявка':['Order','Zamówienie'], 'Язык работы':['Language of the work','Język pracy'], 'Русский':['Russian','Rosyjski'], 'Белорусский':['Belarusian','Białoruski'], 'Английский':['English','Angielski'], 'Польский':['Polish','Polski'], 'Другой':['Other','Inny'], 'Другой язык':['Other language','Inny język'], 'Укажите язык':['Specify the language','Podaj język'],
'Тема':['Topic','Temat'], 'О чём работа?':['What is the topic?','Jaki jest temat?'], 'Срок':['Deadline','Termin'], 'Исходные данные':['Initial information','Dane początkowe'],
'Опишите как есть: что нужно сделать, объём, требования…':['Describe what you need, the scope and requirements…','Opisz zadanie, zakres i wymagania…'],
'Уточнить по описанию':['Fill from description','Uzupełnij z opisu'], 'Учебные данные':['Study details','Dane dotyczące studiów'], 'Прикрепить документы':['Attach documents','Dołącz dokumenty'],
'Выбранные файлы будут доступны исполнителю этой заявки.':['Selected files will be shared with the person handling this order.','Wybrane pliki będą dostępne dla wykonawcy tego zamówienia.'],
'Загрузить файл':['Upload a file','Prześlij plik'], 'Общение — в чате maN':['Discuss everything in maN chat','Kontakt na czacie maN'], 'Оставить заявку':['Place order','Złóż zamówienie'], 'Войти и продолжить':['Sign in to continue','Zaloguj się i kontynuuj'],
'Закрыть анкету':['Close form','Zamknij formularz'], 'Заказ принят':['Order received','Zamówienie przyjęte'], 'Детали и переписка — в ваших заказах.':['Details and chat are in your orders.','Szczegóły i rozmowy znajdziesz w swoich zamówieniach.'],
'Открыть чат':['Open chat','Otwórz czat'], 'Чат заказа':['Order chat','Czat zamówienia'], 'Закрыть чат':['Close chat','Zamknij czat'], 'Переписка':['Conversation','Rozmowa'], 'Сообщение':['Message','Wiadomość'],
'Напишите сообщение…':['Write a message…','Napisz wiadomość…'], 'Отправить':['Send','Wyślij'], 'Только вы и maN':['Just you and maN','Tylko Ty i maN'],
'Количество заказов':['Number of orders','Liczba zamówień'], 'Реальное количество заказов в системе':['Actual number of orders','Rzeczywista liczba zamówień'], 'Не удалось загрузить количество':['Unable to load the count','Nie udało się wczytać liczby'],
'Заказов пока нет. Выберите услугу на главной.':['No orders yet. Choose a service on the home screen.','Nie masz jeszcze zamówień. Wybierz usługę na stronie głównej.'],
'Чат появится после первого заказа.':['Your chat will appear after your first order.','Czat pojawi się po pierwszym zamówieniu.'],
'Всё в вашем аккаунте':['Everything in your account','Wszystko na Twoim koncie'], 'Войдите, чтобы видеть свои заказы, переписку и документы.':['Sign in to see your orders, chats and documents.','Zaloguj się, aby zobaczyć zamówienia, czaty i dokumenty.'], 'Войти':['Sign in','Zaloguj się'],
'Загрузка…':['Loading…','Ładowanie…'], 'Загружаем…':['Uploading…','Przesyłanie…'], 'Тарифы ещё загружаются. Попробуйте через несколько секунд.':['Pricing is loading. Try again in a moment.','Cennik się ładuje. Spróbuj za chwilę.'],
'Не удалось проверить вход. Обновите страницу.':['Unable to verify sign-in. Refresh the page.','Nie udało się sprawdzić logowania. Odśwież stronę.'], 'Не удалось загрузить тарифы. Обновите страницу.':['Unable to load pricing. Refresh the page.','Nie udało się wczytać cennika. Odśwież stronę.'],
'Документы будут доступны после входа.':['Documents are available after sign-in.','Dokumenty będą dostępne po zalogowaniu.'], 'Черновик восстановлен. Проверьте и отправьте заказ.':['Draft restored. Review and submit your order.','Przywrócono szkic. Sprawdź i wyślij zamówienie.'],
'Не удалось сохранить черновик. Войдите через «Мои заказы» и вернитесь к форме.':['Unable to save the draft. Sign in through My orders and return to the form.','Nie udało się zapisać szkicu. Zaloguj się przez Moje zamówienia i wróć do formularza.'],
'Выберите язык работы.':['Choose the language of the work.','Wybierz język pracy.'], 'Выберите сегодняшнюю или будущую дату.':['Choose today or a future date.','Wybierz dzisiejszą lub przyszłą datę.'], 'Вход ещё проверяется. Попробуйте ещё раз.':['Sign-in is still being verified. Try again.','Logowanie jest sprawdzane. Spróbuj ponownie.'],
'Сократите название языка.':['Shorten the language name.','Skróć nazwę języka.'], 'Опишите задачу в поле выше.':['Describe your task above.','Opisz zadanie w polu powyżej.'],
'В описании другая услуга. Проверьте выбранный тариф.':['The description mentions a different service. Check your selected option.','Opis dotyczy innej usługi. Sprawdź wybrany wariant.'],
'Уточнили поля по описанию. Проверьте перед отправкой.':['Fields updated from your description. Check them before submitting.','Pola uzupełniono z opisu. Sprawdź je przed wysłaniem.'], 'Уточните тему и срок в полях анкеты.':['Enter the topic and deadline in the form.','Podaj temat i termin w formularzu.'],
'Документов пока нет.':['No documents yet.','Brak dokumentów.'], 'Сохранено. Подставим в следующий заказ.':['Saved. We’ll use these details next time.','Zapisano. Użyjemy tych danych przy kolejnym zamówieniu.'], 'Добавьте исходники или методичку.':['Add source files or guidelines.','Dodaj materiały źródłowe lub wytyczne.'],
'Можно прикрепить до 10 файлов.':['You can attach up to 10 files.','Możesz dołączyć do 10 plików.'], 'Файл должен быть не больше 10 МБ.':['The file must be no larger than 10 MB.','Plik nie może przekraczać 10 MB.'], 'Файл сохранён.':['File saved.','Plik zapisany.'],
'Доступ закрыт.':['Access denied.','Brak dostępu.'], 'Доступ закрыт':['Access denied','Brak dostępu'], 'Заявок не найдено.':['No orders found.','Nie znaleziono zamówień.'], 'Старая заявка без привязанного аккаунта':['Legacy order without a linked account','Starsze zamówienie bez powiązanego konta'],
'Сохранено. Тарифы обновлены на сайте.':['Saved. Pricing has been updated.','Zapisano. Cennik został zaktualizowany.'], 'Детали заказа':['Order details','Szczegóły zamówienia'], 'Здесь можно уточнить детали и обсудить заявку.':['Discuss the details of your order here.','Tutaj możesz omówić szczegóły zamówienia.'],
'Сервис недоступен. Попробуйте ещё раз.':['Service unavailable. Please try again.','Usługa niedostępna. Spróbuj ponownie.'], 'Ошибка сервера':['Server error','Błąd serwera'],
'Войдите в аккаунт':['Sign in to your account','Zaloguj się na konto'], 'Метод не поддерживается':['Method not supported','Metoda nieobsługiwana'], 'Недопустимый источник':['Request origin not allowed','Niedozwolone źródło żądania'],
'Проверьте цены и валюту':['Check prices and currency','Sprawdź ceny i walutę'], 'Слишком много данных':['Too much data','Za dużo danych'], 'Некорректные данные':['Invalid data','Nieprawidłowe dane'], 'Проверьте личные данные':['Check your personal details','Sprawdź dane osobowe'],
'Хранилище временно недоступно':['Storage is temporarily unavailable','Magazyn plików jest chwilowo niedostępny'], 'Некорректное имя файла':['Invalid file name','Nieprawidłowa nazwa pliku'],
'Допустимы PDF, Word, PowerPoint, Excel, TXT и изображения':['Use PDF, Word, PowerPoint, Excel, TXT or image files','Dozwolone: PDF, Word, PowerPoint, Excel, TXT i obrazy'],
'Файл должен быть не больше 10 МБ':['File size must not exceed 10 MB','Plik nie może przekraczać 10 MB'], 'Файл пустой':['The file is empty','Plik jest pusty'], 'Документ недоступен':['Document unavailable','Dokument niedostępny'], 'Файл недоступен':['File unavailable','Plik niedostępny'], 'Заявка недоступна':['Order unavailable','Zamówienie niedostępne'],
'Сократите описание':['Shorten your description','Skróć opis'], 'Некорректная заявка':['Invalid order','Nieprawidłowe zamówienie'], 'Заполните имя, фамилию, язык, тему, срок и исходные данные':['Enter your name, language, topic, deadline and initial information','Uzupełnij imię, nazwisko, język, temat, termin i dane początkowe'],
'Проверьте дату':['Check the date','Sprawdź datę'], 'Этот номер заявки недоступен':['This order number is unavailable','Ten numer zamówienia jest niedostępny'], 'Можно прикрепить до 10 документов':['You can attach up to 10 documents','Możesz dołączyć do 10 dokumentów'],
'Войдите, чтобы открыть свои заявки':['Sign in to see your orders','Zaloguj się, aby zobaczyć zamówienia'], 'Войдите, чтобы открыть переписку':['Sign in to open the chat','Zaloguj się, aby otworzyć czat'], 'Переписка недоступна':['Chat unavailable','Czat niedostępny'],
'Эта старая заявка ещё не связана с аккаунтом клиента':['This legacy order is not linked to a client account','To starsze zamówienie nie jest powiązane z kontem klienta'], 'Сообщение слишком длинное':['Message too long','Wiadomość jest za długa'], 'Некорректное сообщение':['Invalid message','Nieprawidłowa wiadomość'],
'Напишите сообщение до 4000 символов':['Write a message of up to 4,000 characters','Napisz wiadomość do 4000 znaków'], 'Не удалось отправить сообщение':['Unable to send the message','Nie udało się wysłać wiadomości'], 'Не удалось выполнить запрос. Попробуйте ещё раз.':['Request failed. Please try again.','Nie udało się wykonać żądania. Spróbuj ponownie.'],
'Доступ только владельцу':['Owner access only','Dostęp tylko dla właściciela'], 'Некорректный статус':['Invalid status','Nieprawidłowy status'], 'Заявка не найдена':['Order not found','Nie znaleziono zamówienia'],
'Разделы':['Sections','Sekcje'], 'Клиент':['Client','Klient']
};
const supported=['ru','en','pl'];
function resolve(mode,languages){if(supported.includes(mode))return mode;for(const value of languages||[]){const base=String(value).toLowerCase().split(/[-_]/)[0];if(supported.includes(base))return base}return 'en'}
let mode='auto';try{const saved=localStorage.getItem('man-ui-language');if(saved==='auto'||supported.includes(saved))mode=saved}catch{}
let language=resolve(mode,navigator.languages?.length?navigator.languages:[navigator.language]);
function tr(text){if(language==='ru')return text;const index=language==='en'?0:1;const direct=translations[text];if(direct)return direct[index];
if(/^от [\d\s.,]+ (BYN|RUB|USD|EUR|PLN)$/.test(text))return (language==='en'?'from ':'od ')+text.slice(3);
if(/^(заказ|заказа|заказов)$/.test(text))return language==='en'?(text==='заказ'?'order':'orders'):({заказ:'zamówienie',заказа:'zamówienia',заказов:'zamówień'}[text]);
if(/^Статус: /.test(text))return 'Status: '+tr(text.slice(8));
if(/^Цена — /.test(text))return (language==='en'?'Price — ':'Cena — ')+tr(text.slice(7));
if(/^Валюта — /.test(text))return (language==='en'?'Currency — ':'Waluta — ')+tr(text.slice(9));
if(/^Клиент · /.test(text))return tr('Клиент')+text.slice(6);
if(/^Срок: \d{4}-\d{2}-\d{2} · /.test(text)){const [date,rate]=text.slice(6).split(' · ');return (language==='en'?'Deadline: ':'Termin: ')+date+' · '+tr(rate)}
if(/^(Диплом|Реферат|Презентация|Другое) · /.test(text)){const [service,status]=text.split(' · ');return tr(service)+' · '+tr(status)}
if(/^#[A-F0-9]{8} · /.test(text)){const split=text.split(' · ');return split[0]+' · '+tr(split.slice(1).join(' · '))}
if(/^\d[\d.,]* (МБ|КБ)$/.test(text))return text.replace('МБ','MB').replace('КБ','KB');
return text}
window.maNLocale=()=>({ru:'ru-RU',en:'en-GB',pl:'pl-PL'}[language]);window.maNTranslate=tr;
const sources=new WeakMap(),attributeSources=new WeakMap();let scheduled=false;
const observer=new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(()=>{scheduled=false;render()})}});
function render(){observer.disconnect();document.documentElement.lang=language;const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){const parent=node.parentElement;if(!parent||parent.closest('script,style,[translate="no"],textarea,input'))continue;const current=node.nodeValue,previous=sources.get(node);const original=previous&&current===previous.last?previous.source:current;const match=original.match(/^(\s*)([\s\S]*?)(\s*)$/);const next=match[1]+tr(match[2])+match[3];if(parent.tagName==='OPTION'&&!parent.hasAttribute('value'))parent.value=original;if(current!==next)node.nodeValue=next;sources.set(node,{source:original,last:next})}
for(const el of document.querySelectorAll('[placeholder],[aria-label],[title]')){if(el.closest('[translate="no"]'))continue;let record=attributeSources.get(el)||{};for(const key of ['placeholder','aria-label','title']){if(!el.hasAttribute(key))continue;const current=el.getAttribute(key),old=record[key];const source=old&&current===old.last?old.source:current;const next=tr(source);if(current!==next)el.setAttribute(key,next);record[key]={source,last:next}}attributeSources.set(el,record)}
const picker=document.querySelector('#site-language');if(picker){picker.value=mode;picker.querySelector('[value="auto"]').textContent='🌐 Auto · '+({ru:'🇷🇺',en:'🇬🇧',pl:'🇵🇱'}[resolve('auto',navigator.languages?.length?navigator.languages:[navigator.language])])}observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']})}
function change(value,save=true){mode=value==='auto'||supported.includes(value)?value:'auto';language=resolve(mode,navigator.languages?.length?navigator.languages:[navigator.language]);if(save)try{localStorage.setItem('man-ui-language',mode)}catch{}render();window.dispatchEvent(new CustomEvent('man-language-change',{detail:language}))}
function start(){document.querySelector('#site-language').addEventListener('change',e=>change(e.target.value));render()}
window.addEventListener('languagechange',()=>{if(mode==='auto')change('auto',false)});window.addEventListener('storage',e=>{if(e.key==='man-ui-language')change(e.newValue||'auto',false)});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
