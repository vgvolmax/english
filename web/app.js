
(()=>{'use strict';const groups=['Действия','Движение','Мышление','Намерения','Общение','Восприятие','Процессы','Частицы','Логика','Степень','Грамматика'];const colors=['#8eb6f5','#7fd0bf','#bc9fe8','#e5b675','#88bcdc','#e4a0b8','#9abf91','#e5bd80','#9ba5ec','#c4a4cd','#a1b0c1'];
const raw=[`Be|Бытие — быть кем-то, каким-то или где-то|Be yourself.|Будь собой.
Have|Обладание — иметь объект, ресурс, отношение или опыт|I have time.|У меня есть время.
Do|Выполнять действие|Do your best.|Сделай всё, что можешь.
Make|Создание или причинение — вызывать результат или изменение состояния|Make it happen.|Сделай так, чтобы это произошло.
Get|Обретение — переход к новому HAVE или BE|Things get better.|Всё становится лучше.
Take|Брать, принимать или присваивать|Take a risk.|Пойди на риск.
Give|Передавать или предоставлять|Give me a chance.|Дай мне шанс.
Put|Помещать объект в положение или состояние|Put it aside.|Отложи это.
Keep|Сохранение — поддерживать HAVE, BE или продолжающийся процесс|Keep calm.|Сохраняй спокойствие.
Let|Допущение — позволять субъекту действовать или менять состояние|Let it go.|Отпусти это.
Set|Устанавливать положение, параметры или условия|Set a goal.|Поставь цель.
Hold|Удерживать объект или состояние|Hold my hand.|Держи меня за руку.`,`Go|Движение или развитие процесса|Go on.|Продолжай.
Come|Движение к точке отсчёта|Come closer.|Подойди ближе.
Move|Менять положение или продвигаться|Move on.|Двигайся дальше.
Bring|Перемещать что-либо к целевой точке|Bring it here.|Принеси это сюда.
Leave|Покидать место или оставлять объект|Leave it alone.|Оставь это в покое.
Stay|Пребывание — оставаться самому в прежнем месте или состоянии|Stay strong.|Оставайся сильным.
Reach|Достигать определённой точки|Reach your goal.|Достигни своей цели.
Turn|Менять направление или состояние|Turn it around.|Измени ход событий.
Pass|Проходить, передавать или преодолевать|Pass the test.|Сдать экзамен.
Follow|Двигаться вслед за ориентиром|Follow the rules.|Следуй правилам.
Carry|Нести что-либо или поддерживать процесс|Carry on.|Продолжай.
Run|Двигаться бегом или обеспечивать функционирование|Run a business.|Управлять бизнесом.`,`Know|Располагать знанием|I know the answer.|Я знаю ответ.
Think|Формировать мысли или мнения|Think about it.|Подумай об этом.
Understand|Улавливать смысл и связи|I understand you.|Я тебя понимаю.
Mean|Выражать смысл, значимость или намерение|I didn't mean to hurt you.|Я не намеревался причинять тебе боль.
Wonder|Испытывать внутренний вопрос относительно неизвестного|I wonder why.|Интересно, почему.
Believe|Принимать нечто за истинное или верить в него|Believe in yourself.|Верь в себя.
Doubt|Не иметь полной уверенности|I doubt it.|Я в этом сомневаюсь.
Expect|Предполагать определённое развитие событий|I expect a reply.|Я ожидаю ответа.
Realize|Приходить к осознанию|I realize my mistake.|Я осознаю свою ошибку.
Remember|Сохранять или восстанавливать информацию в памяти|Remember to call.|Не забудь позвонить.
Consider|Подвергать осмысленной оценке|Consider another option.|Рассмотри другой вариант.
Assume|Принимать нечто за исходное допущение|Let's assume it's true.|Допустим, это правда.`,`Want|Испытывать желание|I want to leave.|Я хочу уйти.
Need|Испытывать необходимость|I need more time.|Мне нужно больше времени.
Hope|Желать возможного, но неопределённого исхода|I hope it works.|Надеюсь, это сработает.
Wish|Выражать желание, пожелание или воображаемую альтернативу|I wish I knew.|Хотел бы я знать.
Try|Предпринимать попытку|Try again.|Попробуй снова.
Decide|Принимать решение|I decided to stay.|Я решил остаться.
Choose|Выбирать из альтернатив|Choose your own path.|Выбери свой путь.
Plan|Организовывать предполагаемые действия|Plan ahead.|Планируй заранее.
Can|Способность, возможность или разрешение|I can help.|Я могу помочь.
Must|Необходимость или сильный логический вывод|It must be true.|Должно быть, это правда.
Should|Рекомендация, ожидаемость или должное|You should rest.|Тебе следует отдохнуть.
Will|Будущее, готовность или намерение|I will help you.|Я тебе помогу.`,`Say|Выражать содержание словами|Say what you mean.|Говори то, что имеешь в виду.
Tell|Передавать информацию адресату|Tell me the truth.|Скажи мне правду.
Ask|Запрашивать информацию или действие|Ask for help.|Попроси помощи.
Talk|Участвовать в речевом взаимодействии|Let's talk about it.|Давай поговорим об этом.
Speak|Производить речь или выражать позицию|Speak up.|Выскажись.
Show|Делать что-либо доступным восприятию|Show me how.|Покажи мне как.
Hear|Воспринимать звук или получать сведения|I can hear you.|Я тебя слышу.
Listen|Направлять внимание на звук или речь|Listen to me.|Послушай меня.
Call|Обращаться, называть или связываться|Call me later.|Позвони мне позже.
Help|Способствовать достижению результата|Help me out.|Выручи меня.
Meet|Встречаться или достигать соответствия|Meet expectations.|Оправдывать ожидания.
Agree|Совпадать в позиции или принимать условия|I agree with you.|Я согласен с тобой.`,`Feel|Испытывать физическое или эмоциональное ощущение|I feel alive.|Я чувствую себя живым.
See|Воспринимать визуально или понимать|I see your point.|Я понимаю твою точку зрения.
Look|Направлять взгляд или создавать впечатление|You look tired.|Ты выглядишь уставшим.
Seem|Производить определённое впечатление|It seems right.|Это кажется правильным.
Find|Обнаруживать или приходить к оценке|Find a way.|Найди способ.
Notice|Выделять что-либо из поля внимания|I noticed a change.|Я заметил изменение.
Watch|Наблюдать за объектом или процессом|Watch what happens.|Смотри, что произойдёт.
Sense|Улавливать ощущение или признак|I sense a problem.|Я чувствую, что есть проблема.
Care|Придавать чему-либо личную значимость или заботиться|I care about you.|Ты мне небезразличен.
Like|Испытывать положительное отношение; также обозначать подобие|I like it.|Мне это нравится.
Love|Испытывать сильную привязанность или удовольствие|I love my life.|Я люблю свою жизнь.
Matter|Иметь значение|It matters to me.|Это имеет для меня значение.`,`Start|Инициировать процесс|Start over.|Начни заново.
Stop|Прекращать или прерывать процесс|Stop worrying.|Перестань тревожиться.
Finish|Доводить процесс до завершения|Finish the work.|Закончи работу.
Continue|Поддерживать развитие процесса|Continue working.|Продолжай работать.
Happen|Происходить как событие|What happened?|Что произошло?
Change|Переходить к другому состоянию или изменять его|Change your mind.|Передумать.
Grow|Увеличиваться или постепенно развиваться|Grow stronger.|Становиться сильнее.
Become|Становление — переход к новому BE: каким или кем стал субъект|Become independent.|Стать самостоятельным.
Work|Функционировать или прикладывать усилия|It works.|Это работает.
Use|Применять ресурс для цели|Use your time wisely.|Используй время разумно.
Lose|Утрата — перестать обладать объектом, качеством или преимуществом|Lose control.|Потерять контроль.
Break|Нарушать целостность, непрерывность или правило|Break a promise.|Нарушить обещание.`,`Up|Вверх, увеличение, иногда завершённость|Speed up.|Ускорься.
Down|Вниз, уменьшение или ослабление|Calm down.|Успокойся.
In|Внутри границ области или движение внутрь|Let me in.|Впусти меня.
Out|Вне границ некоторой области или движение за её пределы|Stay out.|Оставайся снаружи.
On|Контакт, активность или продолжение|Go on.|Продолжай.
Off|Отделение, прекращение контакта или отключение|Turn it off.|Выключи это.
Over|Поверх, через границу или повторно|Start over.|Начать заново.
Through|Прохождение сквозь пространство или процесс|Go through it.|Пройти через это.
Back|Возвращение к исходной точке|Come back.|Вернись.
Away|Удаление от исходной точки|Fade away.|Постепенно угаснуть.
Around|Вокруг или в разных направлениях|Look around.|Оглянись.
Across|Пересечение пространства или передача через него|Get the idea across.|Донести мысль.`,`If|Условие или косвенный вопрос о возможности|I wonder if it's true.|Интересно, правда ли это.
Because|Причинная связь|I left because I was tired.|Я ушёл, потому что устал.
So|Следствие или степень выраженности|So let's go.|Так что пойдём.
But|Контраст или ограничение предыдущей мысли|It's hard, but possible.|Это трудно, но возможно.
Although|Признание обстоятельства, не отменяющего основной факт|Although it's hard, I'll try.|Хотя это трудно, я попробую.
Even|Выделение неожиданного или крайнего случая|Even you know that.|Даже ты это знаешь.
Still|Сохранение состояния к рассматриваемому моменту|I still care.|Мне всё ещё не всё равно.
Yet|Пока не достигнутый результат или контраст|Not yet.|Пока нет.
While|Одновременность или сопоставление|Live while you're alive.|Живи, пока жив.
As|Соответствие, роль, способ, причина или одновременность|Do as you please.|Поступай как хочешь.
Than|Введение объекта сравнения|Better than before.|Лучше, чем раньше.
Whether|Неопределённость между альтернативами|I don't know whether to go.|Я не знаю, стоит ли идти.`,`Just|Ограничение, точность или непосредственная близость|I just want to help.|Я просто хочу помочь.
Only|Исключение остальных альтернатив|Only you know.|Только ты знаешь.
Enough|Достижение необходимого порога|Good enough.|Достаточно хорошо.
Too|Превышение подходящего порога; также добавление|Too late.|Слишком поздно.
Rather|Предпочтение, корректировка или степень|I'd rather stay.|Я предпочёл бы остаться.
Quite|Определённая или полная степень|Quite different.|Довольно сильно отличается.
Almost|Приближение к границе без её достижения|Almost done.|Почти готово.
Hardly|Приближение к отсутствию действия или способности|I can hardly stand.|Я едва стою на ногах.
Already|Достижение состояния к данному моменту|I already know.|Я уже знаю.
Really|Подчёркивание действительности или усиление|I really mean it.|Я действительно говорю серьёзно.
Actually|Уточнение реальности, часто вопреки ожиданиям|Actually, I agree.|На самом деле я согласен.
Much|Значительная величина или степень|Much better.|Гораздо лучше.`,`To|Направление к цели или адресату; маркер инфинитива|Talk to me.|Поговори со мной.
From|Исходная точка или источник|Where are you from?|Откуда ты?
For|Назначение, получатель, причина или длительность|This is for you.|Это для тебя.
With|Совместность, инструмент или обстоятельство|Come with me.|Пойдём со мной.
Without|Отсутствие сопровождающего элемента|Without a doubt.|Без сомнения.
Of|Отношение между сущностями|A piece of advice.|Один совет.
By|Способ, исполнитель, близость или предельный срок|By tomorrow.|К завтрашнему дню.
At|Точка пространства, времени или внимания|Look at me.|Посмотри на меня.
About|Тема или приблизительность|Think about it.|Подумай об этом.
Between|Отношение между различимыми элементами|Between us.|Между нами.
Under|Нижнее положение или подчинённость условиям|Under pressure.|Под давлением.
Within|Внутри заданных границ|Within reason.|В разумных пределах.
Would|Гипотетичность, вежливость или будущее из прошлого|I would help.|Я бы помог.
Could|Возможность, потенциальная или прошлая способность|It could work.|Это могло бы сработать.
May|Возможность или разрешение|It may happen.|Это может произойти.
Might|Предполагаемая возможность|I might be wrong.|Возможно, я ошибаюсь.`];
const words=raw.flatMap((s,g)=>s.split('\n').map(l=>{const [w,core,ex,ru]=l.split('|');return {w,core,ex,ru,g}}));
`Belong|Иметь своё место или быть частью системы|I belong here.|Здесь моё место.|5
Save|Спасать, сохранять или предотвращать нежелательную потерю|Save time.|Сэкономить время.|6
Own|Принадлежность себе; владение или принятие ответственности|On my own.|Самостоятельно.|5
Reason|Основание, причина или способность рационально мыслить|Listen to reason.|Прислушайся к разуму.|2
Please|Доставлять удовольствие или удовлетворять желание|Do as you please.|Поступай как хочешь.|3
Face|Лицо, передняя сторона или встреча с чем-либо лицом к лицу|Face the truth.|Посмотри правде в глаза.|5
Faith|Вера или доверие, не обязательно основанные на полной доказанности|Have faith in yourself.|Верь в себя.|2
Rest|Отдых, покой или оставшаяся часть — разные значения|Get some rest.|Отдохни.|6`.split('\n').forEach(l=>{let [w,core,ex,ru,g]=l.split('|');words.push({w,core,ex,ru,g:+g})});
const lookup=Object.fromEntries(words.map(w=>[w.w.toLowerCase(),w]));const contrasts={get:'Get — обрести или достичь; have — уже обладать; take — взять; become — приобрести новое состояние.',make:'Make — создать результат; do — выполнять деятельность. Make a decision, но do your homework.',do:'Do — выполнение действия; make — акцент на создании результата. Устойчивые сочетания нужно проверять отдельно.',keep:'Keep — поддерживать или сохранять; hold — удерживать; stay — оставаться самому. Keep the door open / stay calm.',wonder:'Интеллектуальный зуд. Не требует обязательного ответа. I was wondering if… может быть вежливой просьбой.',mean:'Mean to — иметь интент. Mean something — обозначать смысл. You mean a lot to me — иметь значимость.',care:'Care — личная значимость или забота. Know — знание; matter — объективная или субъективная значимость.',hope:'Hope — желание возможного исхода; expect — ожидание; wish — пожелание или воображаемая альтернатива.',wish:'Wish не всегда обозначает невозможное: I wish you luck — обычное пожелание.',expect:'Expect не подразумевает, что исход желателен. I expect bad news — я ожидаю плохих новостей.',think:'Think — мысль или мнение; know — знание; believe — убеждение; wonder — открытый внутренний вопрос.',assume:'Assume that — принять допущение. Assume responsibility — взять на себя ответственность: отдельное употребление.',want:'Want — желание; need — необходимость; mean to — интент; try — попытка.',need:'Need обозначает необходимость, а не просто интенсивное желание.',say:'Say — содержание речи; tell — обычно передача адресату. Say something to me / tell me something.',tell:'Tell me the truth, но say hello to me. Tell также может означать распознавать: I can tell.',see:'See — воспринять; look — направить взгляд; watch — наблюдать во времени.',hear:'Hear — звук достиг восприятия; listen — направить на него внимание.',seem:'Seem — впечатление, не утверждение факта. I can’t seem to… — никак не получается.',go:'Go — движение или ход процесса; come — движение к точке отсчёта.',come:'Come — приближение к точке отсчёта; go — движение в другом направлении или общий процесс.',stay:'Stay — сохранять собственное положение или состояние; keep — сохранять себя, объект или процесс.',grow:'Grow confident — постепенно становиться уверенным; get angry — перейти в состояние; become independent — обрести качество.',still:'Still — состояние продолжается; yet — событие ещё не произошло или ожидается; already — уже произошло.',yet:'Not yet — пока нет; and yet — и всё же.',hardly:'Hardly — почти не. I work hard — я усердно работаю; I hardly work — я почти не работаю.',too:'Too tired — чрезмерно устал; me too — я тоже.',almost:'Almost — близко к порогу, но не достиг. Almost finished — почти закончил. Hardly started — едва начал.',enough:'Enough — порог достаточности. Good enough, enough time.',just:'Just может ограничивать (just a minute), уточнять (just right) или обозначать недавность (just arrived).',would:'Would не всегда означает «бы»: I knew he would come — я знал, что он придёт.',out:'Образ выхода помогает с let out, take out. Но find out и work out — устойчивые значения.',up:'Up может обозначать рост, завершение или другое идиоматическое значение: speed up, use up, give up.',belong:'Belong to — принадлежность; belong in — подходящее место; belong here — быть на своём месте.'};
const ontology=globalThis.SemanticOntology;
const foundation=ontology.bubbles;
const visual=globalThis.SemanticVisual;
let sceneIds=Object.create(null),visualPhase=1,compareWord='get',visualQuizIndex=0,visualAnswer=null,visualScore=0,visualMode='compare',showRussian=true;
for(const w of words){const b=foundation[w.w.toLowerCase()];if(b)w.core=b.label+' — '+b.core;}
const models=Object.fromEntries(Object.values(foundation).map(b=>[b.id,[b.label,b.model,b.metaphor,b.examples.map(x=>[x.en,x.mechanism,x.ru]),b.limits,ontology.neighbors(b.id).map(e=>lookup[e.to]?.w).filter(Boolean).filter((x,i,a)=>a.indexOf(x)===i)]]));

const comboRaw=`be out|Быть снаружи|BE фиксирует положение OUT, не движение.|She is out of the office.
be in|Быть внутри|BE фиксирует положение IN.|Is he in?
stay out|Оставаться снаружи; не вмешиваться|STAY сохраняет собственное положение OUT.|Stay out of my business.
stay in|Оставаться внутри|STAY сохраняет собственное положение IN.|Let’s stay in tonight.
get up|Встать|Достичь вертикального положения.|I get up at seven.
get down|Спуститься; пригнуться; впасть в уныние|GET обозначает переход к DOWN: физическое или в подходящем контексте эмоциональное снижение.|Get down from there. / I sometimes get down.
get in|Войти, попасть внутрь|Достичь внутренней области.|How did you get in?
get out|Выйти, выбраться|Оказаться за пределами области.|We need to get out.
get on|Сесть в транспорт; ладить (with)|Попасть на борт; второй смысл устойчивый.|Get on the bus.
get off|Сойти с транспорта|Покинуть транспорт.|Get off at the next stop.
get back|Вернуться|Снова достичь исходной точки.|When will you get back?
get away|Уйти, сбежать|Достичь удаления или освобождения.|I need to get away.
get over|Пережить, преодолеть|Пройти за пределы препятствия; часто эмоционального.|I'm trying to get over it.
get through|Справиться, пройти через|Достичь конца трудного процесса.|We'll get through this.
get across|Донести мысль|Передать смысл через коммуникативный барьер.|Get your point across.
get around|Передвигаться; обходить ограничение|Движение по области или обход препятствия.|We found a way to get around the problem.
take up|Начать заниматься; занимать место|Принять новую деятельность или занять ресурс.|She took up painting.
take down|Снять, демонтировать|Удалить с занимаемого положения.|Take down the old sign.
take in|Занести внутрь; усвоить, воспринять|Переместить объект внутрь; в переносном смысле — воспринять информацию.|Take the chairs in. / It was a lot to take in.
take out|Вынести, извлечь|Переместить объект наружу.|Take out the trash.
take on|Взять на себя|Принять задачу, роль или ответственность.|Take on more work.
take off|Снять; взлететь|Отделить или отделиться от поверхности.|Take off your coat.
take back|Вернуть; взять слова обратно|Вернуть объект или отозвать сказанное.|I take back what I said.
take away|Забрать, отнять|Удалить объект из распоряжения.|Don't take away my freedom.
take over|Перенять управление|Получить контроль, ранее принадлежавший другому.|She took over the company.
give up|Сдаться, отказаться|Устойчивое значение: прекратить попытки или отказаться.|Don't give up.
give in|Уступить|Устойчивое значение: перестать сопротивляться давлению.|He finally gave in.
give out|Раздавать; иссякнуть|Два разных значения устойчивой комбинации.|Give out the tickets.
give off|Выделять|Испускать свет, тепло или запах.|The lamp gives off heat.
give back|Вернуть|Передать обратно полученное.|Give it back.
give away|Отдать бесплатно; выдать секрет|Передать объект или раскрыть информацию.|Don't give away the answer.
keep up|Поддерживать темп|Сохранять соответствующий уровень.|Keep up the good work.
keep down|Сдерживать|Не позволять уровню увеличиваться.|Keep costs down.
keep in|Удерживать внутри|Не позволять покинуть некоторую область.|Keep the cat in.
keep out|Не входить; не впускать|KEEP сохраняет состояние OUT: без объекта оставайся за пределами области; с объектом удерживай его снаружи.|Keep out! / Keep strangers out.
keep on|Продолжать|Поддерживать течение действия.|Keep on trying.
keep off|Не вступать в контакт|Держаться подальше от поверхности или объекта.|Keep off the grass.
keep back|Удерживать, не раскрывать|Не позволять чему-либо продвинуться или стать доступным.|He kept back some details.
keep away|Держаться подальше|Сохранять дистанцию.|Keep away from the fire.
put up|Установить, разместить|Поместить объект в нужное положение.|Put up a sign.
put down|Положить, опустить; унижать|Первый смысл пространственный; второй идиоматический.|Put down your phone.
put in|Вставить, вложить|Поместить внутрь или вложить ресурс.|Put in more effort.
put out|Поместить наружу; потушить|Первое значение — PUT + OUT. Второе — устойчивое значение, не выводится напрямую из пространственной модели.|Put the bins out. / Put out the fire.
put on|Надеть|Поместить предмет одежды на себя.|Put on your coat.
put off|Отложить|Устойчивое значение: перенести действие на потом.|Don't put it off.
put back|Положить обратно|Вернуть объект в прежнее положение.|Put the book back.
put away|Убрать на место|Поместить объект в место хранения.|Put away your things.
go up|Подниматься, расти|Движение к более высокому уровню.|Prices go up.
go down|Снижаться|Движение к более низкому уровню.|Sales went down.
go in|Войти|Переместиться внутрь.|Let's go in.
go out|Выйти; погаснуть|Покинуть область; также прекратить гореть.|Let's go out tonight.
go on|Продолжать|Продвигаться дальше в процессе.|Please go on.
go off|Сработать; испортиться|Устойчивые значения; зависят от субъекта.|The alarm went off.
go back|Вернуться|Двигаться к исходной точке.|Let's go back.
go away|Уйти|Удалиться от исходной точки.|The pain will go away.
go through|Пройти через, пережить|Пройти сквозь пространство или процесс.|She's going through a hard time.
go over|Просмотреть, повторить|Пройтись по материалу или плану.|Let's go over the details.
go around|Обойти; циркулировать|Двигаться вокруг или распространяться.|There's a rumor going around.
come in|Войти|Приблизиться к внутренней области.|Come in, please.
come out|Выйти; стать известным|Появиться за пределами области.|The truth came out.
come back|Вернуться|Вернуться к точке отсчёта.|Come back soon.
come across|Случайно встретить, наткнуться|Устойчивое значение случайной встречи.|I came across an old photo.
come through|Справиться; выполнить обещанное|Успешно пройти через трудность.|You really came through for us.
come up|Возникнуть; приблизиться|Появиться в поле событий или внимания.|Something came up.
turn up|Появиться; увеличить уровень|Приход или повышение интенсивности.|He turned up late.
turn down|Отказать; уменьшить уровень|Снизить интенсивность или отклонить предложение.|She turned down the offer.
turn on|Включить|Привести устройство в активное состояние.|Turn on the light.
turn off|Выключить|Прекратить активность устройства.|Turn off the light.
turn around|Развернуться; изменить ход событий|Изменить направление движения или развития.|We turned the business around.
move on|Двигаться дальше|Перейти к следующему этапу.|It's time to move on.
carry on|Продолжать|Сохранять действие, несмотря на обстоятельства.|Carry on working.
carry out|Выполнить|Реализовать запланированное действие.|Carry out the plan.
find out|Выяснить|Устойчивое значение: получить ранее неизвестную информацию.|Let's find out why.
work out|Разобраться; получиться; тренироваться|Несколько устойчивых значений, не универсальная формула.|We'll work it out.
break down|Сломаться; разложить на части|Нарушение функционирования или разделение на компоненты.|The car broke down.
break up|Расстаться; распасться|Разделение ранее единого целого.|They broke up last year.
break through|Прорваться|Преодолеть барьер.|They broke through the barrier.
back down|Отступить от позиции|Отказаться от требования под давлением.|I won't back down.
back off|Отойти, ослабить давление|Прекратить приближение или давление.|Back off!
let in|Впустить|Позволить перемещение внутрь.|Let me in.
let out|Выпустить|Позволить выйти наружу.|Let the dog out.
let down|Подвести|Устойчивое значение: не оправдать ожидания.|I won't let you down.
hold on|Подождать; удерживаться|Сохранить контакт или положение.|Hold on a minute.
hold back|Сдерживать|Не позволять чему-либо продвинуться.|Don't hold back your feelings.
look up|Посмотреть вверх; найти информацию|Два разных употребления.|Look up the word.
look out|Берегись|Устойчивое предупреждение об опасности.|Look out!
look around|Оглядеться|Направить взгляд в разные стороны.|Look around the room.
speak up|Говорить громче; высказаться|Усилить голос или заявить позицию.|Don't be afraid to speak up.
show up|Появиться|Устойчивое значение: прийти, прибыть.|He didn't show up.
set up|Организовать, установить|Привести систему в готовое состояние.|Set up a meeting.
run out|Иссякнуть; выбежать|Для ресурса — исчерпаться. Run out of — остаться без.|We're running out of time.
stay up|Не ложиться спать|Сохранять состояние бодрствования.|I stayed up late.
start over|Начать заново|Повторно начать процесс.|Let's start over.
pass out|Потерять сознание; раздавать|Два идиоматических значения.|He passed out.
reach out|Связаться; протянуть руку|Направить действие вовне к другому человеку.|Reach out if you need help.`;
const idiomRaw=`make no mistake|Не сомневайся, не заблуждайся|Категорически подчёркиваю серьёзность утверждения.|Make no mistake: this will be difficult.
saving grace|То, что спасает общую картину|Положительный фактор компенсирует недостатки ситуации.|The view was its only saving grace.
stand your ground|Стоять на своём|Удерживать позицию вопреки давлению.|She stood her ground.
on your own|Самостоятельно, сам по себе|Действовать без чужой поддержки.|I did it on my own.
go astray|Сбиться с пути|Отклониться от ожидаемого направления.|Our plans went astray.
let go|Отпустить|Перестать удерживать объект, чувство или человека.|It's time to let go.
belong here|Здесь моё место|Быть органичной частью среды.|I feel like I belong here.
take a risk|Пойти на риск|Принять возможность нежелательных последствий.|We have to take a risk.
can't seem to|Никак не получается|Субъективное ощущение невозможности выполнить действие.|I can't seem to sleep.
put up a fight|Оказать сопротивление|Не сдаваться без борьбы.|They put up a fight.
fade away|Постепенно угаснуть|Постепенная потеря интенсивности.|The sound faded away.
after all is said and done|В конечном счёте|Рассмотреть итог после завершения обсуждений и действий.|After all is said and done, we made progress.
make your own breaks|Самостоятельно создавать возможности|Действиями повышать вероятность благоприятного шанса.|You have to make your own breaks.
be true to yourself|Быть верным себе|Действовать в соответствии со своими ценностями.|Stay true to yourself.
it's anybody's guess|Можно только гадать|Никто не располагает определённым ответом.|What happens next is anybody's guess.
do as you please|Поступай как хочешь|Собственное желание определяет выбор действия.|You're free to do as you please.`;
const parse=s=>Object.fromEntries(s.split('\n').map(l=>{let [k,t,m,e]=l.split('|');return [k,{t,m,e}]}));const combos=parse(comboRaw),idioms=parse(idiomRaw),all={...combos,...idioms};
const semanticQuestions=[
['Какое отношение возникает в Get a car?','Выбери итоговое состояние, а не перевод.','HAVE','BE a car','KEEP','LOSE','Get a car → have a car. Получение машины не означает превращение в неё.'],
['Какое отношение возникает в Become a doctor?','Что стало верно о самом субъекте?','BE a doctor','HAVE a doctor','GET a doctor','KEEP a doctor','Become → BE: субъект приобретает роль.'],
['Get angry и Become angry — в чём обязательная разница?','Проверь границы модели.','Обязательной разницы в длительности нет','Get — только внешнее','Become — всегда навсегда','Get — только временное','Оба могут описывать одно краткое или длительное изменение; get обычно разговорнее.'],
['KEEP OUT — какая операция?','Собери смысл из двух ядер.','Сохранить положение вне границ','Перейти внутрь','Создать границу','Достичь положения снаружи','KEEP сохраняет состояние, OUT задаёт внешнее положение.'],
['Get out — какая операция?','Отличи переход от сохранения.','Достичь положения OUT','Сохранить положение OUT','Находиться внутри','Разрешить выход другому','GET → BE OUT, в отличие от STAY OUT.'],
['Keep him out — кто остаётся снаружи?','Найди объект операции KEEP.','Он','Говорящий','Оба обязательно','Никто','Him — объект, положение которого удерживают за пределами области.'],
['Let him out — какой оператор?','Что делает субъект?','Позволяет ему выйти','Удерживает его снаружи','Сам выходит','Не впускает его','LET допускает действие другого субъекта.'],
['Keep the money — какая связь сохраняется?','Определи фундаментальную операцию.','HAVE','BE rich','BECOME','LOSE','KEEP поддерживает имеющееся обладание.'],
['Stay calm и Keep him calm: в чём различие?','Выбери корректную модель.','STAY — своё состояние; KEEP — поддержание его состояния','STAY — приобретение; KEEP — потеря','Оба всегда про другого','Оба всегда означают переход','Stay относится к субъекту, keep him calm — к объекту.'],
['I became rich. Означает ли это обязательно, что я лишь почувствовал себя богатым?','Отдели BE от FEEL.','Нет','Да','Только если богатство внешнее','Только если это временно','Become rich обычно означает стать богатым. Feel rich — ощущать себя богатым.'],
['Find out — можно ли точно вывести значение только из OUT?','Проверь границы композиционности.','Нет, нужно знать устойчивое значение','Да, любое OUT означает выяснить','Да, все фразовые глаголы буквальны','Нет, выражение неверно','Find out — выяснить; это закреплённое значение сочетания.'],
['MAKE him happy — какая модель?','Отличи причинение от допущения.','CAUSE → BE happy','HAVE happy','LET him leave','STAY happy','MAKE вызывает состояние другого объекта.']
];
const questions=[
['I ___ why he left so early.','Внутренний вопрос, не обязательно требующий ответа.','wonder','expect','know','assume','Wonder озвучивает неизвестное, вызвавшее интерес.'],
["I didn't ___ to hurt you.",'Результат есть, но такого интента не было.','mean','hope','need','seem','Mean to обозначает намерение, а не фактический результат.'],
['I ___ the project will succeed.','Желаемый, но не гарантированный исход.','hope','know','expect','realize','Hope объединяет желание и неопределённость.'],
['I ___ sales to fall next month.','Прогноз, даже если исход нежелателен.','expect','hope','wish','wonder','Expect не требует, чтобы результат был желательным.'],
['___ the door open, please.','Поддерживать уже существующее состояние двери.','keep','get','be','take','Keep + объект + прилагательное: сохранять объект в данном состоянии.'],
['I can ___ hear you.','Звук почти не достигает восприятия.','hardly','really','already','enough','Hardly — едва, почти не.'],
['This file ___ in this folder.','Это подходящее место для файла.','belongs','remains','expects','means','Belong in — находиться в предназначенном или подходящем месте.'],
['I ___ about you.','Ты имеешь для меня личную эмоциональную значимость.','care','assume','notice','belong','Care about — быть небезразличным.'],
['If you refuse, we will leave. ___!','Категорически подчёркиваю, что это не блеф.','make no mistake',"don't worry",'take care','never mind','Make no mistake исключает недооценку серьёзности утверждения.'],
['The film was awful, but its music was its only ___.','Единственное достоинство, спасающее общую картину.','saving grace','master plan','lucky break','sense of belonging','Saving grace — компенсирующее положительное качество.'],
['I need to ___ after the breakup.','Перейти к следующему этапу жизни, оставив прошлое.','move on','go back','keep out','take over','Move on обозначает переход дальше, а не простое продолжение.'],
["They won't persuade me. I won't ___.,".replace('.,','.'),'Не откажусь от позиции под давлением.','back down','give away','come across','put on','Back down — уступить, отступить от позиции.'],
['We are running ___ of time.','Ресурс подходит к исчерпанию.','out','up','over','back','Run out of — остаться без ресурса.'],
['Please ___ the lights off.','Привести устройство в неактивное состояние.','turn','get','give','come','Turn off — выключить.'],
['I ___ love you.','Чувство сохраняется, несмотря на время.','still','yet','almost','hardly','Still указывает, что состояние продолжается.'],
["I haven't finished ___.,".replace('.,','.'),'Ожидаемое завершение пока не произошло.','yet','still','even','already','Yet в отрицательной конструкции — пока ещё нет.'],
['It was ___ expensive to buy.','Цена превышала допустимый порог.','too','enough','only','already','Too + adjective + to: степень препятствует действию.'],
['We need to ___ a decision.','Создать результат процесса выбора.','make','do','go','keep','Make a decision — устойчивое сочетание.'],
['I ___ my homework every evening.','Выполнять деятельность, а не создавать объект.','do','make','take','get','Do homework — устойчивое сочетание.'],
['___ me the truth.','Передать информацию конкретному адресату.','tell','say','talk','speak','Tell somebody something; say something to somebody.'],
['I can ___ you, but I am not paying attention.','Звук достигает восприятия без осознанного внимания.','hear','listen','watch','notice','Hear — воспринимать звук; listen — направлять внимание.'],
['She turned ___ the job offer.','Отклонить предложение.','down','on','in','over','Turn down an offer — отказаться от предложения.'],
["I can't ___ to find my keys.",'У меня почему-то никак не получается.','seem','mean','want','know','Can’t seem to — никак не получается.'],
['I ___ to stay home rather than go out.','Принять решение из нескольких альтернатив.','decided','happened','wondered','noticed','Decide to — принять решение совершить действие.']];
const root=document.querySelector('#app');let tab='library',group=-2,search='',selected='Get',learned=new Set(),base='get',part='away',typed='',checked=null,qmode='context',networkId='get',edgeFilter='all',qi=0,score=0,choice=null,quiz=[],completed=false;
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);const norm=s=>s.toLowerCase().trim().replace(/[’‘]/g,"'").replace(/[.!?]+$/,'').replace(/\s+/g,' ');const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function startQuiz(){qi=0;score=0;choice=null;completed=false;quiz=qmode==='foundation'?shuffle(ontology.questions()).map(q=>({...q,options:shuffle([...new Set(q.options)])})):qmode!=='core'?shuffle(qmode==='semantic'?semanticQuestions:questions).map(q=>({question:q[0],hint:q[1],correct:q[2],options:shuffle(q.slice(2,6)),explain:q[6]})):shuffle(words).slice(0,24).map(w=>({question:w.core,hint:'Какой смысловой пузырь описывает эту концепцию?',correct:w.w,options:shuffle([w.w,...shuffle(words.filter(x=>x.g===w.g&&x.w!==w.w)).slice(0,3).map(x=>x.w)]),explain:w.ex+' — '+w.ru}));}
function render(){root.innerHTML=`<div class="top"><div><div class="eyebrow">ENGLISH · SEMANTIC SYSTEM</div><h1>Semantic Bubble Lab <small class="muted">v2.1α</small></h1><p class="muted">Собирай смыслы, а не переводы.</p></div><div class="counts"><div class="count"><b>${words.length}</b><span class="muted">пузырей</span></div><div class="count"><b>${Object.keys(foundation).length}</b><span class="muted">паспортов</span></div><div class="count"><b>${Object.keys(all).length}</b><span class="muted">сочетаний v1.1</span></div><div class="count"><b>${learned.size}</b><span class="muted">изучено</span></div></div></div><div class="tabs">${[['library','◉ Библиотека'],['builder','⊕ Конструктор'],['simulator','◈ Симулятор'],['network','◎ Связи'],['quiz','✓ Проверка']].map(([k,t])=>`<button data-tab="${k}" class="${tab===k?'active':''}">${t}</button>`).join('')}</div><div id="content"></div><footer>Автономная учебная модель · прогресс текущей сессии · значения не исчерпывающие.</footer>`;if(tab==='library')renderLibrary();if(tab==='builder')renderBuilder();if(tab==='quiz')renderQuiz();if(tab==='network')renderNetwork();if(tab==='simulator')renderSimulator();}

function scenePanel(word,id,phase=visualPhase){
const scene=visual.sceneFor(word,id)||visual.sceneFor(word);
if(!scene)return '';
const options=visual.scenes[word];
return `<div class="visual-card" data-visual-word="${esc(word)}"><div class="visual-toolbar"><span class="tag">Посмотри, как это работает</span><button data-russian="1" class="subtle">${showRussian?'RU · скрыть':'RU · показать'}</button></div>
${options.length>1?`<div class="visual-options">${options.map(x=>`<button data-scene="${esc(x.id)}" data-visual-id="${esc(word)}" class="${scene.id===x.id?'primary':''}">${esc(x.en)}</button>`).join('')}</div>`:''}
<div class="visual-stage" data-stage>${visual.draw(scene,phase)}</div>
<div class="visual-time"><button data-phase="0">Before</button><input data-slider type="range" min="0" max="100" step="1" value="${phase*100}" aria-label="Before to after"><button data-phase="1">After</button></div>
<div class="visual-state" data-state>${esc(phase===0?scene.beforeLabel:phase===1?scene.afterLabel:scene.beforeLabel+' → '+scene.afterLabel)}</div>
<div class="visual-example"><strong>${esc(scene.en)}</strong>${showRussian?`<p>${esc(scene.ru)}</p><p class="muted">${esc(scene.meaning)}</p>`:''}</div></div>`;
}
function refreshScene(el,phase){
 if(!el)return;const word=el.dataset.visualWord,s=visual.sceneFor(word,sceneIds[word])||visual.sceneFor(word);if(!s)return;
 visualPhase=Math.max(0,Math.min(1,phase));const stage=el.querySelector('[data-stage]'),state=el.querySelector('[data-state]'),slider=el.querySelector('[data-slider]');if(stage)stage.innerHTML=visual.draw(s,visualPhase);if(state)state.textContent=visualPhase===0?s.beforeLabel:visualPhase===1?s.afterLabel:s.beforeLabel+' → '+s.afterLabel;if(slider)slider.value=String(visualPhase*100);
}
function renderSimulator(){
 const container=document.querySelector('#content');
 if(visualMode==='compare'){
 const scene=visual.sceneFor(compareWord,'car');
 container.innerHTML=`<section class="panel visual-simulator"><div class="eyebrow">SIMULATOR · CONCEPTS IN ACTION</div><h3>Одна реальность — разные операции</h3><p class="muted">Сравни, что происходит с одной машиной. Перемещай ползунок, чтобы увидеть исходное и конечное положение. Это не симуляция скорости события.</p><div class="row"><button class="primary" data-vmode="compare">Compare</button><button data-vmode="quiz">Scene → word</button></div><div class="visual-options">${visual.compare.map(x=>`<button data-compare="${x.word}" class="${compareWord===x.word?'primary':''}">${x.word.toUpperCase()}</button>`).join('')}</div>${scenePanel(compareWord,scene.id)}<button class="full" data-word="${lookup[compareWord].w}">Открыть паспорт ${compareWord.toUpperCase()}</button><details class="practice-answer"><summary>Условные обозначения</summary><p>Круг — участник, прямоугольник — объект, связь — обладание/доступ, пунктирный контур — область, стрелка — направление, кольцо — сохранение. Конкретное значение зависит от ситуации.</p></details></section>`;
 }else{
 const q=visual.quiz[visualQuizIndex];if(!q){container.innerHTML=`<section class="panel"><h3>Result: ${visualScore} / ${visual.quiz.length}</h3><p>Повтори визуальное распознавание или вернись к сравнению.</p><button data-vreset="1">Try again</button> <button data-vmode="compare">Compare</button></section>`;return;}
 const s=visual.sceneFor(q.word,q.scene);
 container.innerHTML=`<section class="panel visual-simulator"><div class="eyebrow">SCENE → WORD · ${visualQuizIndex+1} / ${visual.quiz.length}</div><h3>Which concept fits?</h3><div class="row"><button data-vmode="compare">Compare</button><button class="primary" data-vmode="quiz">Scene → word</button></div><div class="visual-frames"><div><small>Before</small>${visual.draw(s,0,{conceal:true})}</div><div><small>After</small>${visual.draw(s,1,{conceal:true})}</div></div><div class="answers">${q.options.map(x=>`<button data-vanswer="${x}" ${visualAnswer!==null?'disabled':''} class="${visualAnswer!==null?(x===q.word?'correct':x===visualAnswer?'incorrect':''):''}">${x.toUpperCase()}</button>`).join('')}</div>${visualAnswer!==null?`<div class="feedback ${visualAnswer===q.word?'good':'bad'}"><b>${esc(s.en)}</b><p>${esc(s.meaning)}</p><button class="full primary" data-vnext="1">Next →</button></div>`:''}</section>`;
 }
}
function passport(w){
const b=foundation[w.w.toLowerCase()];if(!b)return '<div class="feedback muted">Базовый словарный пузырь v1.1. Расширенный паспорт пока не разработан.</div>';
const heading=(n,t)=>'<h4 class="passport-heading">'+n+'. '+t+'</h4>';
return `<div class="model foundation-passport"><div class="tag">${esc(b.family)} · ${esc(b.type)}</div><p class="status-chip">${b.status==='dialogue-reviewed'?'Проработано в диалоге':'Рабочая модель · требует языковой проверки'}</p>
${heading('01','Концепт и ядро')}<h3>${esc(b.label)}</h3><p>${esc(b.core)}</p><p class="muted">${esc(b.metaphor)}</p>
${heading('02','Посмотри, как это работает')}${scenePanel(b.id,sceneIds[b.id])}<details class="practice-answer research-details"><summary>Исследовательский слой · формальная модель</summary><div class="formula">${esc(b.model)}</div></details>
${heading('03','С чем сочетается')}<details class="practice-answer research-details"><summary>Грамматические шаблоны</summary><div class="related">${[...new Set(b.examples.map(x=>x.pattern))].map(x=>'<span class="pattern-chip">'+esc(x)+'</span>').join('')}</div></details>
${heading('04','Смысловые отношения')}<div class="edge-list">${b.edges.map(e=>`<button data-word="${esc(lookup[e.to].w)}" class="edge-link"><b>${esc(e.to.toUpperCase())} · ${esc(ontology.edgeTypes[e.type])}</b><small>${esc(e.why)}</small></button>`).join('')}</div><button class="full" data-graph="${esc(b.id)}">Открыть динамический граф</button>
${heading('05','Собери смысл')}${b.examples.map(x=>`<button class="model-example example-link" data-phrase="${esc(x.en)}"><b>${esc(x.en)}</b><small>${esc(x.ru)} · ${esc(ontology.transparency[x.transparency])}</small></button>`).join('')}<details class="practice-answer research-details"><summary>Формальные разложения примеров</summary>${b.examples.map(x=>`<p><b>${esc(x.en)}</b> · ${esc(x.mechanism)}</p>`).join('')}</details>
${heading('06','Границы применимости')}<p>${esc(b.limits)}</p>
${heading('07','Контрпример')}<div class="feedback"><b>Неверная гипотеза: ${esc(b.counter.hypothesis)}</b><p><strong>${esc(b.counter.example)}</strong></p><p>${esc(b.counter.explanation)}</p></div>
${heading('08','Самостоятельная проверка')}<p>${esc(b.practice.prompt)}</p><textarea class="practice-input" rows="3" placeholder="Сформулируй свою модель до просмотра ответа"></textarea><details class="practice-answer"><summary>Показать эталон для самопроверки</summary><p>${esc(b.practice.answer)}</p><small class="muted">Это самопроверка, а не автоматическая оценка свободного текста.</small></details></div>`;
}

let target='out';
const spatial={out:[['be','Be out','Положение снаружи','She is out.'],['get','Get out','Достичь положения снаружи','Get out of the car.'],['stay','Stay out','Остаться за пределами','Stay out of my business.'],['keep','Keep out / keep him out','Сохранить OUT у себя или другого','Keep out! / Keep him out.'],['go','Go out','Двигаться наружу',"Let's go out."],['let','Let him out','Допустить выход другого','Let the dog out.'],['take','Take it out','Извлечь объект','Take it out of the box.'],['put','Put it out','Поместить объект наружу','Put the bins out.']],in:[['be','Be in','Положение внутри','Is he in?'],['get','Get in','Достичь положения внутри','Get in the car.'],['stay','Stay in','Остаться внутри','Stay in tonight.'],['keep','Keep him in','Сохранить IN у объекта','Keep the cat in.'],['go','Go in','Двигаться внутрь',"Let's go in."],['let','Let him in','Допустить вход другого','Let him in.'],['take','Take it in','Занести объект внутрь','Take the chairs in.'],['put','Put it in','Поместить объект внутрь','Put it in the box.']]};
function renderNetwork(){
const b=foundation[networkId]||foundation.get,edges=ontology.neighbors(b.id).filter(e=>edgeFilter==='all'||e.type===edgeFilter);
const familyNames=[...new Set(Object.values(foundation).map(x=>x.family))];
document.querySelector('#content').innerHTML=`<section class="panel network"><div class="eyebrow">SEMANTIC ONTOLOGY · ${Object.keys(foundation).length} ПУЗЫРЯ</div><h3>Динамический граф смысловых отношений</h3><p class="muted">Выбери центральный пузырь. Связи строятся из онтологии; стрелки показывают направление записи отношения, а не всегда причинность.</p>
<div class="row"><label for="network-select" class="muted">Центральный узел</label><select id="network-select">${familyNames.map(f=>`<optgroup label="${esc(f)}">${Object.values(foundation).filter(x=>x.family===f).map(x=>`<option value="${x.id}" ${x.id===b.id?'selected':''}>${x.id.toUpperCase()} · ${esc(x.label)}</option>`).join('')}</optgroup>`).join('')}</select></div>
<div class="row"><label for="edge-select" class="muted">Тип связи</label><select id="edge-select"><option value="all">Все отношения</option>${Object.entries(ontology.edgeTypes).map(([k,v])=>`<option value="${k}" ${k===edgeFilter?'selected':''}>${esc(v)}</option>`).join('')}</select></div>
<div class="graph-hub"><button class="hero graph-center" data-word="${lookup[b.id].w}" style="--c:#94b8f5">${b.id.toUpperCase()}<small>${esc(b.label)}</small></button><span class="muted">${edges.length} связей · нажми на соседний узел</span></div>
<div class="dynamic-edges">${edges.map(e=>`<button class="dynamic-edge" data-graph="${e.to}"><span class="edge-direction">${e.direction==='incoming'?'←':'→'} ${esc(ontology.edgeTypes[e.type])}</span><b>${e.to.toUpperCase()} · ${esc(foundation[e.to].label)}</b><small>${esc(e.why)}</small></button>`).join('')||'<p class="muted">Нет связей данного типа. Выбери другой фильтр.</p>'}</div><button class="full" data-word="${lookup[b.id].w}">Открыть паспорт ${b.id.toUpperCase()}</button></section><section class="panel" style="margin-top:15px"><div class="eyebrow">COMPOSITION · 02</div><h3>Операции над пространством</h3><div class="row" style="margin:12px 0"><button data-target="out" class="${target==='out'?'primary':''}">OUT · вне границ</button><button data-target="in" class="${target==='in'?'primary':''}">IN · внутри границ</button></div><div class="spatial-grid">${spatial[target].map(([w,phrase,meaning,example])=>`<button class="spatial-cell" data-spatial="${w} ${target}"><svg viewBox="0 0 150 70" aria-hidden="true"><rect x="65" y="8" width="78" height="54" rx="8" fill="#829bb515" stroke="#829bb5" stroke-dasharray="4 3"/><circle cx="${target==='out'?30:104}" cy="35" r="11" fill="#e5b67555" stroke="#e5b675"/>${['get','go','let','take','put'].includes(w)?`<path d="${target==='out'?'M98 35H45 M52 29L45 35L52 41':'M30 35H88 M81 29L88 35L81 41'}" fill="none" stroke="#94b8f5" stroke-width="2"/>`:w==='keep'?`<circle cx="${target==='out'?30:104}" cy="35" r="17" fill="none" stroke="#e5b675" stroke-dasharray="3 3"/><path d="M65 23V47" stroke="#e5b675" stroke-width="3"/>`:''}</svg><b>${esc(phrase)}</b><span>${esc(meaning)}</span><small>${esc(example)}</small></button>`).join('')}</div><p class="muted" style="margin-top:12px">Схемы показывают пространственное ядро. Идиоматические значения изучаются отдельно. Нажми на комбинацию для перехода в конструктор.</p></section>`;document.querySelector("#network-select").onchange=e=>{networkId=e.target.value;renderNetwork()};document.querySelector("#edge-select").onchange=e=>{edgeFilter=e.target.value;renderNetwork()};}

function renderLibrary(){let w=lookup[selected.toLowerCase()]||words[0],nearby=models[w.w.toLowerCase()]?models[w.w.toLowerCase()][5].map(x=>lookup[x.toLowerCase()]).filter(Boolean):words.filter(x=>x.g===w.g&&x.w!==w.w).slice(0,9),related=Object.keys(all).filter(k=>k.split(' ').includes(w.w.toLowerCase())).slice(0,7);document.querySelector('#content').innerHTML=`<div class="layout"><section class="panel"><input id="search" placeholder="Поиск: get, wonder, намерение…" value="${esc(search)}"><div class="filters"><button data-group="-2" class="${group===-2?'active':''}">Фундамент · 33</button><button data-group="-1" class="${group===-1?'active':''}">Все</button>${groups.map((g,i)=>`<button data-group="${i}" class="${group===i?'active':''}">${g}</button>`).join('')}</div><div id="bubbles"></div></section><section class="panel"><div class="eyebrow">${groups[w.g]}</div><div class="hero" style="--c:${colors[w.g]}">${esc(w.w)}</div><div class="tag">Семантическое ядро</div><div class="core">${esc(w.core)}</div>${passport(w)}<div class="tag">Пример в контексте</div><div class="example"><b>${esc(w.ex)}</b><br><span class="muted">${esc(w.ru)}</span></div>${!models[w.w.toLowerCase()]&&contrasts[w.w.toLowerCase()]?`<div class="tag">Границы и контрасты</div><p>${esc(contrasts[w.w.toLowerCase()])}</p>`:''}${related.length?`<div class="tag">Комбинации</div><div class="related">${related.map(k=>`<button data-combo="${esc(k)}">${esc(k)}</button>`).join('')}</div>`:''}<div class="tag">${models[w.w.toLowerCase()]?"Смысловые связи":"Соседние по категории"}</div><div class="related">${nearby.map(x=>`<button data-word="${x.w}">${x.w}</button>`).join('')}</div><button class="full ${learned.has(w.w)?'':'primary'}" data-learn="${w.w}">${learned.has(w.w)?'✓ Изучено · отменить':'Отметить как изученный'}</button></section></div>`;renderBubbles();document.querySelector('#search').oninput=e=>{search=e.target.value;renderBubbles()};}
function renderBubbles(){let s=search.trim().toLowerCase(),list=words.filter(x=>s?[x.w,x.core,x.ex,x.ru].some(v=>v.toLowerCase().includes(s)):group===-1||(group===-2&&Object.hasOwn(foundation,x.w.toLowerCase()))||x.g===group);document.querySelector('#bubbles').innerHTML=`<p class="muted">Найдено: ${list.length} · выбери пузырь</p><div class="bubbles">${list.map(x=>`<button class="bubble ${selected===x.w?'selected':''} ${learned.has(x.w)?'learned':''}" style="--c:${colors[x.g]}" data-word="${x.w}" title="${esc(x.core)}">${x.w}</button>`).join('')||'<p class="muted">Ничего не найдено</p>'}</div>`;}
function resultHTML(r,k){return r?`<div class="tag">Значение комбинации</div><h3>${esc(r.t)}</h3>${r.pattern?`<div class="tag">Грамматический шаблон · ${esc(ontology.transparency[r.transparency])}</div><details class="research-details"><summary>Шаблон</summary><p>${esc(r.pattern)}</p></details>`:'<div class="tag">Словарная запись v1.1</div>'}<div class="tag">Механика смысла</div><details class="research-details"><summary>Как устроена комбинация</summary><p>${esc(r.m)}</p></details><div class="example"><b>${esc(r.e)}</b></div>`:`<div class="feedback">В библиотеке пока нет значения для <b>${esc(k)}</b>. Это не означает, что выражение неверно.</div>`;}
function resolvePhrase(k){const x=ontology.resolve(k);const legacy=Object.hasOwn(all,k)?all[k]:null;return x?{t:x.ru,m:x.mechanism,e:x.en,pattern:x.pattern,transparency:x.transparency}:legacy;}
function renderBuilder(){let bases=[...new Set(Object.keys(combos).map(k=>k.split(' ')[0]))].sort(),parts=['up','down','in','out','on','off','over','through','back','away','around','across'],k=base+' '+part,b=lookup[base],p=lookup[part];document.querySelector('#content').innerHTML=`<div class="layout"><section class="panel"><div class="eyebrow">COMPOSITION ENGINE</div><h3>Соедини два пузыря</h3><div class="row" style="margin-top:14px"><div><label class="muted" for="base">Глагол</label><select id="base">${bases.map(x=>`<option value="${x}" ${base===x?'selected':''}>${cap(x)}</option>`).join('')}</select></div><div><label class="muted" for="part">Частица</label><select id="part">${parts.map(x=>`<option value="${x}" ${part===x?'selected':''}>${cap(x)}</option>`).join('')}</select></div></div><div class="pair"><div class="orb">${cap(base)}</div><div class="orb particle">${cap(part)}</div><span>→</span><div class="fusion">${esc(k)}</div></div><div class="example"><b>${cap(base)}</b> · ${esc(b?.core||'Базовый элемент')}</div><div class="example"><b>${cap(part)}</b> · ${esc(p?.core||'Модификатор')}</div>${resultHTML(resolvePhrase(k),k)}<div class="tag">Другие сочетания с ${esc(base)}</div><div class="related">${Object.keys(combos).filter(x=>x.startsWith(base+' ')).map(x=>`<button data-combo="${x}">${x}</button>`).join('')}</div></section><section class="panel"><div class="eyebrow">PHRASE CHECK</div><h3>Проверь свою комбинацию</h3><p class="muted">Введи пример из онтологии, фразовый глагол или идиому. Например: get a car, become rich, keep him out.</p><div class="row" style="margin-top:12px"><input id="typed" placeholder="Например: saving grace" value="${esc(typed)}" style="flex:3"><button data-check="1" class="primary">Проверить</button></div>${checked===null?'':resultHTML(resolvePhrase(checked),checked)}<div class="tag">Идиомы — пузыри более высокого порядка</div><div class="related">${Object.keys(idioms).map(x=>`<button data-idiom="${esc(x)}">${esc(x)}</button>`).join('')}</div><p class="muted">Проверка по примерам онтологии и прежнему словарю; это ещё не генеративный грамматический анализатор. Незнакомое выражение не означает ошибку.</p></section></div>`;document.querySelector('#base').onchange=e=>{base=e.target.value;renderBuilder()};document.querySelector('#part').onchange=e=>{part=e.target.value;renderBuilder()};const t=document.querySelector('#typed');t.oninput=e=>typed=e.target.value;t.onkeydown=e=>{if(e.key==='Enter'){checked=norm(typed);renderBuilder()}};}
function renderQuiz(){let q=quiz[qi];document.querySelector('#content').innerHTML=`<section class="quiz panel"><div class="top"><div><div class="eyebrow">SEMANTIC TEST</div><h3>Проверка понимания</h3></div><button data-reset="1">↻ Заново</button></div><div class="row"><button data-mode="context" class="${qmode==='context'?'primary':''}">Контекст</button><button data-mode="core" class="${qmode==='core'?'primary':''}">Смысловое ядро</button><button data-mode="semantic" class="${qmode==='semantic'?'primary':''}">Связи</button><button data-mode="foundation" class="${qmode==='foundation'?'primary':''}">Контрпримеры · 33</button></div>${completed?`<div class="hero" style="--c:#91d6aa">${Math.round(score/quiz.length*100)}%</div><h3 style="text-align:center">Правильно: ${score} из ${quiz.length}</h3><button data-reset="1" class="full primary">Новая проверка</button>`:`<div class="progress"><div style="width:${(qi+(choice!==null?1:0))/quiz.length*100}%"></div></div><div class="row"><span class="muted">Задание ${qi+1} / ${quiz.length}</span><span class="muted" style="text-align:right">Верно: ${score} / ${qi+(choice!==null?1:0)}</span></div><div class="question">${esc(q.question)}</div><p class="muted">${esc(q.hint)}</p><div class="answers">${q.options.map(x=>`<button data-answer="${esc(x)}" ${choice!==null?'disabled':''} class="${choice!==null?(x===q.correct?'correct':x===choice?'incorrect':''):''}">${esc(x)}</button>`).join('')}</div>${choice!==null?`<div class="feedback ${choice===q.correct?'good':'bad'}"><b>${choice===q.correct?'✓ Верно':'Правильный ответ: '+esc(q.correct)}</b><p>${esc(q.explain)}</p></div><button data-next="1" class="full primary">${qi===quiz.length-1?'Посмотреть результат':'Следующее задание →'}</button>`:'<p class="muted">Выбери концепт, а не буквальный перевод.</p>'}`}</section>`;}
root.addEventListener('input',e=>{if(e.target.matches('[data-slider]'))refreshScene(e.target.closest('[data-visual-word]'),Number(e.target.value)/100)});
root.addEventListener('click',e=>{let el=e.target.closest('button');if(!el)return;let d=el.dataset;if(d.scene){sceneIds[d.visualId]=d.scene;visualPhase=1;if(tab==='simulator')renderSimulator();else renderLibrary();return}if(d.phase!==undefined){refreshScene(el.closest('[data-visual-word]'),Number(d.phase));return}if(d.russian){showRussian=!showRussian;if(tab==='simulator')renderSimulator();else renderLibrary();return}if(d.compare){compareWord=d.compare;sceneIds[d.compare]='car';visualPhase=1;renderSimulator();return}if(d.vmode){visualMode=d.vmode;renderSimulator();return}if(d.vreset){visualQuizIndex=0;visualAnswer=null;visualScore=0;renderSimulator();return}if(d.vanswer&&visualAnswer===null){visualAnswer=d.vanswer;if(d.vanswer===visual.quiz[visualQuizIndex].word)visualScore++;renderSimulator();return}if(d.vnext&&visualAnswer!==null){visualQuizIndex++;visualAnswer=null;renderSimulator();return}if(d.graph){networkId=d.graph;edgeFilter='all';tab='network';render();return}if(d.phrase){typed=d.phrase;checked=norm(typed);tab='builder';render();return}if(d.tab){tab=d.tab;render();return}if(d.group!==undefined){group=+d.group;search='';renderLibrary();return}if(d.word){visualPhase=1;selected=d.word;group=Object.hasOwn(foundation,selected.toLowerCase())?-2:lookup[selected.toLowerCase()].g;search='';tab='library';render();return}if(d.target){target=d.target;renderNetwork();return}if(d.spatial){[base,part]=d.spatial.split(' ');tab='builder';render();return}if(d.learn){learned.has(d.learn)?learned.delete(d.learn):learned.add(d.learn);render();return}if(d.combo){if(combos[d.combo]){[base,part]=d.combo.split(' ');tab='builder';render()}else{typed=d.combo;checked=d.combo;tab='builder';render()}return}if(d.idiom){typed=d.idiom;checked=d.idiom;renderBuilder();return}if(d.check){checked=norm(typed);renderBuilder();return}if(d.mode){qmode=d.mode;startQuiz();renderQuiz();return}if(d.reset){startQuiz();renderQuiz();return}if(d.answer!==undefined&&choice===null){choice=d.answer;if(choice===quiz[qi].correct)score++;renderQuiz();return}if(d.next){if(qi===quiz.length-1)completed=true;else{qi++;choice=null}renderQuiz()}});startQuiz();render();
})();