// Real teaching content for each lesson
export const lessonContent = {
  'alphabet': {
    theory: `
<h2>Немецкий алфавит</h2>
<p>Немецкий алфавит состоит из <strong>26 букв</strong>, как и русский латиницей. Но есть особенности:</p>

<h3>Гласные (Vokale)</h3>
<p>a, e, i, o, u — читаются похоже на русские а, э, и, о, у</p>

<h3>Согласные</h3>
<p>Большинство читаются как в русском. Особые:</p>
<ul>
<li><strong>w</strong> — читается как «в» (Wasser = вассер)</li>
<li><strong>z</strong> — читается как «ц» (Zahl = цаль)</li>
<li><strong>j</strong> — читается как «й» (Ja = я)</li>
<li><strong>s</strong> — перед гласным читается как «з», в конце слова как «с»</li>
</ul>

<h3>Диграфы (две буквы = один звук)</h3>
<table>
<tr><th>Диграф</th><th>Звук</th><th>Пример</th></tr>
<tr><td>sch</td><td>«ш»</td><td>Schule (шуле)</td></tr>
<tr><td>ch</td><td>«х» (задний)</td><td>Buch (бух)</td></tr>
<tr><td>ch</td><td>«ч» (перед e, i)</td><td>China (хина)</td></tr>
<tr><td>ck</td><td>«к»</td><td>Backen (бакен)</td></tr>
<tr><td>ng</td><td>«нг»</td><td>Singer (зингер)</td></tr>
<tr><td>ph</td><td>«ф»</td><td>Photo (фото)</td></tr>
<tr><td>th</td><td>«т»</td><td>Theater (театер)</td></tr>
<tr><td>tz</td><td>«ц»</td><td>Schatz (шац)</td></tr>
</table>

<h3>Умлауты (Umlaute)</h3>
<p>Особые гласные с двумя точками:</p>
<table>
<tr><th>Буква</th><th>Звук</th><th>Пример</th></tr>
<tr><td>ä</td><td>междe «э» и «е»</td><td>Käse (кэзэ)</td></tr>
<tr><td>ö</td><td>губы как для «о», язык как для «е»</td><td>schön (шён)</td></tr>
<tr><td>ü</td><td>губы как для «у», язык как для «и»</td><td>über (юбер)</td></tr>
</table>

<h3>Лигатура ß (Eszett)</h3>
<p>Читается как «с» или «сс». Используется только после длинных гласных:</p>
<ul>
<li>Straße (штрассе) — улица</li>
<li>weiß (вайсс) — белый</li>
<li>fuß (фусс) — стопа</li>
</ul>
<p>В Швейцарии вместо ß пишут ss.</p>

<h3>Ударение</h3>
<p>В немецких словах ударение обычно на <strong>первом слоге</strong>. Исключения — слова с суффиксами -tion, -ier, -eien:</p>
<ul>
<li>Telefo<strong>n</strong> (телефо́н)</li>
<li>Studie<strong>ren</strong> (штуди́рен)</li>
</ul>
    `,
    exercises: ['ex-greetings', 'ex-articles'],
  },
  'greetings': {
    theory: `
<h2>Приветствия и прощания</h2>

<h3>Формальные приветствия</h3>
<table>
<tr><th>Немецкий</th><th>Русский</th><th>Когда использовать</th></tr>
<tr><td>Guten Morgen</td><td>Доброе утро</td><td>до 11:00</td></tr>
<tr><td>Guten Tag</td><td>Добрый день</td><td>11:00–17:00</td></tr>
<tr><td>Guten Abend</td><td>Добрый вечер</td><td>после 17:00</td></tr>
<tr><td>Guten Hunger!</td><td>Доброго аппетита!</td><td>перед едой</td></tr>
<tr><td>Gute Nacht!</td><td>Спокойной ночи!</td><td>перед сном</td></tr>
</table>

<h3>Неформальные</h3>
<table>
<tr><th>Немецкий</th><th>Русский</th></tr>
<tr><td>Hallo!</td><td>Привет!</td></tr>
<tr><td>Hi!</td><td>Хай!</td></tr>
<tr><td>Tschüss!</td><td>Пока!</td></tr>
<tr><td>Bis dann!</td><td>До встречи!</td></tr>
<tr><td>Bis morgen!</td><td>До завтра!</td></tr>
</table>

<h3>Представление</h3>
<p><strong>Как тебя зовут?</strong> — Wie heißt du? / Wie heißen Sie?</p>
<p><strong>Меня зовут...</strong> — Ich heiße... / Ich bin...</p>
<p><strong>Я из России</strong> — Ich komme aus Russland</p>
<p><strong>Я живу в...</strong> — Ich wohne in...</p>
<p><strong>Приятно познакомиться</strong> — Freut mich / Schön, Sie kennenzulernen</p>

<h3>Вежливость</h3>
<table>
<tr><th>Немецкий</th><th>Русский</th></tr>
<tr><td>Bitte</td><td>Пожалуйста / Bitte schön / Bitte sehr</td></tr>
<tr><td>Danke</td><td>Спасибо / Danke schön / Danke sehr</td></tr>
<tr><td>Entschuldigung</td><td>Извините (перезаграждение)</td></tr>
<tr><td>Es tut mir leid</td><td>Мне жаль</td></tr>
<tr><td>Kein Problem</td><td>Ничего страшного</td></tr>
</table>
    `,
    exercises: ['ex-greetings', 'ex-pronouns-sein'],
  },
  'pronouns-sein': {
    theory: `
<h2>Личные местоимения и глагол sein</h2>

<h3>Личные местоимения (Nominativ)</h3>
<table>
<tr><th>Местоимение</th><th>Русский</th><th>Позиция</th></tr>
<tr><td>ich</td><td>я</td><td>1 л. ед.ч.</td></tr>
<tr><td>du</td><td>ты</td><td>2 л. ед.ч. (неформ.)</td></tr>
<tr><td>er</td><td>он</td><td>3 л. м.р.</td></tr>
<tr><td>sie</td><td>она</td><td>3 л. ж.р.</td></tr>
<tr><td>es</td><td>оно</td><td>3 л. ср.р.</td></tr>
<tr><td>wir</td><td>мы</td><td>1 л. мн.ч.</td></tr>
<tr><td>ihr</td><td>вы</td><td>2 л. мн.ч. (неформ.)</td></tr>
<tr><td>Sie</td><td>вы</td><td>вежливое обращение</td></tr>
</table>

<h3>Глагол sein (быть)</h3>
<table>
<tr><th>Лицо</th><th>Präsens</th><th>Пример</th></tr>
<tr><td>ich</td><td><strong>bin</strong></td><td>Ich bin Student. (Я студент.)</td></tr>
<tr><td>du</td><td><strong>bist</strong></td><td>Du bist müde. (Ты устал.)</td></tr>
<tr><td>er/sie/es</td><td><strong>ist</strong></td><td>Er ist Arzt. (Он врач.)</td></tr>
<tr><td>wir</td><td><strong>sind</strong></td><td>Wir sind zu Hause. (Мы дома.)</td></tr>
<tr><td>ihr</td><td><strong>seid</strong></td><td>Ihr seid müde. (Вы устали.)</td></tr>
<tr><td>Sie/sie</td><td><strong>sind</strong></td><td>Sie sind nett. (Вы хорошие.)</td></tr>
</table>

<h3>Отрицание nicht</h3>
<p><strong>Ich bin nicht Student.</strong> — Я не студент.</p>
<p><strong>Er ist nicht zu Hause.</strong> — Он не дома.</p>
<p>Ставится перед тем, что отрицается.</p>

<h3>Притяжательные артикли</h3>
<table>
<tr><th>Местоимение</th><th>м.р.</th><th>ж.р.</th><th>ср.р.</th><th>мн.ч.</th></tr>
<tr><td>ich</td><td>mein</td><td>meine</td><td>mein</td><td>meine</td></tr>
<tr><td>du</td><td>dein</td><td>deine</td><td>dein</td><td>deine</td></tr>
<tr><td>er</td><td>sein</td><td>seine</td><td>sein</td><td>seine</td></tr>
<tr><td>sie</td><td>ihr</td><td>ihre</td><td>ihr</td><td>ihre</td></tr>
<tr><td>wir</td><td>unser</td><td>unsere</td><td>unser</td><td>unsere</td></tr>
<tr><td>ihr</td><td>euer</td><td>euere</td><td>euer</td><td>euere</td></tr>
</table>
<p><em>Mein Vater ist Arzt. — Мой отец врач.</em></p>
    `,
    exercises: ['ex-pronouns-sein', 'ex-haben'],
  },
  'articles': {
    theory: `
<h2>Артикли и род существительных</h2>

<h3>Определённый артикль</h3>
<table>
<tr><th></th><th>м.р. (der)</th><th>ж.р. (die)</th><th>ср.р. (das)</th></tr>
<tr><td>Nominativ</td><td>der Mann</td><td>die Frau</td><td>das Kind</td></tr>
<tr><td>Akkusativ</td><td>den Mann</td><td>die Frau</td><td>das Kind</td></tr>
<tr><td>Dativ</td><td>dem Mann</td><td>der Frau</td><td>dem Kind</td></tr>
<tr><td>Genitiv</td><td>des Mannes</td><td>der Frau</td><td>des Kindes</td></tr>
</table>

<h3>Неопределённый артикль</h3>
<table>
<tr><th></th><th>м.р.</th><th>ж.р.</th><th>ср.р.</th></tr>
<tr><td>Nominativ</td><td>ein Mann</td><td>eine Frau</td><td>ein Kind</td></tr>
<tr><td>Akkusativ</td><td>einen Mann</td><td>eine Frau</td><td>ein Kind</td></tr>
<tr><td>Dativ</td><td>einem Mann</td><td>einer Frau</td><td>einem Kind</td></tr>
</table>

<h3>Как определить род?</h3>
<ul>
<li><strong>der</strong> — мужской род: дни недели, месяцы, погода, сезон, автомобильные марки</li>
<li><strong>die</strong> — женский род: цветы, деревья, фрукты, буквы, числа как порядковые</li>
<li><strong>das</strong> — средний род: дети, блюда, языки, письма, уменьшительные на -chen, -lein</li>
</ul>

<h3>Множественное число</h3>
<p>Во множественном числе <strong>die</strong> для всех родов:</p>
<p><em>der Mann → die Männer</em>, <em>die Frau → die Frauen</em>, <em>das Kind → die Kinder</em></p>
    `,
    exercises: ['ex-articles', 'ex-cases'],
  },
  'haben': {
    theory: `
<h2>Глагол haben (иметь)</h2>

<h3>Спряжение</h3>
<table>
<tr><th>Лицо</th><th>Präsens</th><th>Пример</th></tr>
<tr><td>ich</td><td><strong>habe</strong></td><td>Ich habe einen Bruder. (У меня есть брат.)</td></tr>
<tr><td>du</td><td><strong>hast</strong></td><td>Du hast Zeit. (У тебя есть время.)</td></tr>
<tr><td>er/sie/es</td><td><strong>hat</strong></td><td>Er hat ein Auto. (У него есть машина.)</td></tr>
<tr><td>wir</td><td><strong>haben</strong></td><td>Wir haben Hunger. (Мы голодны.)</td></tr>
<tr><td>ihr</td><td><strong>habt</strong></td><td>Ihr habt recht. (Вы правы.)</td></tr>
<tr><td>Sie/sie</td><td><strong>haben</strong></td><td>Sie haben Glück. (Вам повезло.)</td></tr>
</table>

<h3>Что выражает haben?</h3>
<ul>
<li><strong>Наличие:</strong> Ich habe ein Buch. (У меня есть книга.)</li>
<li><strong>Возраст:</strong> Ich habe 25 Jahre. (Мне 25 лет.)</li>
<li><strong>Голод/жажда:</strong> Ich habe Hunger/Durst. (Я голоден/хочу пить.)</li>
<li><strong>Болезнь:</strong> Ich habe Fieber. (У меня температура.)</li>
<li><strong>Чувства:</strong> Ich habe Angst. (Я боюсь.)</li>
</ul>

<h3>Отличие haben от sein</h3>
<p><strong>sein</strong> = состояние (какой я): Ich bin müde. (Я устал.)</p>
<p><strong>haben</strong> = наличие (что у меня есть): Ich habe ein Buch. (У меня есть книга.)</p>

<h3>В Perfekt</h3>
<p>habe/hat + Partizip II</p>
<p><em>Ich habe Deutsch gelernt. — Я учил немецкий.</em></p>
    `,
    exercises: ['ex-haben', 'ex-verbs-present'],
  },
  'verbs-present': {
    theory: `
<h2>Настоящее время Präsens</h2>

<h3>Регулярные глаголы</h3>
<p>Берём инфинитив, убираем <strong>-en</strong>, добавляем окончание:</p>
<table>
<tr><th>Лицо</th><th>окончание</th><th>lernen</th><th>sprechen</th></tr>
<tr><td>ich</td><td>-e</td><td>lerne</td><td>spreche</td></tr>
<tr><td>du</td><td>-st</td><td>lernst</td><td>sprichst*</td></tr>
<tr><td>er/sie/es</td><td>-t</td><td>lernt</td><td>spricht*</td></tr>
<tr><td>wir</td><td>-en</td><td>lernen</td><td>sprechen</td></tr>
<tr><td>ihr</td><td>-t</td><td>lernt</td><td>sprecht</td></tr>
<tr><td>Sie/sie</td><td>-en</td><td>lernen</td><td>sprechen</td></tr>
</table>
<p>* Неправильные: e→i, a→ä, au→äu в du/er</p>

<h3>Неправильные глаголы (чаще всего)</h3>
<table>
<tr><th>Инфинитив</th><th>ich</th><th>du</th><th>er/sie/es</th></tr>
<tr><td>sprechen</td><td>spreche</td><td>sprichst</td><td>spricht</td></tr>
<tr><td>lesen</td><td>lese</td><td>liest</td><td>liest</td></tr>
<tr><td>essen</td><td>esse</td><td>isst</td><td>isst</td></tr>
<tr><td>geben</td><td>gebe</td><td>gibst</td><td>gibt</td></tr>
<tr><td>nehmen</td><td>nehme</td><td>nimmst</td><td>nimmt</td></tr>
<tr><td>fahren</td><td>fahre</td><td>fährst</td><td>fährt</td></tr>
<tr><td>schlafen</td><td>schlafe</td><td>schläfst</td><td>schläft</td></tr>
<tr><td>laufen</td><td>laufe</td><td>läufst</td><td>läuft</td></tr>
</table>

<h3>Неправильные: sein и haben</h3>
<p>Эти два глагола нужно знать наизусть — они используются везде.</p>

<h3>Модальные глаголы в Präsens</h3>
<table>
<tr><th>Лицо</th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th><th>sollen</th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td><td>sollst</td></tr>
<tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>darf</td><td>soll</td></tr>
<tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>dürft</td><td>sollt</td></tr>
<tr><td>Sie/sie</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td><td>sollen</td></tr>
</table>
    `,
    exercises: ['ex-verbs-present', 'ex-modal'],
  },
  'cases': {
    theory: `
<h2>Падежи Nominativ и Akkusativ</h2>

<h3>Nominativ — подлежащее</h3>
<p>Кто? Что? — о ком/чём говорится.</p>
<p><em>Der Mann liest ein Buch.</em> (Мужчина читает книгу.)</p>
<p>Артикли не меняются: der, die, das</p>

<h3>Akkusativ — прямое дополнение</h3>
<p>Кого? Что? — объект действия.</p>
<p><em>Ich sehe den Mann.</em> (Я вижу мужчину.)</p>

<h3>Что меняется в Akkusativ?</h3>
<table>
<tr><th>Nominativ</th><th>Akkusativ</th><th>Когда</th></tr>
<tr><td>der</td><td><strong>den</strong></td><td>только мужской род</td></tr>
<tr><td>die</td><td>die</td><td>не меняется</td></tr>
<tr><td>das</td><td>das</td><td>не меняется</td></tr>
<tr><td>ein</td><td><strong>einen</strong></td><td>только мужской род</td></tr>
<tr><td>kein</td><td><strong>keinen</strong></td><td>только мужской род</td></tr>
</table>

<h3>Глаголы с Akkusativ</h3>
<p>Эти глаголы ВСЕГДА требуют Akkusativ:</p>
<ul>
<li>haben (иметь), sehen (видеть), lesen (читать)</li>
<li>kaufen (покупать), finden (находить), suchen (искать)</li>
<li>nehmen (брать), geben (давать — + Dativ!)</li>
<li>lieben (любить), mögen (нравиться), kennen (знать)</li>
</ul>

<h3>Примеры</h3>
<p><em>Ich habe einen Bruder.</em> — У меня есть брат.</p>
<p><em>Er liest das Buch.</em> — Он читает книгу.</p>
<p><em>Sie kauft einen Apfel.</em> — Она покупает яблоко.</p>
<p><em>Wir kennen den Lehrer.</em> — Мы знаем учителя.</p>
    `,
    exercises: ['ex-cases', 'ex-dativ'],
  },
  'dativ': {
    theory: `
<h2>Падеж Dativ</h2>

<h3>Кому? Чему? — получатель действия</h3>
<p><em>Ich gebe dem Mann das Buch.</em> — Я даю мужчине книгу.</p>

<h3>Что меняется в Dativ?</h3>
<table>
<tr><th>Nominativ</th><th>Dativ</th></tr>
<tr><td>der</td><td><strong>dem</strong></td></tr>
<tr><td>die</td><td><strong>der</strong></td></tr>
<tr><td>das</td><td><strong>dem</strong></td></tr>
<tr><td>ein</td><td><strong>einem</strong></td></tr>
<tr><td>eine</td><td><strong>einer</strong></td></tr>
<tr><td>kein</td><td><strong>keinem</strong></td></tr>
<tr><td>mein</td><td><strong>meinem</strong></td></tr>
</table>

<h3>Глаголы с Dativ</h3>
<ul>
<li><strong>geben</strong> — давать: Ich gebe dir das Buch.</li>
<li><strong>helfen</strong> — помогать: Ich helfe dem Kind.</li>
<li><strong>antworten</strong> — отвечать: Er antwortet der Lehrerin.</li>
<li><strong>gehören</strong> — принадлежать: Das gehört mir.</li>
<li><strong>danken</strong> — благодарить: Ich danke dir.</li>
<li><strong>gefallen</strong> — нравиться: Das gefällt mir.</li>
<li><strong>schmecken</strong> — быть вкусным: Das schmeckt gut.</li>
</ul>

<h3>Предлоги с Dativ</h3>
<p>aus, bei, mit, nach, seit, von, zu, gegenüber, ab</p>
<p><em>Ich komme von der Arbeit.</em> — Я прихожу с работы.</p>
<p><em>Ich gehe zu meinem Freund.</em> — Я иду к другу.</p>

<h3>Wechselpräpositionen (Akk или Dat)</h3>
<p>an, auf, hinter, in, neben, über, unter, vor, zwischen</p>
<p><strong>Движение → Akkusativ:</strong> Ich gehe in den Park. (Я иду в парк.)</p>
<p><strong>Положение → Dativ:</strong> Ich bin im Park. (Я в парке.)</p>
    `,
    exercises: ['ex-dativ', 'ex-prepositions'],
  },
  'perfekt': {
    theory: `
<h2>Прошедшее время Perfekt</h2>

<h3>Формула</h3>
<p><strong>haben/sein (Präsens) + Partizip II</strong></p>
<p>Это основное время для разговорной речи. Используется в повседневных разговорах.</p>

<h3>Partizip II правильных глаголов</h3>
<p><strong>ge- + основа + -t</strong></p>
<table>
<tr><th>Инфинитив</th><th>Partizip II</th><th>Перевод</th></tr>
<tr><td>lernen</td><td>gelernt</td><td>учил</td></tr>
<tr><td>machen</td><td>gemacht</td><td>делал</td></tr>
<tr><td>arbeiten</td><td>gearbeitet</td><td>работал</td></tr>
<tr><td>kaufen</td><td>gekauft</td><td>купил</td></tr>
<tr><td>spielen</td><td>gespielt</td><td>играл</td></tr>
<tr><td>lernen</td><td>gelernt</td><td>учил</td></tr>
</table>

<h3>Перфект с haben</h3>
<p>Большинство глаголов:</p>
<p><em>Ich habe Deutsch gelernt.</em> — Я учил немецкий.</p>
<p><em>Er hat ein Auto gekauft.</em> — Он купил машину.</p>

<h3>Перфект с sein</h3>
<p>Глаголы <strong>движения</strong> и <strong>изменения состояния</strong>:</p>
<p>gehen, kommen, fahren, fliegen, werden, sein, bleiben, aufstehen, einschlafen</p>
<p><em>Ich bin nach Berlin gefahren.</em> — Я поехал в Берлин.</p>
<p><em>Er ist müde geworden.</em> — Он устал.</p>

<h3>Неправильные Partizip II</h3>
<table>
<tr><th>Инфинитив</th><th>Partizip II</th><th>Перевод</th></tr>
<tr><td>essen</td><td><strong>gegessen</strong></td><td>ел</td></tr>
<tr><td>trinken</td><td><strong>getrunken</strong></td><td>пил</td></tr>
<tr><td>schlafen</td><td><strong>geschlafen</strong></td><td>спал</td></tr>
<tr><td>nehmen</td><td><strong>genommen</strong></td><td>взял</td></tr>
<tr><td>geben</td><td><strong>gegeben</strong></td><td>дал</td></tr>
<tr><td>sehen</td><td><strong>gesehen</strong></td><td>видел</td></tr>
<tr><td>hören</td><td><strong>gehört</strong></td><td>слышал</td></tr>
<tr><td>sprechen</td><td><strong>gesprochen</strong></td><td>говорил</td></tr>
<tr><td>schreiben</td><td><strong>geschrieben</strong></td><td>писал</td></tr>
<tr><td>lesen</td><td><strong>gelesen</strong></td><td>читал</td></tr>
<tr><td>finden</td><td><strong>gefunden</strong></td><td>нашёл</td></tr>
<tr><td>bringen</td><td><strong>gebracht</strong></td><td>принёс</td></tr>
<tr><td>kaufen</td><td><strong>gekauft</strong></td><td>купил</td></tr>
<tr><td>fliegen</td><td><strong>geflogen</strong></td><td>летел</td></tr>
</table>

<h3>Отрицание</h3>
<p><em>Ich habe nicht gegessen.</em> — Я не ел.</p>
    `,
    exercises: ['ex-perfekt', 'ex-preterit'],
  },
  'modal': {
    theory: `
<h2>Модальные глаголы</h2>

<h3>können — уметь, мочь (физическая возможность)</h3>
<p>Ich kann schwimmen. — Я умею плавать.</p>
<p>Kannst du mir helfen? — Можешь мне помочь?</p>

<h3>müssen — должны (обязанность, необходимость)</h3>
<p>Ich muss arbeiten. — Я должен работать.</p>
<p>Du musst lernen. — Ты должен учиться.</p>

<h3>wollen — хотеть (желание)</h3>
<p>Ich will nach Deutschland. — Я хочу в Германию.</p>
<p>Er will Arzt werden. — Он хочет стать врачом.</p>

<h3>dürfen — разрешено (разрешение)</h3>
<p>Darf ich hier rauchen? — Можно мне здесь курить?</p>
<p>Man darf nicht parken. — Парковаться запрещено.</p>

<h3>sollen — должны (совет, поручение)</h3>
<p>Du sollst mehr Wasser trinken. — Тебе следует больше пить воды.</p>
<p>Er soll warten. — Ему велено ждать.</p>

<h3>mögen — нравиться</h3>
<p>Ich mag Schokolade. — Мне нравится шоколад.</p>
<p>Möchtest du Kaffee? — Хочешь кофе? (вежливая форма)</p>

<h3>Правила</h3>
<ul>
<li>Модальный глагол — на 2-й позиции, смысловой — в конце</li>
<li>Если есть модальный, то второй глагол — инфинитив без zu</li>
<li>ich и er/sie/es имеют одну форму</li>
</ul>

<h3>Сравнение</h3>
<p><em>Ich kann Deutsch sprechen.</em> — Я могу говорить по-немецки (умею).</p>
<p><em>Ich muss Deutsch sprechen.</em> — Я должен говорить по-немецки (обязан).</p>
<p><em>Ich will Deutsch sprechen.</em> — Я хочу говорить по-немецки (желаю).</p>
<p><em>Ich darf Deutsch sprechen.</em> — Мне разрешено говорить по-немецки.</p>
    `,
    exercises: ['ex-modal', 'ex-verbs-present'],
  },
  'prepositions': {
    theory: `
<h2>Предлоги с падежами</h2>

<h3>С Akkusativ (только)</h3>
<table>
<tr><th>Предлог</th><th>Значение</th><th>Пример</th></tr>
<tr><td>durch</td><td>через</td><td>durch den Park (через парк)</td></tr>
<tr><td>für</td><td>для</td><td>für dich (для тебя)</td></tr>
<tr><td>gegen</td><td>против</td><td>gegen Schmerzen (от боли)</td></tr>
<tr><td>ohne</td><td>без</td><td>ohne Zucker (без сахара)</td></tr>
<tr><td>um</td><td>вокруг, о</td><td>um drei Uhr (в три часа)</td></tr>
<tr><td>bis</td><td>до</td><td>bis Montag (до понедельника)</td></tr>
</table>

<h3>С Dativ (только)</h3>
<table>
<tr><th>Предлог</th><th>Значение</th><th>Пример</th></tr>
<tr><td>aus</td><td>из</td><td>aus Russland (из России)</td></tr>
<tr><td>bei</td><td>у, при</td><td>bei meinem Freund (у друга)</td></tr>
<tr><td>mit</td><td>с</td><td>mit dem Zug (на поезде)</td></tr>
<tr><td>nach</td><td>после, в (направление)</td><td>nach der Arbeit (после работы)</td></tr>
<tr><td>seit</td><td>с (время)</td><td>seit einem Jahr (с года)</td></tr>
<tr><td>von</td><td>от, из</td><td>von der Arbeit (с работы)</td></tr>
<tr><td>zu</td><td>к, к (направление)</td><td>zu meinem Vater (к отцу)</td></tr>
</table>

<h3>Wechselpräpositionen</h3>
<p>Могут управлять как Akkusativ, так и Dativ:</p>
<p>an, auf, hinter, in, neben, über, unter, vor, zwischen</p>

<h3>Правило</h3>
<p><strong>Bewegung (движение) → Akkusativ:</strong></p>
<p><em>Ich gehe in den Park.</em> — Я иду в парк.</p>
<p><em>Er stellt das Buch auf den Tisch.</em> — Он ставит книгу на стол.</p>

<p><strong>Статика (положение) → Dativ:</strong></p>
<p><em>Ich bin im Park.</em> — Я в парке.</p>
<p><em>Das Buch liegt auf dem Tisch.</em> — Книга лежит на столе.</p>
    `,
    exercises: ['ex-prepositions', 'ex-cases'],
  },
  'word-order': {
    theory: `
<h2>Порядок слов (Satzbau)</h2>

<h3>Главное предложение: V2-правило</h3>
<p>Глагол всегда на <strong>2-й позиции</strong>:</p>
<p><em>Ich <strong>heute</strong> gehe <strong>nach</strong> Hause.</em></p>
<p>→ <em><strong>Heute</strong> gehe ich nach Hause.</em></p>
<p>→ <em><strong>Morgen</strong> gehe ich nach Hause.</em></p>

<h3>Вопросы</h3>
<p><strong>Ja/Nein-Frage:</strong> Verb + Subject + ...?</p>
<p><em>Gehst du nach Hause?</em> — Ты идёшь домой?</p>

<p><strong>W-Frage:</strong> W-word + Verb + Subject + ...?</p>
<p><em>Wann gehst du nach Hause?</em> — Когда ты идёшь домой?</p>
<p><em>Wo wohnst du?</em> — Где ты живёшь?</p>
<p><em>Wie heißt du?</em> — Как тебя зовут?</p>

<h3>Придаточное предложение</h3>
<p>После weil, dass, wenn, obwohl — глагол в <strong>КОНЕЦ</strong>:</p>
<p><em>Ich bleibe zu Hause, <strong>weil ich krank bin</strong>.</em></p>
<p><em>Ich weiß, <strong>dass du Deutsch lernst</strong>.</em></p>

<h3>Союзы</h3>
<table>
<tr><th>Союз</th><th>Значение</th><th>Позиция глагола</th></tr>
<tr><td>und, aber, oder</td><td>и, но, или</td><td>нейтрально (координация)</td></tr>
<tr><td>denn</td><td>потому что (нейтр.)</td><td>нейтрально</td></tr>
<tr><td>weil</td><td>потому что (придат.)</td><td>в конец</td></tr>
<tr><td>dass</td><td>что (придат.)</td><td>в конец</td></tr>
<tr><td>wenn</td><td>если / когда</td><td>в конец</td></tr>
<tr><td>obwohl</td><td>хотя</td><td>в конец</td></tr>
<tr><td>sondern</td><td>а (после отрицания)</td><td>нейтрально</td></tr>
</table>
    `,
    exercises: ['ex-word-order', 'ex-connectors'],
  },
  'konjunktiv': {
    theory: `
<h2>Конъюнктив II (условное наклонение)</h2>

<h3>würde + Infinitiv (универсальная форма)</h3>
<table>
<tr><th>Лицо</th><th>würde</th></tr>
<tr><td>ich</td><td>würde</td></tr>
<tr><td>du</td><td>würdest</td></tr>
<tr><td>er/sie/es</td><td>würde</td></tr>
<tr><td>wir</td><td>würden</td></tr>
<tr><td>ihr</td><td>würdet</td></tr>
<tr><td>Sie/sie</td><td>würden</td></tr>
</table>
<p><em>Wenn ich Zeit hätte, würde ich Deutsch lernen.</em></p>
<p>(Если бы у меня было время, я бы учил немецкий.)</p>

<h3>Специальные формы</h3>
<table>
<tr><th>Infinitiv</th><th>Konjunktiv II</th><th>Значение</th></tr>
<tr><td>sein</td><td><strong>wäre</strong></td><td>был бы</td></tr>
<tr><td>haben</td><td><strong>hätte</strong></td><td>имел бы</td></tr>
<tr><td>können</td><td><strong>könnte</strong></td><td>мог бы</td></tr>
<tr><td>müssen</td><td><strong>müsste</strong></td><td>должен был бы</td></tr>
<tr><td>wollen</td><td><strong>wollte</strong></td><td>хотел бы</td></tr>
<tr><td>dürfen</td><td><strong>dürfte</strong></td><td>мог бы (разрешение)</td></tr>
<tr><td>werden</td><td><strong>würde</strong></td><td>стал бы</td></tr>
<tr><td>gehen</td><td><strong>ginge</strong></td><td>пошёл бы</td></tr>
<tr><td>sagen</td><td><strong>sagte</strong></td><td>сказал бы</td></tr>
</table>

<h3>Когда использовать?</h3>
<ul>
<li><strong>Нереальное условие:</strong> Wenn ich reich wäre, würde ich reisen.</li>
<li><strong>Вежливая просьба:</strong> Könnten Sie mir helfen?</li>
<li><strong>Сожаление:</strong> Ich hätte mehr lernen sollen.</li>
</ul>
    `,
    exercises: ['ex-konjunktiv', 'ex-relative'],
  },
  'numbers-1': {
    theory: `
<h2>Числа от 0 до 20</h2>

<h3>Основные числа</h3>
<table>
<tr><th>Число</th><th>Немецкое</th><th>Транскрипция</th></tr>
<tr><td>0</td><td>null</td><td>[нулль]</td></tr>
<tr><td>1</td><td>eins</td><td>[айнс]</td></tr>
<tr><td>2</td><td>zwei</td><td>[цвай]</td></tr>
<tr><td>3</td><td>drei</td><td>[драй]</td></tr>
<tr><td>4</td><td>vier</td><td>[фир]</td></tr>
<tr><td>5</td><td>fünf</td><td>[фюнф]</td></tr>
<tr><td>6</td><td>sechs</td><td>[зекс]</td></tr>
<tr><td>7</td><td>sieben</td><td>[зибен]</td></tr>
<tr><td>8</td><td>acht</td><td>[ахт]</td></tr>
<tr><td>9</td><td>neun</td><td>[нойн]</td></tr>
<tr><td>10</td><td>zehn</td><td>[цен]</td></tr>
<tr><td>11</td><td>elf</td><td>[эльф]</td></tr>
<tr><td>12</td><td>zwölf</td><td>[цвёльф]</td></tr>
<tr><td>13</td><td>dreizehn</td><td>[дрэйцин]</td></tr>
<tr><td>14</td><td>vierzehn</td><td>[фирцин]</td></tr>
<tr><td>15</td><td>fünfzehn</td><td>[фюнфцин]</td></tr>
<tr><td>16</td><td>sechzehn</td><td>[зехцин]</td></tr>
<tr><td>17</td><td>siebzehn</td><td>[зибцин]</td></tr>
<tr><td>18</td><td>achtzehn</td><td>[ахтцин]</td></tr>
<tr><td>19</td><td>neunzehn</td><td>[нойнцин]</td></tr>
<tr><td>20</td><td>zwanzig</td><td>[цванциг]</td></tr>
</table>

<h3>Цена</h3>
<p><em>Wie viel kostet das?</em> — Сколько это стоит?</p>
<p><em>Das kostet fünf Euro.</em> — Это стоит пять евро.</p>
<p><em>Das ist zu teuer.</em> — Это слишком дорого.</p>

<h3>Числительные с существительными</h3>
<p>Числительное + существительное (всегда в ед.ч.):</p>
<ul>
<li><em>drei Bücher</em> — три книги</li>
<li><em>fünf Äpfel</em> — пять яблок</li>
<li><em>zehn Studenten</em> — десять студентов</li>
</ul>
    `,
    exercises: ['ex-numbers'],
  },
  'numbers-2': {
    theory: `
<h2>Числа от 21 до 1000</h2>

<h3>21–99 (единицы + десятки)</h3>
<p>Порядок: <strong>единица + und + десятка</strong>:</p>
<table>
<tr><th>Число</th><th>Немецкое</th></tr>
<tr><td>21</td><td>einundzwanzig</td></tr>
<tr><td>22</td><td>zweiundzwanzig</td></tr>
<tr><td>30</td><td>dreißig</td></tr>
<tr><td>33</td><td>dreiunddreißig</td></tr>
<tr><td>40</td><td>vierzig</td></tr>
<tr><td>50</td><td>fünfzig</td></tr>
<tr><td>60</td><td>sechzig</td></tr>
<tr><td>70</td><td>siebzig</td></tr>
<tr><td>80</td><td>achtzig</td></tr>
<tr><td>90</td><td>neunzig</td></tr>
<tr><td>99</td><td>neunundneunzig</td></tr>
</table>

<h3>Сотни и тысячи</h3>
<table>
<tr><th>Число</th><th>Немецкое</th></tr>
<tr><td>100</td><td>einhundert</td></tr>
<tr><td>200</td><td>zweihundert</td></tr>
<tr><td>1000</td><td>eintausend</td></tr>
<tr><td>2024</td><td>zweitausendvierundzwanzig</td></tr>
</table>

<h3>Порядковые числительные</h3>
<table>
<tr><th>Число</th><th>Порядковое</th></tr>
<tr><td>1</td><td>erst</td></tr>
<tr><td>2</td><td>zweit</td></tr>
<tr><td>3</td><td>dritt</td></tr>
<tr><td>4</td><td>viert</td></tr>
<tr><td>5</td><td>fünft</td></tr>
<tr><td>10</td><td>zehnt</td></tr>
<tr><td>20</td><td>zwanzigst</td></tr>
</table>

<h3>Даты</h3>
<p><em>den ersten Januar</em> — первого января</p>
<p><em>den zwanzigsten März</em> — двадцатого марта</p>
    `,
    exercises: ['ex-numbers'],
  },
  'family': {
    theory: `
<h2>Члены семьи</h2>

<h3>Основные слова</h3>
<table>
<tr><th>Немецкое</th><th>Род</th><th>Перевод</th></tr>
<tr><td>der Vater</td><td>м.р.</td><td>отец</td></tr>
<tr><td>die Mutter</td><td>ж.р.</td><td>мать</td></tr>
<tr><td>der Bruder</td><td>м.р.</td><td>брат</td></tr>
<tr><td>die Schwester</td><td>ж.р.</td><td>сестра</td></tr>
<tr><td>der Sohn</td><td>м.р.</td><td>сын</td></tr>
<tr><td>die Tochter</td><td>ж.р.</td><td>дочь</td></tr>
<tr><td>die Familie</td><td>ж.р.</td><td>семья</td></tr>
<tr><td>die Großeltern</td><td>ж.р.</td><td>дедушка и бабушка</td></tr>
<tr><td>der Großvater</td><td>м.р.</td><td>дедушка</td></tr>
<tr><td>die Großmutter</td><td>ж.р.</td><td>бабушка</td></tr>
<tr><td>der Onkel</td><td>м.р.</td><td>дядя</td></tr>
<tr><td>die Tante</td><td>ж.р.</td><td>тётя</td></tr>
<tr><td>der Cousin</td><td>м.р.</td><td>кузен</td></tr>
<tr><td>die Cousine</td><td>ж.р.</td><td>кузина</td></tr>
</table>

<h3>Притяжательные артикли</h3>
<p><em>Mein Vater</em> — мой отец</p>
<p><em>Deine Mutter</em> — твоя мать</p>
<p><em>Sein Bruder</em> — его брат</p>
<p><em>Ihre Schwester</em> — её сестра</p>

<h3>Описание человека</h3>
<ul>
<li><em>groß / klein</em> — высокий / низкий</li>
<li><em>alt / jung</em> — старый / молодой</li>
<li><em>hübsch / schön</em> — красивый / красивая</li>
<li><em>schlank / dick</em> — стройный / полный</li>
</ul>

<h3>Полезные фразы</h3>
<p><em>Ich habe eine Familie.</em> — У меня есть семья.</p>
<p><em>Mein Vater heißt Klaus.</em> — Моего зовут Клаус.</p>
<p><em>Wie viele Geschwister hast du?</em> — Сколько у тебя братьев и сестёр?</p>
    `,
    exercises: ['ex-family'],
  },
  'food': {
    theory: `
<h2>Еда и напитки</h2>

<h3>Продукты</h3>
<table>
<tr><th>Немецкое</th><th>Род</th><th>Перевод</th></tr>
<tr><td>das Brot</td><td>ср.р.</td><td>хлеб</td></tr>
<tr><td>der Käse</td><td>м.р.</td><td>сыр</td></tr>
<tr><td>die Milch</td><td>ж.р.</td><td>молоко</td></tr>
<tr><td>das Wasser</td><td>ср.р.</td><td>вода</td></tr>
<tr><td>der Kaffee</td><td>м.р.</td><td>кофе</td></tr>
<tr><td>der Tee</td><td>м.р.</td><td>чай</td></tr>
<tr><td>der Apfel</td><td>м.р.</td><td>яблоко</td></tr>
<tr><td>die Banane</td><td>ж.р.</td><td>банан</td></tr>
<tr><td>das Gemüse</td><td>ср.р.</td><td>овощи</td></tr>
<tr><td>das Fleisch</td><td>ср.р.</td><td>мясо</td></tr>
<tr><td>der Fisch</td><td>м.р.</td><td>рыба</td></tr>
<tr><td>das Ei</td><td>ср.р.</td><td>яйцо</td></tr>
</table>

<h3>В кафе</h3>
<p><em>Ich möchte einen Kaffee, bitte.</em> — Я хочу кофе, пожалуйста.</p>
<p><em>Was möchten Sie trinken?</em> — Что вы хотите выпить?</p>
<p><em>Haben Sie eine Speisekarte?</em> — У вас есть меню?</p>

<h3>Заказ в ресторане</h3>
<p><em>Ich möchte die Suppe, bitte.</em> — Я хочу суп, пожалуйста.</p>
<p><em>Was empfehlen Sie?</em> — Что вы рекомендуете?</p>
<p><em>Die Rechnung, bitte.</em> — Счёт, пожалуйста.</p>

<h3>В супермаркете</h3>
<p><em>Wo finde ich...?</em> — Где я найду...?</p>
<p><em>Ein Kilo Äpfel, bitte.</em> — Килограмм яблок, пожалуйста.</p>
<p><em>Mit Karte oder Bar?</em> — Картой или наличными?</p>
    `,
    exercises: ['ex-food'],
  },
  'time': {
    theory: `
<h2>Время и даты</h2>

<h3>Как сказать время</h3>
<p><em>Wie spät ist es?</em> — Который час?</p>
<table>
<tr><th>Время</th><th>Немецкое</th><th>Перевод</th></tr>
<tr><td>8:00</td><td>Es ist acht Uhr.</td><td>Восемь часов.</td></tr>
<tr><td>8:15</td><td>Es ist acht Viertel.</td><td>Восемь и четверть.</td></tr>
<tr><td>8:30</td><td>Es ist halb neun.</td><td>Половина девятого.</td></tr>
<tr><td>8:45</td><td>Es ist Viertel vor neun.</td><td>Четверть девятого.</td></tr>
<tr><td>9:00</td><td>Es ist neun Uhr.</td><td>Девять часов.</td></tr>
</table>

<h3>Дни недели</h3>
<table>
<tr><th>Немецкое</th><th>Перевод</th></tr>
<tr><td>Montag</td><td>понедельник</td></tr>
<tr><td>Dienstag</td><td>вторник</td></tr>
<tr><td>Mittwoch</td><td>среда</td></tr>
<tr><td>Donnerstag</td><td>четверг</td></tr>
<tr><td>Freitag</td><td>пятница</td></tr>
<tr><td>Samstag</td><td>суббота</td></tr>
<tr><td>Sonntag</td><td>воскресенье</td></tr>
</table>

<h3>Месяцы</h3>
<p>Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember</p>

<h3>Времена года</h3>
<table>
<tr><th>Немецкое</th><th>Перевод</th></tr>
<tr><td>Frühling</td><td>весна</td></tr>
<tr><td>Sommer</td><td>лето</td></tr>
<tr><td>Herbst</td><td>осень</td></tr>
<tr><td>Winter</td><td>зима</td></tr>
</table>

<h3>Полезные фразы</h3>
<p><em>Heute ist Montag.</em> — Сегодня понедельник.</p>
<p><em>Morgen fahren wir nach Berlin.</em> — Завтра мы едем в Берлин.</p>
<p><em>Gestern war ich krank.</em> — Вчера я был болен.</p>
<p><em>Am Wochenende bleibe ich zu Hause.</em> — На выходных я остаюсь дома.</p>
    `,
    exercises: ['ex-time'],
  },
  'preterit': {
    theory: `
<h2>Präteritum (прошедшее время)</h2>

<h3>Когда используется?</h3>
<ul>
<li>В <strong>письменной</strong> речи (книги, новости, документы)</li>
<li>В <strong>сказках</strong> и рассказах</li>
<li>В <strong>официальных</strong> текстах</li>
</ul>

<h3>Глаголы sein и haben (неправильные)</h3>
<table>
<tr><th>Лицо</th><td>sein</td><td>haben</td></tr>
<tr><td>ich</td><td><strong>war</strong></td><td><strong>hatte</strong></td></tr>
<tr><td>du</td><td><strong>wartest</strong></td><td><strong>hattest</strong></td></tr>
<tr><td>er/sie</td><td><strong>war</strong></td><td><strong>hatte</strong></td></tr>
<tr><td>wir</td><td><strong>waren</strong></td><td><strong>hatten</strong></td></tr>
<tr><td>ihr</td><td><strong>wart</strong></td><td><strong>hattet</strong></td></tr>
<tr><td>sie</td><td><strong>waren</strong></td><td><strong>hatten</strong></td></tr>
</table>

<h3>Правильные глаголы (Regelmäßig)</h3>
<p>Формула: <strong>стем + te + окончание</strong></p>
<table>
<tr><th>Infinitiv</th><th>Präteritum</th><th>Пример</th></tr>
<tr><td>lernen</td><td>lernte</td><td>Ich lernte Deutsch.</td></tr>
<tr><td>machen</td><td>machte</td><td>Er machte Hausaufgaben.</td></tr>
<tr><td>arbeiten</td><td>arbeitete</td><td>Sie arbeitete im Büro.</td></tr>
<tr><td>sagen</td><td>sagte</td><td>Er sagte: "Hallo".</td></tr>
<tr><td>kaufen</td><td>kaufte</td><td>Ich kaufte ein Buch.</td></tr>
</table>

<h3>Неправильные глаголы (Unregelmäßig)</h3>
<table>
<tr><th>Infinitiv</th><th>Präteritum</th><th>Перевод</th></tr>
<tr><td>gehen</td><td>ging</td><td>пошёл</td></tr>
<tr><td>kommen</td><td>kam</td><td>пришёл</td></tr>
<tr><td>essen</td><td>aß</td><td>ел</td></tr>
<tr><td>trinken</td><td>trank</td><td>пил</td></tr>
<tr><td>sehen</td><td>sah</td><td>видел</td></tr>
<tr><td>nehmen</td><td>nahm</td><td>взял</td></tr>
<tr><td>geben</td><td>gab</td><td>дал</td></tr>
<tr><td>finden</td><td>fand</td><td>нашёл</td></tr>
</table>
    `,
    exercises: ['ex-perfekt'],
  },
  'relative': {
    theory: `
<h2>Относительные предложения</h2>

<h3>Относительные местоимения</h3>
<table>
<tr><th>Падеж</th><th>м.р.</th><th>ж.р.</th><th>ср.р.</th><th>мн.ч.</th></tr>
<tr><td>Nominativ</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Akkusativ</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dativ</td><td>dem</td><td>der</td><td>dem</td><td>denen</td></tr>
</table>

<h3>Правила</h3>
<ul>
<li>Глагол <strong>всегда в конце</strong> придаточного предложения</li>
<li>Нет артикля перед относительным местоимением</li>
<li>Падеж определяется по роли существительного в придаточном</li>
</ul>

<h3>Примеры</h3>
<p><em>Der Mann, <strong>der</strong> dort steht, ist mein Bruder.</em></p>
<p>(Мужчина, который там стоит, — мой брат.)</p>

<p><em>Das Buch, <strong>das</strong> ich lese, ist spannend.</em></p>
<p>(Книга, которую я читаю, захватывающая.)</p>

<p><em>Die Frau, <strong>der</strong> ich helfe, ist meine Nachbarin.</em></p>
<p>(Женщина, которой я помогаю, — моя соседка.)</p>

<p><em>Die Kinder, <strong>mit denen</strong> ich spiele, sind nett.</em></p>
<p>(Дети, с которыми я играю, хорошие.)</p>

<h3>Относительные местоимения с предлогами</h3>
<ul>
<li><em>mit dem</em> → <strong>mit dem</strong> (м.р.) / <strong>mit der</strong> (ж.р.) / <strong>mit dem</strong> (ср.р.) / <strong>mit denen</strong> (мн.ч.)</li>
<li><em>an das</em> → <strong>an dem</strong> / <strong>an der</strong> / <strong>an dem</strong> / <strong>an denen</strong></li>
</ul>
    `,
    exercises: ['ex-relative'],
  },
  'connectors': {
    theory: `
<h2>Связки и порядок слов</h2>

<h3>Союзы, не меняющие порядок слов</h3>
<table>
<tr><th>Союз</th><th>Значение</th></tr>
<tr><td>und</td><td>и</td></tr>
<tr><td>aber</td><td>но</td></tr>
<tr><td>oder</td><td>или</td></tr>
<tr><td>denn</td><td>потому что (нейтр.)</td></tr>
<tr><td>sondern</td><td>а (после отрицания)</td></tr>
</table>

<h3>Союзы, ставящие глагол в конец</h3>
<table>
<tr><th>Союз</th><th>Значение</th></tr>
<tr><td>weil</td><td>потому что</td></tr>
<tr><td>dass</td><td>что</td></tr>
<tr><td>wenn</td><td>если / когда</td></tr>
<tr><td>obwohl</td><td>хотя</td></tr>
<tr><td>ob</td><td>ли</td></tr>
<tr><td>als</td><td>когда (однократно)</td></tr>
</table>

<h3>V2-правило</h3>
<p>В главном предложении глагол всегда на <strong>2-й позиции</strong>:</p>
<p><em>Ich <strong>gehe</strong> heute ins Kino.</em></p>
<p><em>Heute <strong>gehe</strong> ich ins Kino.</em></p>

<h3>В придаточном предложении</h3>
<p>После weil, dass, wenn — глагол <strong>в конец</strong>:</p>
<p><em>Ich bleibe zu Hause, <strong>weil ich krank bin</strong>.</em></p>
<p><em>Ich weiß, <strong>dass er morgen kommt</strong>.</em></p>

<h3>Примеры</h3>
<p><em>Ich bleibe zu Hause, <strong>denn</strong> ich bin müde.</em></p>
<p><em>Ich bleibe zu Hause, <strong>weil</strong> ich müde <strong>bin</strong>.</em></p>
    `,
    exercises: ['ex-word-order', 'ex-connectors'],
  },
  'vocab-b1': {
    theory: `
<h2>Расширенный словарь B1</h2>

<h3>Работа и профессии</h3>
<table>
<tr><th>Немецкое</th><th>Перевод</th></tr>
<tr><td>die Arbeit</td><td>работа</td></tr>
<tr><td>der Beruf</td><td>профессия</td></tr>
<tr><td>das Gehalt</td><td>зарплата</td></tr>
<tr><td>die Bewerbung</td><td>заявка на работу</td></tr>
<tr><td>der Lebenslauf</td><td>резюме</td></tr>
<tr><td>der Kollege</td><td>коллега</td></tr>
<tr><td>die Kündigung</td><td>увольнение</td></tr>
<tr><td>der Urlaub</td><td>отпуск</td></tr>
</table>

<h3>Путешествия</h3>
<table>
<tr><th>Немецкое</th><th>Перевод</th></tr>
<tr><td>die Reise</td><td>путешествие</td></tr>
<tr><td>das Hotel</td><td>отель</td></tr>
<tr><td>der Flughafen</td><td>аэропорт</td></tr>
<tr><td>der Bahnhof</td><td>вокзал</td></tr>
<tr><td>die Fahrkarte</td><td>билет</td></tr>
<tr><td>das Gepäck</td><td>багаж</td></tr>
<tr><td>der Koffer</td><td>чемодан</td></tr>
<tr><td>die Unterkunft</td><td>жильё</td></tr>
</table>

<h3>Технологии</h3>
<table>
<tr><th>Немецкое</th><th>Перевод</th></tr>
<tr><td>der Computer</td><td>компьютер</td></tr>
<tr><td>das Internet</td><td>интернет</td></tr>
<tr><td>das Handy</td><td>мобильный телефон</td></tr>
<tr><td>die E-Mail</td><td>электронная почта</td></tr>
<tr><td>die Website</td><td>веб-сайт</td></tr>
<tr><td>der Bildschirm</td><td>экран</td></tr>
<tr><td>die Tastatur</td><td>клавиатура</td></tr>
<tr><td>die Datei</td><td>файл</td></tr>
</table>

<h3>Экология</h3>
<table>
<tr><th>Немецкое</th><th>Перевод</th></tr>
<tr><td>die Umwelt</td><td>окружающая среда</td></tr>
<tr><td>die Natur</td><td>природа</td></tr>
<tr><td>die Verschmutzung</td><td>загрязнение</td></tr>
<tr><td>das Recycling</td><td>переработка</td></tr>
<tr><td>die Energie</td><td>энергия</td></tr>
<tr><td>der Müll</td><td>мусор</td></tr>
<tr><td>die Mülltrennung</td><td>разделение мусора</td></tr>
<tr><td>das Klima</td><td>климат</td></tr>
</table>
    `,
    exercises: ['ex-vocab-b1'],
  },
}
