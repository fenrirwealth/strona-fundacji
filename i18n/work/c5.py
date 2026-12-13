import json
T = {
 'Prezenty dla dzieci z domu dziecka w programie Pierwsza Gwiazdka: poproś o aktualną listę potrzeb, przygotuj i przekaż paczkę. Świąteczny wolontariat pracowniczy Fundacji.': (
  "Gifts for children from children's homes in the Pierwsza Gwiazdka programme: ask for the current needs list, prepare and hand over a package. The Foundation's Christmas employee volunteering.",
  "Geschenke für Kinder aus Kinderheimen im Programm Pierwsza Gwiazdka: aktuelle Bedarfsliste anfordern, Paket vorbereiten und übergeben. Weihnachtliches Corporate Volunteering der Stiftung."),
 'Poproś o aktualną listę potrzeb': ('Ask for the current needs list', 'Fordern Sie die aktuelle Bedarfsliste an'),
 'Napisz lub zadzwoń pod numer 570 747 779. Wskażemy dziecko lub rodzinę i przekażemy listę z wiekiem, rozmiarami i zainteresowaniami — bez danych, po których można rozpoznać dziecko.': (
  'Write or call +48 570 747 779. We will point you to a child or family and send a list with age, sizes and interests — without details that could identify the child.',
  'Schreiben Sie oder rufen Sie +48 570 747 779 an. Wir nennen Ihnen ein Kind oder eine Familie und schicken eine Liste mit Alter, Größen und Interessen — ohne Daten, durch die man das Kind erkennen könnte.'),
 'Kupuj według listy': ('Shop from the list', 'Kaufen Sie nach der Liste'),
 'Wybieraj nowe rzeczy dopasowane do wieku i rozmiaru. Jeśli czegoś nie ma w sklepie albo w liście brakuje szczegółu, zapytaj o zamiennik przed zakupem.': (
  "Choose new items that match the age and size. If something isn't in stock or a detail is missing from the list, ask about a replacement before buying.",
  'Wählen Sie neue Sachen passend zu Alter und Größe. Wenn etwas nicht erhältlich ist oder auf der Liste ein Detail fehlt, fragen Sie vor dem Kauf nach einem Ersatz.'),
 'Zapakuj i opisz paczkę': ('Wrap and label the package', 'Verpacken und beschriften Sie das Paket'),
 'Na kartonie umieść oznaczenie z listy, a nie imię i nazwisko dziecka. Kilka kartonów dla jednego dziecka ponumeruj: 1 z 2, 2 z 2.': (
  "Put the code from the list on the box, not the child's name. Number several boxes for one child: 1 of 2, 2 of 2.",
  'Schreiben Sie die Kennung aus der Liste auf den Karton, nicht den Namen des Kindes. Mehrere Kartons für ein Kind nummerieren Sie: 1 von 2, 2 von 2.'),
 'Przekaż paczkę': ('Hand over the package', 'Übergeben Sie das Paket'),
 'Termin i miejsce przekazania ustalamy z Tobą. Nie wysyłaj paczki bez potwierdzenia — przed wysyłką podamy dane odbiorcy.': (
  "We agree the date and place of handover with you. Don't send a package without confirmation — we will give you the recipient details before shipping.",
  'Termin und Ort der Übergabe vereinbaren wir mit Ihnen. Schicken Sie kein Paket ohne Bestätigung — vor dem Versand nennen wir die Empfängerdaten.'),
 'Jak przygotować prezent dla dziecka z domu dziecka?': ("How do I prepare a gift for a child from a children's home?", 'Wie bereite ich ein Geschenk für ein Kind aus einem Kinderheim vor?'),
 'Najpierw poproś Fundację o aktualną listę potrzeb. Kup nowe rzeczy według wieku, rozmiaru i zainteresowań z listy, zapakuj je i opisz karton oznaczeniem z listy, a termin i miejsce przekazania uzgodnij z Fundacją. Pojedynczy prezent możesz też przygotować w akcji Listy do Świętego Mikołaja.': (
  'First ask the Foundation for the current needs list. Buy new items according to the age, size and interests on the list, wrap them and label the box with the code from the list, and agree the date and place of handover with the Foundation. You can also prepare a single gift in the Letters to Santa campaign.',
  'Fordern Sie zuerst bei der Stiftung die aktuelle Bedarfsliste an. Kaufen Sie neue Sachen nach Alter, Größe und Interessen laut Liste, verpacken Sie sie, beschriften Sie den Karton mit der Kennung aus der Liste und vereinbaren Sie Termin und Ort der Übergabe mit der Stiftung. Ein einzelnes Geschenk können Sie auch in der Aktion Briefe an den Weihnachtsmann vorbereiten.'),
 'Prezenty dla dzieci z domu dziecka': ("Gifts for children from children's homes", 'Geschenke für Kinder aus Kinderheimen'),
 'Jak przygotować prezent dla dziecka?': ('How to prepare a gift for a child?', 'Wie bereitet man ein Geschenk für ein Kind vor?'),
 'Stan akcji · grudzień 2026': ('Campaign status · December 2026', 'Stand der Aktion · Dezember 2026'),
 'Edycja świąteczna trwa.': ('The Christmas edition is running.', 'Die Weihnachtsausgabe läuft.'),
 'Przed zakupami napisz do nas — potwierdzimy, czy zdążymy przekazać prezent przed Świętami. Zgłoszenia po Świętach kierujemy do działań prowadzonych w ciągu roku.': (
  "Write to us before shopping — we will confirm whether we can deliver the gift before Christmas. Offers received after Christmas go to our activities during the year.",
  'Schreiben Sie uns vor dem Einkauf — wir bestätigen, ob wir das Geschenk noch vor Weihnachten übergeben können. Meldungen nach Weihnachten leiten wir an unsere Aktivitäten im Laufe des Jahres weiter.'),
 'Chcesz przygotować jeden prezent dla jednego dziecka? Wybierz list w akcji': ('Want to prepare one gift for one child? Choose a letter in the campaign', 'Möchten Sie ein Geschenk für ein Kind vorbereiten? Wählen Sie einen Brief in der Aktion'),
 '. Więcej wskazówek:': ('. More tips:', '. Weitere Tipps:'),
 'prezent z listu': ('a gift from a letter', 'Geschenk nach einem Brief'),
 'co włożyć do paczki': ('what to put in a package', 'was ins Paket gehört'),
 'W skrócie': ('In short', 'Kurz gesagt'),
}
en = json.load(open('i18n/en.json')); de = json.load(open('i18n/de.json'))
for k,(e,d) in T.items(): en[k]=e; de[k]=d
json.dump(en, open('i18n/en.json','w'), ensure_ascii=False, indent=0, sort_keys=True)
json.dump(de, open('i18n/de.json','w'), ensure_ascii=False, indent=0, sort_keys=True)
print(len(en))
