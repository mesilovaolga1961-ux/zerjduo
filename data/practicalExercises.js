export const practicalExercises = [
  // ЖИЛЬЁ
  {
    id: 'pex-housing',
    title: 'Поиск жилья',
    level: 'A2',
    questions: [
      { id: 'q1', type: 'translate', prompt: 'Переведите: «Я ищу квартиру»', answer: 'Ich suche eine Wohnung', options: ['Ich suche eine Wohnung', 'Ich suche ein Haus', 'Ich habe eine Wohnung', 'Ich will eine Wohnung'] },
      { id: 'q2', type: 'article', prompt: '___ Wohnung (квартира)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q3', type: 'article', prompt: '___ Miete (аренда)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q4', type: 'translate', prompt: 'Переведите: «Сколько стоит аренда?»', answer: 'Wie hoch ist die Miete?', options: ['Wie hoch ist die Miete?', 'Wie viel kostet die Miete?', 'Was ist die Miete?', 'Wo ist die Miete?'] },
      { id: 'q5', type: 'translate', prompt: 'Переведите: «Я подписал договор»', answer: 'Ich habe den Vertrag unterschrieben', options: ['Ich habe den Vertrag unterschrieben', 'Ich habe den Vertrag gelesen', 'Ich habe den Vertrag bekommen', 'Ich habe den Vertrag geschrieben'] },
      { id: 'q6', type: 'article', prompt: '___ Vertrag (договор)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q7', type: 'translate', prompt: 'Переведите: «Я хочу осмотреть квартиру»', answer: 'Ich möchte die Wohnung besichtigen', options: ['Ich möchte die Wohnung besichtigen', 'Ich möchte die Wohnung kaufen', 'Ich möchte die Wohnung mieten', 'Ich möchte die Wohnung sehen'] },
      { id: 'q8', type: 'article', prompt: '___ Kaution (залог)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q9', type: 'translate', prompt: 'Переведите: «Квартира с тремя комнатами»', answer: 'Drei-Zimmer-Wohnung', options: ['Drei-Zimmer-Wohnung', 'Drei-Zimmer-Haus', 'Große Wohnung', 'Neue Wohnung'] },
      { id: 'q10', type: 'translate', prompt: 'Переведите: «Арендодатель»', answer: 'Der Vermieter', options: ['Der Vermieter', 'Der Mieter', 'Der Eigentümer', 'Der Nachbar'] },
    ],
  },
  // ПРОПИСКА
  {
    id: 'pex-registration',
    title: 'Прописка (Anmeldung)',
    level: 'A2',
    questions: [
      { id: 'q1', type: 'translate', prompt: 'Переведите: «Я должен зарегистрироваться»', answer: 'Ich muss mich anmelden', options: ['Ich muss mich anmelden', 'Ich muss mich abmelden', 'Ich muss anrufen', 'Ich muss warten'] },
      { id: 'q2', type: 'article', prompt: '___ Anmeldung (прописка)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q3', type: 'translate', prompt: 'Переведите: «В какое ведомство мне идти?»', answer: 'Zu welcher Behörde muss ich gehen?', options: ['Zu welcher Behörde muss ich gehen?', 'Was muss ich tun?', 'Wo ist das Büro?', 'Wann muss ich kommen?'] },
      { id: 'q4', type: 'article', prompt: '___ Bürgeramt (магистрат)', answer: 'das', options: ['der', 'die', 'das'] },
      { id: 'q5', type: 'translate', prompt: 'Переведите: «Мне нужна справка о прописке»', answer: 'Ich brauche eine Meldebescheinigung', options: ['Ich brauche eine Meldebescheinigung', 'Ich brauche einen Ausweis', 'Ich brauche ein Formular', 'Ich brauche einen Termin'] },
      { id: 'q6', type: 'translate', prompt: 'Переведите: «Я записался на приём»', answer: 'Ich habe einen Termin vereinbart', options: ['Ich habe einen Termin vereinbart', 'Ich habe einen Termin bekommen', 'Ich habe einen Termin abgesagt', 'Ich habe einen Termin vergessen'] },
      { id: 'q7', type: 'article', prompt: '___ Termin (запись, встреча)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q8', type: 'translate', prompt: 'Переведите: «Принесите документы»', answer: 'Bringen Sie die Unterlagen mit', options: ['Bringen Sie die Unterlagen mit', 'Lesen Sie die Unterlagen', 'Schicken Sie die Unterlagen', 'Füllen Sie die Unterlagen aus'] },
      { id: 'q9', type: 'article', prompt: '___ Unterlagen (документы)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q10', type: 'translate', prompt: 'Переведите: «Вот мой паспорт»', answer: 'Hier ist mein Ausweis', options: ['Hier ist mein Ausweis', 'Hier ist mein Reisepass', 'Hier ist mein Vertrag', 'Hier ist mein Formular'] },
    ],
  },
  // ВРАЧ
  {
    id: 'pex-doctor',
    title: 'Врач и больница',
    level: 'A2',
    questions: [
      { id: 'q1', type: 'translate', prompt: 'Переведите: «Мне нужно к врачу»', answer: 'Ich muss zum Arzt', options: ['Ich muss zum Arzt', 'Ich muss zum Krankenhaus', 'Ich muss zum Zahnarzt', 'Ich muss zum Apotheker'] },
      { id: 'q2', type: 'article', prompt: '___ Arzt (врач)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q3', type: 'translate', prompt: 'Переведите: «У меня головная боль»', answer: 'Ich habe Kopfschmerzen', options: ['Ich habe Kopfschmerzen', 'Ich habe Magenschmerzen', 'Ich habe Halsschmerzen', 'Ich habe Zahnschmerzen'] },
      { id: 'q4', type: 'translate', prompt: 'Переведите: «У меня температура»', answer: 'Ich habe Fieber', options: ['Ich habe Fieber', 'Ich habe Husten', 'Ich habe Schnupfen', 'Ich habe Halsschmerzen'] },
      { id: 'q5', type: 'article', prompt: '___ Apotheke (аптека)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q6', type: 'translate', prompt: 'Переведите: «Мне нужен рецепт»', answer: 'Ich brauche ein Rezept', options: ['Ich brauche ein Rezept', 'Ich brauche ein Medikament', 'Ich brauche eine Versicherung', 'Ich brauche einen Termin'] },
      { id: 'q7', type: 'article', prompt: '___ Rezept (рецепт)', answer: 'das', options: ['der', 'die', 'das'] },
      { id: 'q8', type: 'translate', prompt: 'Переведите: «Я простудился»', answer: 'Ich habe eine Erkältung', options: ['Ich habe eine Erkältung', 'Ich habe Grippe', 'Ich bin krank', 'Ich habe Fieber'] },
      { id: 'q9', type: 'article', prompt: '___ Krankenversicherung (страховка)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q10', type: 'translate', prompt: 'Переведите: «Я принимаю лекарства»', answer: 'Ich nehme Medikamente', options: ['Ich nehme Medikamente', 'Ich kaufe Medikamente', 'Ich brauche Medikamente', 'Ich habe Medikamente'] },
    ],
  },
  // РАБОТА
  {
    id: 'pex-work',
    title: 'Работа и собеседование',
    level: 'B1',
    questions: [
      { id: 'q1', type: 'translate', prompt: 'Переведите: «Я ищу работу»', answer: 'Ich suche Arbeit', options: ['Ich suche Arbeit', 'Ich habe Arbeit', 'Ich verliere Arbeit', 'Ich wechsle Arbeit'] },
      { id: 'q2', type: 'article', prompt: '___ Bewerbung (заявка на работу)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q3', type: 'translate', prompt: 'Переведите: «Вот моё резюме»', answer: 'Hier ist mein Lebenslauf', options: ['Hier ist mein Lebenslauf', 'Hier ist mein Anschreiben', 'Hier ist mein Zeugnis', 'Hier ist mein Vertrag'] },
      { id: 'q4', type: 'article', prompt: '___ Lebenslauf (резюме)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q5', type: 'translate', prompt: 'Переведите: «Какая у вас зарплата?»', answer: 'Wie hoch ist Ihr Gehalt?', options: ['Wie hoch ist Ihr Gehalt?', 'Wie viel verdienen Sie?', 'Was ist Ihr Gehalt?', 'Wie ist Ihr Gehalt?'] },
      { id: 'q6', type: 'article', prompt: '___ Gehalt (зарплата)', answer: 'das', options: ['der', 'die', 'das'] },
      { id: 'q7', type: 'translate', prompt: 'Переведите: «Я подписал трудовой договор»', answer: 'Ich habe den Arbeitsvertrag unterschrieben', options: ['Ich habe den Arbeitsvertrag unterschrieben', 'Ich habe den Arbeitsvertrag gelesen', 'Ich habe den Arbeitsvertrag bekommen', 'Ich habe den Arbeitsvertrag abgeschickt'] },
      { id: 'q8', type: 'article', prompt: '___ Kündigung (увольнение)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q9', type: 'translate', prompt: 'Переведите: «У меня три недели отпуска»', answer: 'Ich habe drei Wochen Urlaub', options: ['Ich habe drei Wochen Urlaub', 'Ich habe drei Monate Urlaub', 'Ich habe drei Tage Urlaub', 'Ich habe drei Jahre Urlaub'] },
      { id: 'q10', type: 'article', prompt: '___ Urlaub (отпуск)', answer: 'der', options: ['der', 'die', 'das'] },
    ],
  },
  // ПОКУПКИ
  {
    id: 'pex-shopping',
    title: 'Покупки',
    level: 'A1',
    questions: [
      { id: 'q1', type: 'translate', prompt: 'Переведите: «Сколько стоит?»', answer: 'Wie viel kostet das?', options: ['Wie viel kostet das?', 'Wie hoch ist das?', 'Was kostet das?', 'Wo ist das?'] },
      { id: 'q2', type: 'article', prompt: '___ Supermarkt (супермаркет)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q3', type: 'translate', prompt: 'Переведите: «Один хлеб, пожалуйста»', answer: 'Ein Brot, bitte', options: ['Ein Brot, bitte', 'Eine Brot, bitte', 'Das Brot, bitte', 'Der Brot, bitte'] },
      { id: 'q4', type: 'article', prompt: '___ Kasse (касса)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q5', type: 'translate', prompt: 'Переведите: «Я хочу оплатить»', answer: 'Ich möchte bezahlen', options: ['Ich möchte bezahlen', 'Ich möchte kaufen', 'Ich möchte haben', 'Ich möchte geben'] },
      { id: 'q6', type: 'article', prompt: '___ Rabatt (скидка)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q7', type: 'translate', prompt: 'Переведите: «Какой размер?»', answer: 'Welche Größe?', options: ['Welche Größe?', 'Welche Farbe?', 'Welches Material?', 'Welche Marke?'] },
      { id: 'q8', type: 'translate', prompt: 'Переведите: «Можно вернуть?»', answer: 'Kann ich das umtauschen?', options: ['Kann ich das umtauschen?', 'Kann ich das bezahlen?', 'Kann ich das haben?', 'Kann ich das sehen?'] },
      { id: 'q9', type: 'article', prompt: '___ Angebot (акция, предложение)', answer: 'das', options: ['der', 'die', 'das'] },
      { id: 'q10', type: 'translate', prompt: 'Переведите: «Дайте мне килограмм яблок»', answer: 'Geben Sie mir ein Kilo Äpfel', options: ['Geben Sie mir ein Kilo Äpfel', 'Geben Sie mir ein Kilo Kartoffeln', 'Geben Sie mir ein Kilo Brot', 'Geben Sie mir ein Kilo Käse'] },
    ],
  },
  // ТРАНСПОРТ
  {
    id: 'pex-transport',
    title: 'Транспорт',
    level: 'A1',
    questions: [
      { id: 'q1', type: 'translate', prompt: 'Переведите: «Мне нужен билет»', answer: 'Ich brauche eine Fahrkarte', options: ['Ich brauche eine Fahrkarte', 'Ich brauche einen Bahnhof', 'Ich brauche einen Zug', 'Ich brauche einen Bus'] },
      { id: 'q2', type: 'article', prompt: '___ Fahrkarte (билет)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q3', type: 'article', prompt: '___ Bahnhof (вокзал)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q4', type: 'translate', prompt: 'Переведите: «Поезд опаздывает»', answer: 'Der Zug hat Verspätung', options: ['Der Zug hat Verspätung', 'Der Zug ist voll', 'Der Zug ist leer', 'Der Zug ist schnell'] },
      { id: 'q5', type: 'article', prompt: '___ U-Bahn (метро)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q6', type: 'translate', prompt: 'Переведите: «Где метро?»', answer: 'Wo ist die U-Bahn?', options: ['Wo ist die U-Bahn?', 'Wo ist der Bus?', 'Wo ist der Zug?', 'Wo ist das Fahrrad?'] },
      { id: 'q7', type: 'article', prompt: '___ Fahrrad (велосипед)', answer: 'das', options: ['der', 'die', 'das'] },
      { id: 'q8', type: 'translate', prompt: 'Переведите: «Я еду на велосипеде»', answer: 'Ich fahre mit dem Fahrrad', options: ['Ich fahre mit dem Fahrrad', 'Ich fahre mit dem Auto', 'Ich fahre mit dem Zug', 'Ich fahre mit dem Bus'] },
      { id: 'q9', type: 'article', prompt: '___ Führerschein (водительские права)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q10', type: 'translate', prompt: 'Переведите: «Светофор красный»', answer: 'Die Ampel ist rot', options: ['Die Ampel ist rot', 'Die Ampel ist grün', 'Die Ampel ist gelb', 'Die Ampel ist aus'] },
    ],
  },
  // ГОСУЧРЕЖДЕНИЯ
  {
    id: 'pex-authorities',
    title: 'Государственные учреждения',
    level: 'B1',
    questions: [
      { id: 'q1', type: 'translate', prompt: 'Переведите: «Я должен идти в налоговую»', answer: 'Ich muss zum Finanzamt', options: ['Ich muss zum Finanzamt', 'Ich muss zum Bürgeramt', 'Ich muss zur Polizei', 'Ich muss zum Arbeitsamt'] },
      { id: 'q2', type: 'article', prompt: '___ Finanzamt (налоговая)', answer: 'das', options: ['der', 'die', 'das'] },
      { id: 'q3', type: 'translate', prompt: 'Переведите: «Я зарегистрирован в службе занятости»', answer: 'Ich bin bei der Arbeitsagentur registriert', options: ['Ich bin bei der Arbeitsagentur registriert', 'Ich bin beim Finanzamt registriert', 'Ich bin beim Bürgeramt registriert', 'Ich bin bei der Polizei registriert'] },
      { id: 'q4', type: 'article', prompt: '___ Arbeitsagentur (служба занятости)', answer: 'die', options: ['der', 'die', 'das'] },
      { id: 'q5', type: 'translate', prompt: 'Переведите: «Заполните бланк»', answer: 'Füllen Sie das Formular aus', options: ['Füllen Sie das Formular aus', 'Lesen Sie das Formular', 'Schicken Sie das Formular', 'Bringen Sie das Formular'] },
      { id: 'q6', type: 'article', prompt: '___ Formular (бланк)', answer: 'das', options: ['der', 'die', 'das'] },
      { id: 'q7', type: 'translate', prompt: 'Переведите: «У меня есть документ»', answer: 'Ich habe einen Ausweis', options: ['Ich habe einen Ausweis', 'Ich habe ein Formular', 'Ich habe einen Termin', 'Ich habe eine Unterlage'] },
      { id: 'q8', type: 'article', prompt: '___ Ausweis (документ)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q9', type: 'translate', prompt: 'Переведите: «Ведомство по делам иностранцев»', answer: 'Ausländerbehörde', options: ['Ausländerbehörde', 'Einwohnermeldeamt', 'Finanzamt', 'Arbeitsamt'] },
      { id: 'q10', type: 'translate', prompt: 'Переведите: «Какие документы нужны?»', answer: 'Welche Unterlagen brauche ich?', options: ['Welche Unterlagen brauche ich?', 'Was muss ich tun?', 'Wo muss ich hin?', 'Wann muss ich kommen?'] },
    ],
  },
  // СОСЕДИ
  {
    id: 'pex-neighbors',
    title: 'Соседи и быт',
    level: 'A2',
    questions: [
      { id: 'q1', type: 'translate', prompt: 'Переведите: «Мой сосед дружелюбный»', answer: 'Mein Nachbar ist freundlich', options: ['Mein Nachbar ist freundlich', 'Mein Nachbar ist laut', 'Mein Nachbar ist alt', 'Mein Nachbar ist neu'] },
      { id: 'q2', type: 'article', prompt: '___ Nachbar (сосед)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q3', type: 'translate', prompt: 'Переведите: «Шум слишком громкий»', answer: 'Der Lärm ist zu laut', options: ['Der Lärm ist zu laut', 'Der Lärm ist zu leise', 'Der Lärm ist angenehm', 'Der Lärm ist gut'] },
      { id: 'q4', type: 'article', prompt: '___ Lärm (шум)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q5', type: 'translate', prompt: 'Переведите: «Разделение мусора важно»', answer: 'Mülltrennung ist wichtig', options: ['Mülltrennung ist wichtig', 'Mülltrennung ist teuer', 'Mülltrennung ist schwierig', 'Mülltrennung ist einfach'] },
      { id: 'q6', type: 'article', prompt: '___ Müll (мусор)', answer: 'der', options: ['der', 'die', 'das'] },
      { id: 'q7', type: 'translate', prompt: 'Переведите: «Правила дома»', answer: 'Die Hausordnung', options: ['Die Hausordnung', 'Die Hausaufgabe', 'Die Hausarbeit', 'Das Haus'] },
      { id: 'q8', type: 'article', prompt: '___ Treppenhaus (лестничная клетка)', answer: 'das', options: ['der', 'die', 'das'] },
      { id: 'q9', type: 'translate', prompt: 'Переведите: «Пожалуйста, пользуйтесь домофоном»', answer: 'Bitte die Klingel benutzen', options: ['Bitte die Klingel benutzen', 'Bitte die Tür öffnen', 'Bitte die Fenster schließen', 'Bitte die Musik leiser stellen'] },
      { id: 'q10', type: 'article', prompt: '___ Klingel (домофон)', answer: 'die', options: ['der', 'die', 'das'] },
    ],
  },
  // ТЕЛЕФОН
  {
    id: 'pex-phone',
    title: 'Телефонные разговоры',
    level: 'A2',
    questions: [
      { id: 'q1', type: 'translate', prompt: 'Переведите: «Алло, добрый день»', answer: 'Hallo, guten Tag', options: ['Hallo, guten Tag', 'Hallo, gute Nacht', 'Hallo, auf Wiedersehen', 'Hallo, tschüss'] },
      { id: 'q2', type: 'translate', prompt: 'Переведите: «Можно записаться на приём?»', answer: 'Kann ich einen Termin vereinbaren?', options: ['Kann ich einen Termin vereinbaren?', 'Kann ich jemanden sprechen?', 'Kann ich zurückrufen?', 'Kann ich eine Nachricht hinterlassen?'] },
      { id: 'q3', type: 'translate', prompt: 'Переведите: «Я перезвоню»', answer: 'Ich rufe zurück', options: ['Ich rufe zurück', 'Ich warte', 'Ich komme', 'Ich gehe'] },
      { id: 'q4', type: 'translate', prompt: 'Переведите: «Один момент, пожалуйста»', answer: 'Einen Moment, bitte', options: ['Einen Moment, bitte', 'Einen Schritt, bitte', 'Einen Blick, bitte', 'Einen Wunsch, bitte'] },
      { id: 'q5', type: 'translate', prompt: 'Переведите: «Кто говорит?»', answer: 'Wer spricht denn?', options: ['Wer spricht denn?', 'Wer ist da?', 'Wer ruft an?', 'Wer fragt?'] },
      { id: 'q6', type: 'translate', prompt: 'Переведите: «Я могу оставить сообщение?»', answer: 'Kann ich eine Nachricht hinterlassen?', options: ['Kann ich eine Nachricht hinterlassen?', 'Kann ich eine Nachricht schreiben?', 'Kann ich eine Nachricht hören?', 'Kann ich eine Nachricht senden?'] },
      { id: 'q7', type: 'translate', prompt: 'Переведите: «Соедините меня с...»', answer: 'Verbinden Sie mich mit...', options: ['Verbinden Sie mich mit...', 'Rufen Sie mich an...', 'Sagen Sie mir...', 'Schicken Sie mir...'] },
      { id: 'q8', type: 'translate', prompt: 'Переведите: «Я вас не слышу»', answer: 'Ich kann Sie nicht hören', options: ['Ich kann Sie nicht hören', 'Ich kann Sie nicht sehen', 'Ich kann Sie nicht verstehen', 'Ich kann Sie nicht finden'] },
    ],
  },
]

export function getPracticalExerciseById(id) {
  return practicalExercises.find(e => e.id === id)
}

export function getRandomPracticalExercises(count = 10) {
  const all = practicalExercises.flatMap(ex =>
    ex.questions.map(q => ({ ...q, exerciseId: ex.id, exerciseTitle: ex.title }))
  )
  const shuffled = [...all].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
