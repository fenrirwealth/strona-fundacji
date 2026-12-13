export type Topic = {slug:string; shortTitle:string; description:string; contactTopic:string; action:string; label:string; title:string; lead:string; answers:[string,string][]; links:[string,string][]};
export const topics: Topic[] = [
{
 shortTitle:'Gdzie oddać zabawki i ubrania w Warszawie?', description:'Zanim spakujesz rzeczy dla dzieci, sprawdź, jak opisać ich stan, podać rozmiary i uzgodnić miejsce przekazania w Warszawie.',
 contactTopic:'biezace-potrzeby', action:'Uzgodnij przekazanie rzeczy',
 slug:'przekazanie-rzeczy', label:'Dary rzeczowe', title:'Gdzie oddać zabawki i ubrania dla dzieci w Warszawie?',
 lead:'Zadzwoń do Fundacji Lepszy Dom Lepsze Jutro pod numer 570 747 779. Opisz rzeczy i ustal miejsce przekazania. Adres rejestrowy Fundacji nie jest potwierdzeniem dyżuru ani odbioru paczek.',
 answers:[
 ['Czy w Warszawie można oddać rzeczy bez umawiania się?', 'Najpierw uzgodnij przekazanie z Fundacją Lepszy Dom Lepsze Jutro. Podaj dzielnicę, liczbę kartonów i proponowany termin. Zanim wyruszysz, poczekaj na potwierdzenie miejsca.'],
 ['Jak zgłosić dary, jeśli nie mam transportu?', 'Napisz na przykład „Mam na Woli dwa kartony książek dla dzieci w wieku 7–9 lat. Mogę przekazać je w sobotę rano, ale nie mam samochodu. Czy te książki są teraz potrzebne i czy możemy ustalić transport?”. Na tym etapie wystarczy dzielnica.'],
 ['Mam używane zabawki. Od czego zacząć?', 'Sprawdź, czy gra ma instrukcję i wszystkie elementy. Przygotuj krótką listę z opisem stanu i zapytaj, czy odbiorca przyjmuje używane rzeczy. Zaczekaj z pakowaniem na odpowiedź.'],
 ['Jak zapytać o ubrania?', 'Zamiast „mam worek ubrań” napisz „mam dwie kurtki zimowe w rozmiarze 140 i trzy bluzy 146, wszystkie po jednym sezonie”. Podaj też dzielnicę, z której możesz je przywieźć.'],
 ['Co napisać na kartonie?', 'Na dwóch bokach umieść kategorię, rozmiar i liczbę sztuk. Przykład — „Bluzy 146, 3 szt.”. Jeśli masz kilka paczek, ponumeruj je i zachowaj spis zawartości.'],
 ['Czy mogę wysłać paczkę kurierem?', 'Najpierw potwierdź adres, godziny odbioru i osobę kontaktową. Przed nadaniem podaj liczbę paczek i ich przybliżony rozmiar. Przekaż numer przesyłki osobie odbierającej.'],
 ['Co zrobić, jeśli rzeczy nie są teraz potrzebne?', 'Zapytaj, czy warto zgłosić się ponownie w innym terminie. Jeżeli nie możesz przechować darów, sprawdź zasady lokalnego punktu wymiany i potwierdź, co przyjmuje.']
 ], links:[['/domy-dziecka-warszawa','Pomoc domom dziecka'],['/aktualnosci/czego-potrzebuja-domy-dziecka','Potrzeby w ciągu roku'],['/aktualnosci/paczka-dla-domu-dziecka','Pakowanie paczki']]
},
{
 shortTitle:'Wolontariat w Warszawie po pracy', description:'Masz dwie godziny po pracy? Sprawdź, jak zgłosić się do jednorazowego wolontariatu w Warszawie, także bez samochodu.',
 contactTopic:'wolontariat', action:'Zgłoś się do wolontariatu',
 slug:'pierwszy-wolontariat',label:'Wolontariat',title:'Wolontariat w Warszawie. Jak pomóc dzieciom po pracy?',
 lead:'W Warszawie możesz zgłosić się do jednorazowej pomocy przy sortowaniu, pakowaniu lub transporcie darów. Konkretne zadanie i termin potwierdź z koordynatorem Fundacji.',
 answers:[
 ['Co napisać w zgłoszeniu na jednorazowy wolontariat w Warszawie?', '„Dzień dobry, w środę między 17 a 20 mogę pomóc przy pakowaniu darów. Dojeżdżam komunikacją miejską z Pragi. Czy w tym terminie potrzebują Państwo wsparcia? Proszę o informację, gdzie się spotykamy i co zabrać”. Dopasuj dzień i godziny do swoich możliwości.'],
 ['Jak zaplanować dwie godziny po pracy?', 'Podaj dokładny przedział godzin i czas potrzebny na dojazd. Zapytaj o zadanie, które da się zakończyć podczas jednej zmiany, na przykład opisanie przygotowanych kartonów.'],
 ['Czy przydam się bez samochodu?', 'Zaproponuj przygotowanie etykiet, policzenie darów lub sprawdzenie listy. Przed wyjściem potwierdź adres i zapytaj, którym wejściem dotrzesz do miejsca pracy.'],
 ['Jak zgłosić pomoc zdalną?', 'Opisz konkretny rezultat, na przykład „do piątku przygotuję plakat A4 i wersję do firmowego komunikatora”. Poproś o zatwierdzony tekst i termin akceptacji.'],
 ['Co ustalić przed pierwszą zmianą?', 'Zapisz imię koordynatora i sposób kontaktu. Zapytaj, czy będziesz przenosić kartony i czy na miejscu są materiały do pakowania. Uprzedź, jeśli potrzebujesz lżejszego zadania.'],
 ['Jak przekazać niedokończoną pracę?', 'Oddziel sprawdzone paczki od tych, w których czegoś brakuje. Zostaw krótką informację, na przykład „kartony 1–4 gotowe, w piątym brakuje dwóch zeszytów”.']
 ],links:[['/wolontariat','Zgłoszenie do Fundacji'],['/aktualnosci/wolontariat-jak-sie-zglosic','Przykład wiadomości'],['/aktualnosci/jak-pomoc-domowi-dziecka','Pomoc przez cały rok']]
},
{
 shortTitle:'Jak zorganizować zbiórkę w firmie?', description:'Zaplanuj zbiórkę dla dzieci w pracy. Podziel zadania, przygotuj listę potrzeb i ustal z Fundacją termin przekazania darów.',
 contactTopic:'wspolpraca-firmy', action:'Zaplanuj akcję z Fundacją',
 slug:'zbiorka-w-zespole',label:'Firmy',title:'Jak podzielić zadania przy zbiórce pracowniczej?',
 lead:'Wyznacz osobę do kontaktu z Fundacją, opiekuna listy i osobę odpowiedzialną za transport. Przed ogłoszeniem zbiórki uzgodnij potrzeby, termin i miejsce przekazania.',
 answers:[
 ['Jak uniknąć kupowania tych samych rzeczy?', 'Rozpisz każdą potrzebną sztukę osobno. Przy pięciu plecakach utwórz pięć pozycji. Wystarczą trzy oznaczenia — wolne, zarezerwowane i dostarczone.'],
 ['Jak zaangażować osoby pracujące zdalnie?', 'Zaproponuj przygotowanie ogłoszenia lub aktualizowanie listy. Jeśli dopuszczacie wysyłkę do biura, wcześniej ustalcie z recepcją oznaczenie przesyłek i termin odbioru.'],
 ['Jak przypomnieć o akcji bez nacisku?', 'Wyślij jedną informację o brakujących rzeczach, miejscu i terminie. Dopisz, że udział jest dobrowolny. Pomiń nazwiska uczestników i wysokość wydatków.'],
 ['Co zrobić z niezrealizowaną rezerwacją?', 'Przed końcem zbiórki zapytaj osobę zgłaszającą, czy nadal może dostarczyć rzecz. Jeśli nie, zwolnij pozycję i poinformuj koordynatora o możliwym braku.'],
 ['Co ująć w podsumowaniu?', 'Oddziel rzeczy zadeklarowane od przekazanych. Podaj datę, rodzaj i liczbę przekazanych darów, a po uzgodnieniu z partnerem dodaj odnośnik do relacji.']
 ],links:[['/dla-firm#generator','Przygotuj plakat i wiadomość'],['/aktualnosci/jak-zorganizowac-zbiorke-w-firmie','Plan zbiórki'],['/aktualnosci/swiateczna-akcja-charytatywna-w-firmie','Dobrowolny udział']]
},
{
 shortTitle:'Jak sprawdzić fundację?', description:'Porównaj nazwę, KRS i NIP organizacji, sprawdź relacje z akcji i potwierdź ogłoszenie o zbiórce przed przekazaniem darowizny.',
 contactTopic:'dokumenty', action:'Zapytaj o dokumenty Fundacji',
 slug:'sprawdzenie-fundacji',label:'Darczyńcy',title:'Jak sprawdzić fundację przed przekazaniem darowizny?',
 lead:'Porównaj pełną nazwę i numer KRS z danymi rejestrowymi. Fundacja Lepszy Dom Lepsze Jutro z Warszawy ma numer KRS 0000971976 i NIP 5273002294.',
 answers:[
 ['Jak rozróżnić organizacje o podobnych nazwach?', 'Wyszukaj numer KRS w wyszukiwarce Ministerstwa Sprawiedliwości. Porównaj nazwę, miejscowość i NIP. Sam fragment nazwy „Lepsze Jutro” może prowadzić do różnych organizacji.'],
 ['Gdzie znaleźć informacje o działaniach?', 'W archiwum wybierz konkretną akcję. Sprawdź datę, opis przekazanej pomocy i nazwę partnera. Jeśli potrzebujesz potwierdzenia, zapytaj Fundację o tę akcję.'],
 ['Jak sprawdzić ogłoszenie o zbiórce?', 'Wejdź samodzielnie na oficjalną stronę organizacji. Skorzystaj z podanego tam kontaktu i zapytaj o nazwę akcji, jej termin oraz sposób przekazania darów.'],
 ['O co zapytać przed większą darowizną rzeczową?', 'Ustal liczbę sztuk, sposób dostawy, możliwość przechowania oraz formę potwierdzenia odbioru. Podaj też wymiary zapakowanych rzeczy.'],
 ['Jak poprosić o podsumowanie pomocy?', 'Podaj nazwę akcji i przybliżoną datę przekazania rzeczy. Poproś o zbiorczą informację o ich wykorzystaniu. Zrezygnuj z prośby o zdjęcia lub dane dzieci.']
 ],links:[['https://wyszukiwarka-krs.ms.gov.pl/','Wyszukiwarka KRS'],['/przejrzystosc','Dane rejestrowe'],['/darowizna','Darowizna'],['/archiwum','Relacje z działań']]
},
{
 shortTitle:'Jak wesprzeć rodzinę zastępczą?', description:'Sprawdź, jak uzgodnić potrzebny zakup i przekazać pomoc rzeczową rodzinie zastępczej z poszanowaniem prywatności dziecka.',
 contactTopic:'biezace-potrzeby', action:'Zapytaj o potrzeby rodziny',
 slug:'pomoc-rodzinie-zastepczej',label:'Rodziny zastępcze',title:'Jak przygotować pomoc rzeczową dla rodziny zastępczej?',
 lead:'Zacznij od uzgodnienia z koordynatorem jednej konkretnej potrzeby. Do zakupu butów wystarczy rozmiar i opis obuwia. Dane dziecka i historia rodziny mogą pozostać prywatne.',
 answers:[
 ['Jak przekazać propozycję pomocy?', 'Opisz, co możesz zapewnić i do kiedy. Przykładowo „w tym tygodniu mogę kupić dwa komplety pościeli, proszę o wymiary kołder i poduszek”. Poczekaj na potwierdzenie.'],
 ['Co sprawdzić przed zakupem wyposażenia?', 'Zapytaj o dostępne miejsce, wymiary i sposób wniesienia. Przy biurku znaczenie ma również to, czy potrzebne jest krzesło i kto złoży mebel.'],
 ['Jak przygotować wyprawkę szkolną?', 'Poproś o listę ze specyfikacją. Ustal format zeszytów, rodzaj liniatury i liczbę sztuk. Zaznacz, które pozycje możesz skompletować.'],
 ['Jak ułatwić wymianę nietrafionego rozmiaru?', 'Przed zakupem sprawdź zasady wymiany u sprzedawcy. Zachowaj metki i uzgodnij z koordynatorem, kto w razie potrzeby zajmie się wymianą.'],
 ['Jak pomagać regularnie?', 'Zaproponuj kontakt przed początkiem semestru lub kolejnym sezonem. Ustal, kto potwierdzi aktualne potrzeby, zanim ponownie kupisz te same rzeczy.']
 ],links:[['/aktualnosci/jak-zostac-rodzina-zastepcza','Jak zostać rodziną zastępczą'],['/aktualnosci/rodzina-zastepcza-zawodowa','Rodzina zastępcza zawodowa'],['/aktualnosci/swiadczenia-i-przywileje-rodziny-zastepczej','Wsparcie rodzin']]
},
{
 shortTitle:'Prezent z listu do Mikołaja', description:'Od rezerwacji listu do przekazania paczki. Sprawdź, jak przygotować prezent dla dziecka i co ustalić z koordynatorem akcji.',
 contactTopic:'paczka-swiateczna', action:'Zapytaj o prezent z listu',
 slug:'prezent-z-listu',label:'Listy do Mikołaja',title:'Jak przygotować prezent z listu do Mikołaja?',
 lead:'Sprawdź dostępność listów w portalu Fundacji. Po rezerwacji zapisz oznaczenie listu, termin i instrukcję przekazania prezentu. Przed zakupami wyjaśnij wątpliwości z koordynatorem.',
 answers:[
 ['Co zrobić, jeśli w liście brakuje rozmiaru?', 'Przekaż oznaczenie listu koordynatorowi i zapytaj o brakujący szczegół. Wstrzymaj zakup do czasu potwierdzenia rozmiaru.'],
 ['Czy można przygotować prezent wspólnie?', 'Ustalcie, kto odpowiada za rezerwację i kontakt z Fundacją. Podzielcie się zakupami według jednej listy, a przed pakowaniem sprawdźcie kompletność prezentu.'],
 ['Co zrobić, jeśli wymarzona rzecz jest niedostępna?', 'Zbierz dwie dostępne propozycje i podaj różnice oraz terminy dostawy. Uzgodnij zamiennik, zanim go zamówisz.'],
 ['Jak oznaczyć kilka paczek do jednego listu?', 'Zastosuj instrukcję z portalu. Jeśli prezent zajmuje kilka kartonów, ustal z organizatorem wspólne oznaczenie oraz numerację części, na przykład 1 z 2 i 2 z 2.'],
 ['Jak pokazać akcję w firmie?', 'Zrób zdjęcie zapakowanych prezentów bez widocznych etykiet. W podziękowaniu opisz pracę zespołu. Pomiń skany listów i informacje pozwalające rozpoznać dzieci.']
 ],links:[['/listy-do-swietego-mikolaja','Zasady akcji'],['/aktualnosci/listy-do-mikolaja-dzieci-z-domu-dziecka','Rezerwacja listu'],['/pierwsza-gwiazdka','Program dla firm'],['/aktualnosci/oterra-listy-do-mikolaja','Przykład zespołu Oterra']]
}
];

export function bindWords(value:string){
  return value.replace(/(^|\s)([aiouwz]) /gi,'$1$2\u00a0');
}
