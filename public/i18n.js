/* UI strings only. User text and original order records are never translated. */
(() => {
const translations = {
"Оплатить онлайн": ["Pay online", "Zapłać online"], "Не удалось открыть оплату. Попробуйте позже.": ["Checkout unavailable. Try again later.", "Nie udało się otworzyć płatności. Spróbuj później."], "Платёж пока недоступен.": ["Payment is not available yet.", "Płatność jest jeszcze niedostępna."], "Ожидается подтверждение онлайн-платежа.": ["Waiting for payment confirmation.", "Czekamy na potwierdzenie płatności."], "Опишите задачу": ["Describe your request", "Opisz zadanie"], "Заполнить анкету": ["Fill in form", "Uzupełnij formularz"], "Опишите задачу своими словами": ["Describe what you need", "Napisz, czego potrzebujesz"], "Установить": ["Install", "Zainstaluj"], "Откройте меню браузера и выберите «Установить приложение». На iPhone нажмите «Поделиться» и «На экран Домой».": ["Select Install app in your browser menu. On iPhone, tap Share and Add to Home Screen.", "W menu przeglądarki wybierz „Zainstaluj aplikację”. Na iPhonie wybierz „Udostępnij” i „Do ekranu początkowego”."], "Проверьте предложенный тариф, язык, объём и дату перед отправкой.": ["Check the plan, language, length and date before submitting.", "Przed wysłaniem sprawdź wariant, język, objętość i termin."],
"Окончательная цена": ["Final price", "Cena końcowa"], "Первый платёж — после получения первого раздела с водяным знаком.": ["Pay the first instalment after receiving the first watermarked chapter.", "Pierwsza płatność po otrzymaniu pierwszego rozdziału ze znakiem wodnym."], "Первый платёж — после получения предварительного материала с водяным знаком.": ["Pay the first instalment after receiving a watermarked preview.", "Pierwsza płatność po otrzymaniu wersji wstępnej ze znakiem wodnym."], "Второй — после ознакомления с готовым дипломом.": ["Pay the second after reviewing the completed thesis.", "Druga po zapoznaniu się z gotową pracą dyplomową."], "Второй — после ознакомления с готовой работой.": ["Pay the second after reviewing the finished work.", "Druga po zapoznaniu się z gotową pracą."], "Оригинал можно скачать после согласования работы и полной оплаты.": ["Download the original after approval and full payment.", "Oryginał pobierzesz po akceptacji pracy i pełnej płatności."], "Понятно": ["Got it", "Rozumiem"], "Ожидается оплата.": ["Awaiting payment.", "Oczekiwanie na płatność."], "Первый этап готов. Доступен материал с водяным знаком. Ожидается первый платёж.": ["Stage one is ready. A watermarked preview is available. First payment due.", "Pierwszy etap gotowy. Dostępny podgląd ze znakiem wodnym. Czekamy na pierwszą płatność."], "Доступен новый материал с водяным знаком.": ["A new watermarked preview is available.", "Dostępny nowy podgląd ze znakiem wodnym."], "Первый платёж прошёл успешно.": ["First payment received.", "Otrzymaliśmy pierwszą płatność."], "Второй платёж прошёл успешно.": ["Second payment received.", "Otrzymaliśmy drugą płatność."], "Оплата прошла успешно.": ["Payment received.", "Płatność zakończona pomyślnie."], "Работа готова. Ожидается второй платёж.": ["Work complete. Second payment due.", "Praca gotowa. Czekamy na drugą płatność."],
"Этот код позволит восстановить доступ, если вы забудете пароль. Сохраните его в надёжном месте — повторно он не отображается.":["Use this code to recover access if you forget your password. Store it safely; it will not be shown again.", "Ten kod pozwoli odzyskać dostęp, jeśli zapomnisz hasła. Zapisz go bezpiecznie; nie będzie wyświetlony ponownie."],
"Логин: 3–64 латинских символа. Пароль: от 12 до 128 символов.":["Username: 3–64 Latin characters. Password: 12–128 characters.", "Login: 3–64 znaki łacińskie. Hasło: 12–128 znaków."],
"Неверный логин или пароль":["Incorrect username or password", "Nieprawidłowy login lub hasło"],
"Этот логин уже занят":["This username is taken", "Ta nazwa użytkownika jest zajęta"],
"Неверный логин или код восстановления":["Incorrect username or recovery code", "Nieprawidłowy login lub kod odzyskiwania"],
"Слишком много попыток. Попробуйте через 15 минут.":["Too many attempts. Try again in 15 minutes.", "Zbyt wiele prób. Spróbuj ponownie za 15 minut."],

"Аккаунт":["Account", "Konto"],
"На главную":["Home", "Strona główna"],
"Ваши заказы, документы и переписка.":["Your orders, documents and messages.", "Twoje zamówienia, dokumenty i wiadomości."],
"Логин":["Username", "Nazwa użytkownika"],
"Пароль":["Password", "Hasło"],
"Латинские буквы и цифры":["Latin letters and numbers", "Litery łacińskie i cyfry"],
"Не менее 12 символов":["At least 12 characters", "Co najmniej 12 znaków"],
"Создать аккаунт":["Create account", "Utwórz konto"],
"Забыли пароль?":["Forgot password?", "Nie pamiętasz hasła?"],
"Восстановить доступ":["Recover account", "Odzyskaj dostęp"],
"Код восстановления":["Recovery code", "Kod odzyskiwania"],
"Сменить пароль":["Change password", "Zmień hasło"],
"Аккаунт владельца":["Owner account", "Konto właściciela"],
"Сохраните код восстановления":["Save your recovery code", "Zapisz kod odzyskiwania"],
"Код сохранён — продолжить":["Code saved — continue", "Kod zapisany — kontynuuj"],
"Выйти":["Sign out", "Wyloguj się"],

'Исполнитель':['Specialist','Wykonawca'],

'Ожидается подтверждение стоимости.':['Awaiting price confirmation.','Oczekiwanie na potwierdzenie ceny.'],
'Готовим предварительные материалы.':['Preparing preview materials.','Przygotowujemy materiały wstępne.'],
'Первый платёж подтверждён. Второй — после готовности и согласования работы.':['First payment confirmed. The second follows completion and approval.','Pierwsza płatność potwierdzona. Druga po przygotowaniu i akceptacji pracy.'],
'Заказ завершён. Итоговый материал доступен для скачивания.':['Order completed. The final material is available to download.','Zamówienie zakończone. Materiał końcowy jest dostępny do pobrania.'],

"С чего начнём":["Where shall we start", "Od czego zaczniemy"],
"С чего начнём?":["Where shall we start?", "Od czego zaczniemy?"],
"Другие услуги":["Other services", "Inne usługi"],
"Активные заказы":["Active orders", "Aktywne zamówienia"],
"активных заказов":["active orders", "aktywnych zamówień"],
"Реальные активные заказы":["Real active orders", "Rzeczywiste aktywne zamówienia"],
"Выберите уровень образования":["Choose education level", "Wybierz poziom studiów"],
"Уровень образования":["Education level", "Poziom studiów"],
"Лиценциат":["Bachelor’s degree", "Licencjat"],
"Магистратура":["Master’s degree", "Magisterium"],
"Бакалаврский уровень":["Bachelor’s level", "Studia licencjackie"],
"Магистерский уровень":["Master’s level", "Studia magisterskie"],
"Лиценциат · бакалаврский уровень":["Bachelor’s degree · undergraduate", "Licencjat · studia pierwszego stopnia"],
"Магистратура · магистерский уровень":["Master’s degree · postgraduate", "Magisterium · studia drugiego stopnia"],
"Объём работы":["Approximate length", "Objętość pracy"],
"30–50 страниц":["30–50 pages", "30–50 stron"],
"50–80 страниц":["50–80 pages", "50–80 stron"],
"80–120 страниц":["80–120 pages", "80–120 stron"],
"Более 120 страниц":["Over 120 pages", "Ponad 120 stron"],
"Срок выполнения":["Turnaround", "Termin realizacji"],
"от":["from","od"],
"Стандартный":["Standard","Standardowy"],
"Ускоренный":["Fast","Przyspieszony"],
"Срочный":["Urgent","Pilny"],
"Экспресс":["Express","Ekspresowy"],
"28–34 дня":["28–34 days","28–34 dni"],
"7–14 дней":["7–14 days","7–14 dni"],
"3–6 дней":["3–6 days","3–6 dni"],
"2 дня":["2 days","2 dni"],
"Стандартный · 28–34 дня":["Standard · 28–34 days", "Standardowy · 28–34 dni"],
"Ускоренный · 7–14 дней":["Fast · 7–14 days", "Przyspieszony · 7–14 dni"],
"Срочный · 3–6 дней":["Urgent · 3–6 days", "Pilny · 3–6 dni"],
"Экспресс · 2 дня":["Express · 2 days", "Ekspresowy · 2 dni"],
"Оплата":["Payment", "Płatność"],
"Полная оплата":["Full payment", "Płatność pełna"],
"В два этапа":["Two instalments", "W dwóch etapach"],
"На первый заказ":["Off your first order", "Na pierwsze zamówienie"],
"Скидка применится автоматически после входа, если у вас ещё нет заказов.":["Applied automatically after sign-in if you have no previous orders.", "Rabat naliczy się automatycznie po zalogowaniu, jeśli nie masz wcześniejszych zamówień."],
"Заявка принята":["Order received", "Zgłoszenie przyjęte"],
"Материалы проверены":["Materials checked", "Materiały sprawdzone"],
"Ожидает согласования":["Awaiting your approval", "Oczekuje na akceptację"],
"Завершён":["Completed", "Zakończone"],
"Этапы и оплата":["Progress and payments", "Etapy i płatności"],
"Рассчитываем…":["Calculating…", "Obliczamy…"],
"Стоимость уточним в чате":["We’ll confirm the price in chat", "Cenę ustalimy na czacie"],
"Предварительно, от":["Estimate, from", "Wstępnie, od"],
"Стоимость заказа":["Order price", "Cena zamówienia"],
"Скидка на первый заказ −10%":["First-order discount −10%", "Rabat na pierwsze zamówienie −10%"],
"Предварительная стоимость. Итоговую цену подтвердим после уточнения требований.":["Preliminary price. We’ll confirm the total after reviewing your requirements.", "Cena wstępna. Cenę końcową potwierdzimy po ustaleniu wymagań."],
"Суммы двух платежей согласуем до оплаты.":["We’ll agree both instalments before payment.", "Kwoty obu rat ustalimy przed płatnością."],
"Подтвердить стоимость":["Confirm price", "Potwierdź cenę"],
"Стоимость подтверждена":["Price confirmed", "Cena potwierdzona"],
"Материалы согласованы":["Materials approved", "Materiały zaakceptowane"],
"Предварительный материал":["Preview material", "Materiał wstępny"],
"Итоговый материал":["Final material", "Materiał końcowy"],
"Доступен после согласования и полной оплаты":["Available after approval and full payment", "Dostępny po akceptacji i pełnej płatności"],
"Согласовать материалы":["Approve materials", "Zaakceptuj materiały"],
"Уведомления":["Notifications", "Powiadomienia"],
"Ожидается оплата. Условия и способ — в чате.":["Awaiting payment. Arrange the method in chat.", "Oczekiwanie na płatność. Warunki i sposób — na czacie."],
"Материалы заказов":["Order materials", "Materiały zamówień"],
"Материалы появятся по мере выполнения заказа.":["Materials will appear as work progresses.", "Materiały pojawią się w trakcie realizacji."],
"Условия старого заказа уточняются в чате.":["Discuss this older order’s terms in chat.", "Warunki wcześniejszego zamówienia ustal na czacie."],
"Расчёт цены":["Price calculation", "Obliczanie ceny"],
"Не настроено":["Not configured", "Nie ustawiono"],
"Первый платёж, %":["First payment, %", "Pierwsza płatność, %"],
"Управление заказом":["Order management", "Zarządzanie zamówieniem"],
"Итоговая стоимость со скидкой":["Final price including discount", "Cena końcowa z rabatem"],
"Отправить стоимость на согласование":["Send price for approval", "Wyślij cenę do akceptacji"],
"Учёт фактически полученного платежа. Это не списание денег.":["Record a payment actually received. This does not charge money.", "Zapis rzeczywiście otrzymanej płatności. Nie pobiera pieniędzy."],
"Номер банковской операции":["Bank transaction reference", "Numer transakcji bankowej"],
"Предварительный PDF — водяной знак добавится автоматически":["Preview PDF — watermark added automatically", "Wstępny PDF — znak wodny dodamy automatycznie"],
"Итоговый файл — закрыт до согласования и оплаты":["Final file — locked until approval and payment", "Plik końcowy — zablokowany do akceptacji i płatności"],
"Заявка принята. Заказ зарегистрирован.":["Order received and registered.", "Zgłoszenie przyjęte. Zamówienie zarejestrowane."],
"Стоимость рассчитана. Подтвердите её в заказе.":["Price calculated. Confirm it in your order.", "Cena obliczona. Potwierdź ją w zamówieniu."],
"Клиент подтвердил стоимость":["Customer confirmed the price", "Klient potwierdził cenę"],
"Материалы согласованы клиентом":["Materials approved by customer", "Materiały zaakceptowane przez klienta"],
"Первый этап готов. Предварительный материал с водяным знаком доступен.":["First stage ready. Watermarked preview is available.", "Pierwszy etap gotowy. Dostępny podgląd ze znakiem wodnym."],
"Итоговые материалы загружены. Скачивание — после согласования и полной оплаты.":["Final materials uploaded. Download after approval and full payment.", "Materiały końcowe przesłane. Pobierz po akceptacji i pełnej płatności."],

'Языки':['Languages','Języki'],'Найти язык':['Find a language','Znajdź język'],'Закрыть':['Close','Zamknij'],'🌐 Auto — язык устройства':['🌐 Auto — device language','🌐 Auto — język urządzenia'],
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
'Загрузить файл':['Upload a file','Prześlij plik'], 'Общение — в чате':['Discuss everything in chat','Kontakt na czacie'], 'Оставить заявку':['Place order','Złóż zamówienie'], 'Войти и продолжить':['Sign in to continue','Zaloguj się i kontynuuj'],
'Закрыть анкету':['Close form','Zamknij formularz'], 'Заказ принят':['Order received','Zamówienie przyjęte'], 'Детали и переписка — в ваших заказах.':['Details and chat are in your orders.','Szczegóły i rozmowy znajdziesz w swoich zamówieniach.'],
'Открыть чат':['Open chat','Otwórz czat'], 'Чат заказа':['Order chat','Czat zamówienia'], 'Закрыть чат':['Close chat','Zamknij czat'], 'Переписка':['Conversation','Rozmowa'], 'Сообщение':['Message','Wiadomość'],
'Напишите сообщение…':['Write a message…','Napisz wiadomość…'], 'Отправить':['Send','Wyślij'], 'Только вы и исполнитель':['Just you and your specialist','Tylko Ty i wykonawca'],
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

const languageCodes='aa ab ae af ak am an ar as av ay az ba be bg bh bi bm bn bo br bs ca ce ch co cr cs cu cv cy da de dv dz ee el en eo es et eu fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi ho hr ht hu hy hz ia id ie ig ii ik io is it iu ja jv ka kg ki kj kk kl km kn ko kr ks ku kv kw ky la lb lg li ln lo lt lu lv mg mh mi mk ml mn mr ms mt my na nb nd ne ng nl nn no nr nv ny oc oj om or os pa pi pl ps pt qu rm rn ro ru rw sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt tw ty ug uk ur uz ve vi vo wa wo xh yi yo za zh zu'.split(' ');
const supported=['ru','en','pl'];
const flagCountries={ru:'RU',en:'GB',pl:'PL',be:'BY',uk:'UA',de:'DE',fr:'FR',es:'ES',it:'IT',pt:'PT',nl:'NL',cs:'CZ',sk:'SK',sl:'SI',hr:'HR',sr:'RS',bs:'BA',bg:'BG',ro:'RO',hu:'HU',el:'GR',tr:'TR',ar:'SA',he:'IL',fa:'IR',ur:'PK',hi:'IN',bn:'BD',zh:'CN',ja:'JP',ko:'KR',vi:'VN',th:'TH',id:'ID',ms:'MY',tl:'PH',ta:'IN',te:'IN',ml:'IN',kn:'IN',gu:'IN',mr:'IN',pa:'IN',ne:'NP',si:'LK',my:'MM',km:'KH',lo:'LA',mn:'MN',kk:'KZ',ky:'KG',uz:'UZ',tg:'TJ',tk:'TM',az:'AZ',hy:'AM',ka:'GE',et:'EE',lv:'LV',lt:'LT',fi:'FI',sv:'SE',da:'DK',no:'NO',nb:'NO',nn:'NO',is:'IS',ga:'IE',cy:'GB',gd:'GB',sq:'AL',mk:'MK',mt:'MT',lb:'LU',eu:'ES',ca:'ES',gl:'ES',af:'ZA',zu:'ZA',xh:'ZA',sw:'TZ',am:'ET',so:'SO',ha:'NG',yo:'NG',ig:'NG',rw:'RW',rn:'BI',mg:'MG',ny:'MW',sn:'ZW',st:'LS',tn:'BW',ss:'SZ',ti:'ER',wo:'SN',bm:'ML',ee:'GH',ak:'GH',ln:'CD',om:'ET',bo:'CN',dz:'BT',dv:'MV',ps:'AF',ku:'IQ',ug:'CN',mi:'NZ',sm:'WS',to:'TO',ty:'PF',fj:'FJ',bi:'VU',na:'NR',mh:'MH',ch:'GU',kl:'GL',fo:'FO',ht:'HT',qu:'PE',gn:'PY'};
function flag(code){const country=flagCountries[code];return country?String.fromCodePoint(...[...country].map(c=>127397+c.charCodeAt(0))):'🌐'}
function normalize(tag){const base=String(tag||'en').toLowerCase().split(/[-_]/)[0];return ({iw:'he',in:'id',ji:'yi',fil:'tl'}[base]||base)}
function deviceCode(){return normalize(navigator.languages?.[0]||navigator.language||'en')}
let mode='auto',requested=deviceCode(),language=supported.includes(requested)?requested:'en';
function displayName(code,locale=language){try{return new Intl.DisplayNames([locale],{type:'language'}).of(code)||code}catch{return code}}
function nativeName(code){return displayName(code,code)}
window.maNLocale=()=>({ru:'ru-RU',en:'en-GB',pl:'pl-PL'}[language]);
window.maNLanguage=()=>({mode,requested,translated:supported.includes(requested),languageCount:languageCodes.length});
function tr(text){if(language==='ru')return text;const index=language==='en'?0:1;const direct=translations[text];if(direct)return direct[index];
for(const [prefix,en,pl] of [['Первый платёж: ','First payment: ','Pierwsza płatność: '],['Второй платёж: ','Second payment: ','Druga płatność: '],['Оплачено: ','Paid: ','Opłacono: '],['Подтвердить получение: ','Confirm receipt: ','Potwierdź otrzymanie: ']])if(text.startsWith(prefix))return (index===0?en:pl)+text.slice(prefix.length);if(/^Оплата этапа [12] подтверждена оператором$/.test(text)){const n=text.match(/[12]/)[0];return index===0?'Stage '+n+' payment confirmed by operator':'Płatność etapu '+n+' potwierdzona przez operatora'}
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

window.maNTranslate=tr;
const sources=new WeakMap(),attributeSources=new WeakMap();let scheduled=false;
const observer=new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(()=>{scheduled=false;render()})}});
function render(){observer.disconnect();document.documentElement.lang=language;const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){const parent=node.parentElement;if(!parent||parent.closest('script,style,[translate="no"],textarea,input'))continue;const current=node.nodeValue,previous=sources.get(node);const original=previous&&current===previous.last?previous.source:current;const match=original.match(/^(\s*)([\s\S]*?)(\s*)$/);const next=match[1]+tr(match[2])+match[3];if(parent.tagName==='OPTION'&&!parent.hasAttribute('value'))parent.value=original;if(current!==next)node.nodeValue=next;sources.set(node,{source:original,last:next})}
for(const el of document.querySelectorAll('[placeholder],[aria-label],[title]')){if(el.closest('[translate="no"]'))continue;let record=attributeSources.get(el)||{};for(const key of ['placeholder','aria-label','title']){if(!el.hasAttribute(key))continue;const current=el.getAttribute(key),old=record[key];const source=old&&current===old.last?old.source:current;const next=tr(source);if(current!==next)el.setAttribute(key,next);record[key]={source,last:next}}attributeSources.set(el,record)}
const button=document.querySelector('#choose-language');if(button)button.textContent=(mode==='auto'?'Auto · ':'')+flag(requested)+' '+nativeName(requested);
const fallback=document.querySelector('#language-fallback');if(fallback){fallback.hidden=supported.includes(requested);fallback.textContent=language==='en'?'Interface: English. '+displayName(requested,'en')+' translation is not available yet.':''}
observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label','title']})}
function change(value){mode=value==='auto'||languageCodes.includes(value)?value:'auto';requested=mode==='auto'?deviceCode():mode;language=supported.includes(requested)?requested:'en';render();window.dispatchEvent(new CustomEvent('man-language-change',{detail:language}))}
function start(){render()}
window.addEventListener('languagechange',()=>{if(mode==='auto')change('auto')});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
