export const grammarTopics = [
  {
    id: 'articles',
    title: 'Артикли (Artikel)',
    level: 'A1',
    content: `
<h2>Определённый артикль</h2>
<table>
<tr><th>Падеж</th><th>der (м.р.)</th><th>die (ж.р.)</th><th>das (ср.р.)</th></tr>
<tr><td>Nominativ</td><td>der Mann</td><td>die Frau</td><td>das Kind</td></tr>
<tr><td>Akkusativ</td><td>den Mann</td><td>die Frau</td><td>das Kind</td></tr>
<tr><td>Dativ</td><td>dem Mann</td><td>der Frau</td><td>dem Kind</td></tr>
</table>

<h2>Неопределённый артикль</h2>
<table>
<tr><th>Падеж</th><th>м.р.</th><th>ж.р.</th><th>ср.р.</th></tr>
<tr><td>Nominativ</td><td>ein Mann</td><td>eine Frau</td><td>ein Kind</td></tr>
<tr><td>Akkusativ</td><td>einen Mann</td><td>eine Frau</td><td>ein Kind</td></tr>
<tr><td>Dativ</td><td>einem Mann</td><td>einer Frau</td><td>einem Kind</td></tr>
</table>

<h2>Притяжательные артикли</h2>
<table>
<tr><th>Местоимение</th><th>м.р.</th><th>ж.р.</th><th>ср.р.</th><th>мн.ч.</th></tr>
<tr><td>ich</td><td>mein</td><td>meine</td><td>mein</td><td>meine</td></tr>
<tr><td>du</td><td>dein</td><td>deine</td><td>dein</td><td>deine</td></tr>
<tr><td>er</td><td>sein</td><td>seine</td><td>sein</td><td>seine</td></tr>
<tr><td>sie</td><td>ihr</td><td>ihre</td><td>ihr</td><td>ihre</td></tr>
<tr><td>wir</td><td>unser</td><td>unsere</td><td>unser</td><td>unsere</td></tr>
<tr><td>ihr</td><td>euer</td><td>euere</td><td>euer</td><td>euere</td></tr>
</table>
    `,
  },
  {
    id: 'pronouns',
    title: 'Личные местоимения',
    level: 'A1',
    content: `
<h2>Nominativ (кто? что?)</h2>
<table>
<tr><th>Местоимение</th><th>Перевод</th></tr>
<tr><td>ich</td><td>я</td></tr>
<tr><td>du</td><td>ты</td></tr>
<tr><td>er</td><td>он</td></tr>
<tr><td>sie</td><td>она</td></tr>
<tr><td>es</td><td>оно</td></tr>
<tr><td>wir</td><td>мы</td></tr>
<tr><td>ihr</td><td>вы (мн.ч.)</td></tr>
<tr><td>Sie</td><td>вы (вежл.)</td></tr>
</table>

<h2>Akkusativ (кого? что?)</h2>
<table>
<tr><th>Nominativ</th><th>Akkusativ</th></tr>
<tr><td>ich</td><td>mich</td></tr>
<tr><td>du</td><td>dich</td></tr>
<tr><td>er</td><td>ihn</td></tr>
<tr><td>sie</td><td>sie</td></tr>
<tr><td>es</td><td>es</td></tr>
<tr><td>wir</td><td>uns</td></tr>
<tr><td>ihr</td><td>euch</td></tr>
<tr><td>Sie</td><td>Sie</td></tr>
</table>

<h2>Dativ (кому? чему?)</h2>
<table>
<tr><th>Nominativ</th><th>Dativ</th></tr>
<tr><td>ich</td><td>mir</td></tr>
<tr><td>du</td><td>dir</td></tr>
<tr><td>er</td><td>ihm</td></tr>
<tr><td>sie</td><td>ihr</td></tr>
<tr><td>es</td><td>ihm</td></tr>
<tr><td>wir</td><td>uns</td></tr>
<tr><td>ihr</td><td>euch</td></tr>
<tr><td>Sie</td><td>Ihnen</td></tr>
</table>
    `,
  },
  {
    id: 'sein-haben',
    title: 'Глаголы sein и haben',
    level: 'A1',
    content: `
<h2>Глагол sein (быть)</h2>
<table>
<tr><th>Лицо</th><th>Präsens</th><th>Präteritum</th><th>Perfekt</th></tr>
<tr><td>ich</td><td>bin</td><td>war</td><td>gewesen</td></tr>
<tr><td>du</td><td>bist</td><td>warst</td><td>gewesen</td></tr>
<tr><td>er/sie/es</td><td>ist</td><td>war</td><td>gewesen</td></tr>
<tr><td>wir</td><td>sind</td><td>waren</td><td>gewesen</td></tr>
<tr><td>ihr</td><td>seid</td><td>wart</td><td>gewesen</td></tr>
<tr><td>Sie/sie</td><td>sind</td><td>waren</td><td>gewesen</td></tr>
</table>

<h2>Глагол haben (иметь)</h2>
<table>
<tr><th>Лицо</th><th>Präsens</th><th>Präteritum</th><th>Perfekt</th></tr>
<tr><td>ich</td><td>habe</td><td>hatte</td><td>gehabt</td></tr>
<tr><td>du</td><td>hast</td><td>hattest</td><td>gehabt</td></tr>
<tr><td>er/sie/es</td><td>hat</td><td>hatte</td><td>gehabt</td></tr>
<tr><td>wir</td><td>haben</td><td>hatten</td><td>gehabt</td></tr>
<tr><td>ihr</td><td>habt</td><td>hattet</td><td>gehabt</td></tr>
<tr><td>Sie/sie</td><td>haben</td><td>hatten</td><td>gehabt</td></tr>
</table>
    `,
  },
  {
    id: 'present',
    title: 'Настоящее время Präsens',
    level: 'A1',
    content: `
<h2>Регулярные глаголы</h2>
<p>Правило: убираем -en от инфинитива, добавляем окончание:</p>
<table>
<tr><th>Лицо</th><th>окончание</th><th>lernen</th><th>sprechen</th></tr>
<tr><td>ich</td><td>-e</td><td>lerne</td><td>spreche</td></tr>
<tr><td>du</td><td>-st</td><td>lernst</td><td>sprichst*</td></tr>
<tr><td>er/sie/es</td><td>-t</td><td>lernt</td><td>spricht*</td></tr>
<tr><td>wir</td><td>-en</td><td>lernen</td><td>sprechen</td></tr>
<tr><td>ihr</td><td>-t</td><td>lernt</td><td>sprecht</td></tr>
<tr><td>Sie/sie</td><td>-en</td><td>lernen</td><td>sprechen</td></tr>
</table>
<p>* Неправильные глаголы: e→i, a→ä в du/er (sprechen → sprichst, spricht)</p>

<h2>Модальные глаголы в Präsens</h2>
<table>
<tr><th>Лицо</th><th>können</th><th>müssen</th><th>wollen</th><th>dürfen</th></tr>
<tr><td>ich</td><td>kann</td><td>muss</td><td>will</td><td>darf</td></tr>
<tr><td>du</td><td>kannst</td><td>musst</td><td>willst</td><td>darfst</td></tr>
<tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>will</td><td>darf</td></tr>
<tr><td>wir</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td></tr>
<tr><td>ihr</td><td>könnt</td><td>müsst</td><td>wollt</td><td>dürft</td></tr>
<tr><td>Sie/sie</td><td>können</td><td>müssen</td><td>wollen</td><td>dürfen</td></tr>
</table>
    `,
  },
  {
    id: 'cases',
    title: 'Падежи Nominativ, Akkusativ, Dativ',
    level: 'A2',
    content: `
<h2>Nominativ — подлежащее</h2>
<p>Кто? Что? — определяет, о ком/чём говорится.</p>
<p><em>Der Mann liest ein Buch.</em> (Мужчина читает книгу.)</p>

<h2>Akkusativ — прямое дополнение</h2>
<p>Кого? Что? — объект действия глагола.</p>
<p><em>Ich sehe den Mann.</em> (Я вижу мужчину.)</p>
<table>
<tr><th></th><th>der</th><th>die</th><th>das</th><th>ein</th><th>eine</th></tr>
<tr><td>Akkusativ</td><td>den</td><td>die</td><td>das</td><td>einen</td><td>eine</td></tr>
</table>

<h2>Dativ — косвенное дополнение</h2>
<p>Кому? Чему? — получатель действия.</p>
<p><em>Ich gebe dem Mann das Buch.</em> (Я даю мужчине книгу.)</p>
<table>
<tr><th></th><th>der</th><th>die</th><th>das</th><th>ein</th><th>eine</th></tr>
<tr><td>Dativ</td><td>dem</td><td>der</td><td>dem</td><td>einem</td><td>einer</td></tr>
</table>

<h2>Глаголы с Dativ</h2>
<p>geben, helfen, danken, gefallen, gehören, antworten, schmecken</p>
    `,
  },
  {
    id: 'perfekt',
    title: 'Прошедшее время Perfekt',
    level: 'A2',
    content: `
<h2>Формула Perfekt</h2>
<p><strong>haben/sein (в Präsens) + Partizip II</strong></p>

<h2>Partizip II правильных глаголов</h2>
<p>ge- + основа + -t: machen → gemacht, lernen → gelernt, arbeiten → gearbeitet</p>

<h2>Перфект с haben</h2>
<p>Большинство глаголов: Ich habe gelernt. (Я учился.)</p>

<h2>Перфект с sein</h2>
<p>Глаголы движения и изменения состояния: gehen, kommen, fahren, fliegen, werden, sein, bleiben</p>
<p><em>Ich bin nach Berlin gefahren.</em> (Я поехал в Берлин.)</p>

<h2>Неправильные Partizip II</h2>
<table>
<tr><th>Инфинитив</th><th>Partizip II</th><th>Перевод</th></tr>
<tr><td>essen</td><td>gegessen</td><td>ел</td></tr>
<tr><td>trinken</td><td>getrunken</td><td>пил</td></tr>
<tr><td>schlafen</td><td>geschlafen</td><td>спал</td></tr>
<tr><td>nehmen</td><td>genommen</td><td>взял</td></tr>
<tr><td>geben</td><td>gegeben</td><td>дал</td></tr>
<tr><td>sehen</td><td>gesehen</td><td>видел</td></tr>
<tr><td>hören</td><td>gehört</td><td>слышал</td></tr>
<tr><td>sprechen</td><td>gesprochen</td><td>говорил</td></tr>
<tr><td>schreiben</td><td>geschrieben</td><td>писал</td></tr>
<tr><td>lesen</td><td>gelesen</td><td>читал</td></tr>
<tr><td>finden</td><td>gefunden</td><td>нашёл</td></tr>
<tr><td>bringen</td><td>gebracht</td><td>принёс</td></tr>
    </table>
    `,
  },
  {
    id: 'prepositions',
    title: 'Предлоги с падежами',
    level: 'A2',
    content: `
<h2>С Akkusativ (только)</h2>
<p>durch, für, gegen, ohne, um, bis</p>
<p><em>Ich fahre durch den Park.</em> (Я еду через парк.)</p>

<h2>С Dativ (только)</h2>
<p>aus, außer, bei, gegenüber, mit, nach, seit, von, zu</p>
<p><em>Ich komme von der Arbeit.</em> (Я прихожу с работы.)</p>

<h2>Wechselpräpositionen (Akk или Dat)</h2>
<p>an, auf, hinter, in, neben, über, unter, vor, zwischen</p>

<h2>Правило</h2>
<p><strong>Bewegung (движение) → Akkusativ</strong></p>
<p><em>Ich gehe in den Park.</em> (Я иду в парк.)</p>
<p><strong>Статика (положение) → Dativ</strong></p>
<p><em>Ich bin im Park.</em> (Я в парке.)</p>
    `,
  },
  {
    id: 'konjunktiv',
    title: 'Конъюнктив II (условное наклонение)',
    level: 'B1',
    content: `
<h2>Würde + Infinitiv (для всех глаголов)</h2>
<table>
<tr><th>Лицо</th><th>würde</th></tr>
<tr><td>ich</td><td>würde</td></tr>
<tr><td>du</td><td>würdest</td></tr>
<tr><td>er/sie/es</td><td>würde</td></tr>
<tr><td>wir</td><td>würden</td></tr>
<tr><td>ihr</td><td>würdet</td></tr>
<tr><td>Sie/sie</td><td>würden</td></tr>
</table>

<h2>Специальные формы</h2>
<table>
<tr><th>Infinitiv</th><th>Konjunktiv II</th><th>Значение</th></tr>
<tr><td>sein</td><td>wäre</td><td>был бы</td></tr>
<tr><td>haben</td><td>hätte</td><td>имел бы</td></tr>
<tr><td>können</td><td>könnte</td><td>мог бы</td></tr>
<tr><td>müssen</td><td>müsste</td><td>должен был бы</td></tr>
<tr><td>wollen</td><td>wollte</td><td>хотел бы</td></tr>
<tr><td>dürfen</td><td>dürfte</td><td>мог бы (разрешение)</td></tr>
<tr><td>werden</td><td>würde</td><td>стал бы</td></tr>
</table>

<h2>Примеры</h2>
<p><em>Wenn ich Zeit hätte, würde ich Deutsch lernen.</em> (Если бы у меня было время, я бы учил немецкий.)</p>
<p><em>Ich könnte dir helfen.</em> (Я мог бы тебе помочь.)</p>
<p><em>Wenn ich du wäre, würde ich das machen.</em> (Если бы я был тобой, я бы это сделал.)</p>
    `,
  },
  {
    id: 'word-order',
    title: 'Порядок слов (Satzbau)',
    level: 'B1',
    content: `
<h2>Главное предложение (V2-правило)</h2>
<p>Глагол всегда на 2-й позиции:</p>
<p><em>Ich <strong>heute</strong> gehe <strong>nach</strong> Hause.</em> → <em>Heute gehe ich nach Hause.</em></p>

<h2>Вопросы</h2>
<p><strong>Ja/Nein-Frage:</strong> Verb + Subject...? <em>Gehst du nach Hause?</em></p>
<p><strong>W-Frage:</strong> W-word + Verb + Subject...? <em>Wann gehst du nach Hause?</em></p>

<h2>Придаточное предложение</h2>
<p>После weil, dass, wenn, obwohl — глагол в конец:</p>
<p><em>Ich bleibe zu Hause, <strong>weil ich krank bin</strong>.</em></p>

<h2>Союзы</h2>
<table>
<tr><th>Союз</th><th>Значение</th></tr>
<tr><td>und</td><td>и</td></tr>
<tr><td>aber</td><td>но</td></tr>
<tr><td>oder</td><td>или</td></tr>
<tr><td>denn</td><td>потому что (нейтр.)</td></tr>
<tr><td>sondern</td><td>а (после отрицания)</td></tr>
<tr><td>weil</td><td>потому что (придат.)</td></tr>
<tr><td>dass</td><td>что (придат.)</td></tr>
<tr><td>wenn</td><td>если / когда</td></tr>
</table>
    `,
  },
  {
    id: 'reflexive',
    title: 'Возвратные глаголы (Reflexive Verben)',
    level: 'A2',
    content: `
<h2>Что такое возвратные глаголы?</h2>
<p>Возвратные глаголы используют возвратное местоимение (sich):</p>

<h2>Возвратные местоимения</h2>
<table>
<tr><th>Лицо</th><th>Местоимение</th><th>Пример</th></tr>
<tr><td>ich</td><td>mich</td><td>Ich wasche <strong>mich</strong>.</td></tr>
<tr><td>du</td><td>dich</td><td>Du interessierst <strong>dich</strong> für Deutsch.</td></tr>
<tr><td>er/sie/es</td><td>sich</td><td>Er beeilt <strong>sich</strong>.</td></tr>
<tr><td>wir</td><td>uns</td><td>Wir freuen <strong>uns</strong>.</td></tr>
<tr><td>ihr</td><td>euch</td><td>Ihr eilt <strong>euch</strong>.</td></tr>
<tr><td>sie/Sie</td><td>sich</td><td>Sie interessieren <strong>sich</strong> für Musik.</td></tr>
</table>

<h2>Частые возвратные глаголы</h2>
<table>
<tr><th>Глагол</th><th>Значение</th><th>Пример</th></tr>
<tr><td>sich freuen</td><td>радоваться</td><td>Ich freue mich auf den Urlaub.</td></tr>
<tr><td>sich erinnern</td><td>помнить</td><td>Erinnere ich mich an den Namen?</td></tr>
<tr><td>sich waschen</td><td>мыться</td><td>Ich wasche mich morgens.</td></tr>
<tr><td>sich anziehen</td><td>одеваться</td><td>Ich ziehe mich schnell an.</td></tr>
<tr><td>sich beeilen</td><td>торопиться</td><td>Beeil dich, wir kommen zu spät!</td></tr>
<tr><td>sich freuen auf</td><td>ждать с нетерпением</td><td>Ich freue mich auf das Wochenende.</td></tr>
<tr><td>sich interessieren für</td><td>интересоваться</td><td>Ich interessiere mich für Kunst.</td></tr>
<tr><td>sich erinnern an</td><td>помнить о</td><td>Ich erinnere mich an dich.</td></tr>
</table>
    `,
  },
  {
    id: 'relative',
    title: 'Относительные предложения (Relativsätze)',
    level: 'B1',
    content: `
<h2>Относительные местоимения</h2>
<table>
<tr><th>Падеж</th><th>м.р. (der)</th><th>ж.р. (die)</th><th>ср.р. (das)</th><th>мн.ч. (die)</th></tr>
<tr><td>Nominativ</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Akkusativ</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dativ</td><td>dem</td><td>der</td><td>dem</td><td>denen</td></tr>
</table>

<h2>Правила</h2>
<ul>
<li>В относительном предложении глагол <strong>всегда в конце</strong></li>
<li>Нет артикля перед относительным местоимением</li>
<li>Если нет предлога — используй падеж существительного</li>
</ul>

<h2>Примеры</h2>
<p><em>Der Mann, <strong>der</strong> dort steht, ist mein Bruder.</em> (Мужчина, который там стоит — мой брат.)</p>
<p><em>Das Buch, <strong>das</strong> ich lese, ist spannend.</em> (Книга, которую я читаю, захватывающая.)</p>
<p><em>Die Frau, <strong>der</strong> ich helfe, ist meine Nachbarin.</em> (Женщина, которой я помогаю — моя соседка.)</p>
<p><em>Die Kinder, <strong>mit denen</strong> ich spiele, sind nett.</em> (Дети, с которыми я играю, хорошие.)</p>
    `,
  },
  {
    id: 'passive',
    title: 'Страдательный залог (Passiv)',
    level: 'B1',
    content: `
<h2>Vorgangspassiv (процесс)</h2>
<p><strong>werden</strong> + Partizip II</p>
<p><em>Das Haus <strong>wird gebaut</strong>.</em> (Дом строится.)</p>

<h2>Zustandspassiv (состояние)</h2>
<p><strong>sein</strong> + Partizip II</p>
<p><em>Das Haus <strong>ist gebaut</strong>.</em> (Дом построен.)</p>

<h2>Спряжение werden (Passiv)</h2>
<table>
<tr><th>Лицо</th><th>Пример</th></tr>
<tr><td>ich</td><td>wird gebaut</td></tr>
<tr><td>du</td><td>wird gebaut</td></tr>
<tr><td>er/sie</td><td>wird gebaut</td></tr>
<tr><td>wir</td><td>werden gebaut</td></tr>
<tr><td>ihr</td><td>werdet gebaut</td></tr>
<tr><td>sie</td><td>werden gebaut</td></tr>
</table>

<h2>Когда используется?</h2>
<ul>
<li>Когда важнее действие, чем исполнитель</li>
<li>В официальных текстах</li>
<li>Когда исполнитель неизвестен</li>
</ul>

<h2>Примеры</h2>
<p><em>Der Brief <strong>wird geschrieben</strong>.</em> (Письмо пишется.)</p>
<p><em>Die Tür <strong>wurde geschlossen</strong>.</em> (Дверь была закрыта.)</p>
<p><em>Das Essen <strong>wird gekocht</strong>.</em> (Еда готовится.)</p>
    `,
  },
  {
    id: 'comparative',
    title: 'Сравнение (Komparativ/Superlativ)',
    level: 'A2',
    content: `
<h2>Компаратив (er)</h2>
<p>Добавляем <strong>-er</strong>:</p>
<table>
<tr><th>Базовая форма</th><th>Компаратив</th><th>Перевод</th></tr>
<tr><td>groß</td><td>größer</td><td>больше</td></tr>
<tr><td>klein</td><td>kleiner</td><td>меньше</td></tr>
<tr><td>schnell</td><td>schneller</td><td>быстрее</td></tr>
<tr><td>langsam</td><td>langsamer</td><td>медленнее</td></tr>
<tr><td>jung</td><td>jünger</td><td>моложе</td></tr>
<tr><td>alt</td><td>älter</td><td>старше</td></tr>
<tr><td>gut</td><td>besser</td><td>лучше</td></tr>
<tr><td>viel</td><td>mehr</td><td>больше</td></tr>
<tr><td>gern</td><td>lieber</td><td>предпочтительнее</td></tr>
</table>

<h2>Superlativ (am ... sten / -st)</h2>
<p><strong>am + adjektив + -sten</strong> или <strong>der/-te/-ste</strong>:</p>
<p><em>Er ist <strong>am größten</strong>.</em> (Он самый большой.)</p>
<p><em>Das ist <strong>der größte</strong> Baum.</em> (Это самое большое дерево.)</p>

<h2>Сравнение с als / wie</h2>
<p><em>Er ist größer <strong>als</strong> ich.</em> (Он выше меня.)</p>
<p><em>Ich bin so groß <strong>wie</strong> du.</em> (Я такого же роста, как ты.)</p>
    `,
  },
  {
    id: 'negation',
    title: 'Отрицание (Negation)',
    level: 'A1',
    content: `
<h2>nicht vs kein</h2>
<table>
<tr><th>Отрицание</th><th>Когда</th><th>Пример</th></tr>
<tr><td><strong>kein</strong></td><td>С неопределённым артиклем, местоимениями, множественным числом</td><td>Ich habe <strong>kein</strong> Auto. (У меня нет машины.)</td></tr>
<tr><td><strong>nicht</strong></td><td>Во всех остальных случаях</td><td>Ich habe <strong>nicht</strong> Zeit. (У меня нет времени.)</td></tr>
</table>

<h2>Примеры с kein</h2>
<ul>
<li><em>Ich habe <strong>keinen</strong> Bruder.</em> (У меня нет брата.)</li>
<li><em>Das ist <strong>kein</strong> Problem.</em> (Это не проблема.)</li>
<li><em>Er hat <strong>keine</strong> Zeit.</em> (У него нет времени.)</li>
</ul>

<h2>Примеры с nicht</h2>
<ul>
<li><em>Ich bin <strong>nicht</strong> müde.</em> (Я не устал.)</li>
<li><em>Er kommt <strong>nicht</strong> heute.</em> (Он не придёт сегодня.) — V2!</li>
<li><em>Ich verstehe das <strong>nicht</strong>.</em> (Я это не понимаю.)</li>
</ul>

<h2>Где стоит nicht?</h2>
<ul>
<li>Перед прилагательным: <em>Ich bin <strong>nicht</strong> krank.</em></li>
<li>Перед существительным с артиклем: <em>Das ist <strong>nicht</strong> mein Buch.</em></li>
<li>В конце (если нет других элементов): <em>Ich kenne ihn <strong>nicht</strong>.</em></li>
<li>Перед глаголом в отрицательном предложении: <em>Ich <strong>nicht</strong> arbeite.</em> → <em>Ich arbeite <strong>nicht</strong>.</em></li>
</ul>
    `,
  },
  {
    id: 'conjunctions',
    title: 'Союзы (Konjunktionen)',
    level: 'A2',
    content: `
<h2>Союзы, стоящие на 1-м месте</h2>
<p><strong>denn</strong> (потому что) и <strong>aber</strong> (но) — не меняют порядок слов:</p>
<p><em>Ich bleibe zu Hause, <strong>denn</strong> ich bin krank.</em></p>
<p><em>Ich wollte kommen, <strong>aber</strong> ich bin müde.</em></p>

<h2>Союзы, стоящие на 2-м месте</h2>
<p><strong>weil, dass, wenn, obwohl, ob</strong> — глагол в конец:</p>
<p><em>Ich bleibe zu Hause, <strong>weil</strong> ich krank <strong>bin</strong>.</em></p>
<p><em>Ich weiß, <strong>dass</strong> er kommt.</em></p>

<h2>Таблица союзов</h2>
<table>
<tr><th>Союз</th><th>Значение</th><th>Порядок слов</th></tr>
<tr><td>und</td><td>и</td><td>обычный</td></tr>
<tr><td>aber</td><td>но</td><td>обычный</td></tr>
<tr><td>oder</td><td>или</td><td>обычный</td></tr>
<tr><td>denn</td><td>потому что</td><td>обычный</td></tr>
<tr><td>sondern</td><td>а (после отриц.)</td><td>обычный</td></tr>
<tr><td>weil</td><td>потому что</td><td>глагол в конец</td></tr>
<tr><td>dass</td><td>что</td><td>глагол в конец</td></tr>
<tr><td>wenn</td><td>если / когда</td><td>глагол в конец</td></tr>
<tr><td>obwohl</td><td>хотя</td><td>глагол в конец</td></tr>
<tr><td>ob</td><td>ли</td><td>глагол в конец</td></tr>
</table>
    `,
  },
  {
    id: 'infinitive',
    title: 'Инфинитив с zu',
    level: 'B1',
    content: `
<h2>Infinitiv mit zu</h2>
<p>Используется после определённых глаголов и прилагательных:</p>

<h2>Глаголы + zu + Infinitiv</h2>
<table>
<tr><th>Глагол</th><th>Значение</th><th>Пример</th></tr>
<tr><td>versuchen</td><td>пытаться</td><td>Ich versuche, Deutsch zu lernen.</td></tr>
<tr><td>vergessen</td><td>забыть</td><td>Vergiss nicht, anzurufen!</td></tr>
<tr><td>beginnen</td><td>начинать</td><td>Er beginnt zu arbeiten.</td></tr>
<tr><td>entscheiden</td><td>решать</td><td>Ich entscheide mich zu gehen.</td></tr>
<tr><td>lernen</td><td>учить</td><td>Ich lerne, Fahrrad zu fahren.</td></tr>
<tr><td>schaffen</td><td>успевать</td><td>Kannst du das schaffen zu machen?</td></tr>
</table>

<h2>Прилагательные + zu + Infinitiv</h2>
<table>
<tr><th>Прилагательное</th><th>Значение</th><th>Пример</th></tr>
<tr><td>schwierig</td><td>трудный</td><td>Es ist schwer, Deutsch zu lernen.</td></tr>
<tr><td>leicht</td><td>лёгкий</td><td>Es ist leicht, das zu verstehen.</td></tr>
<tr><td>wichtig</td><td>важный</td><td>Es ist wichtig, üben zu müssen.</td></tr>
<tr><td>möglich</td><td>возможный</td><td>Es ist möglich, das zu machen.</td></tr>
</table>

<h2>Примеры</h2>
<p><em>Ich habe vergessen, das Buch mitzubringen.</em> (Я забыл принести книгу.)</p>
<p><em>Es ist wichtig, jeden Tag zu üben.</em> (Важно практиковаться каждый день.)</p>
<p><em>Ich versuche, morgens früh aufzustehen.</em> (Я стараюсь вставать рано утром.)</p>
    `,
  },
]

export function getGrammarById(id) {
  return grammarTopics.find(g => g.id === id)
}
