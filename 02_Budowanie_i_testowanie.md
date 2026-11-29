Zbudujcie stronę na podstawie własnego briefu i makiety. Korzystajcie z AI etapami: po każdej zmianie sprawdźcie rezultat i
zdecydujcie, co wymaga poprawy.
Czas: 90 minut. Rezultat: opublikowany LP z działającym formularzem demonstracyjnym, przygotowany do pomiaru.
Potrzebujecie briefu i makiety ze spotkania 1, edytora kodu, AI oraz możliwości publikacji własnych skryptów. Pracujcie na
HTML, CSS i JavaScript. Framework nie jest wymagany.
Utwórzcie katalog:
strona/
index.html
style.css
script.js
assets/
HTML opisuje strukturę i treść, CSS wygląd, a JavaScript zachowanie. Otwórzcie stronę przez serwer lokalny, np.
rozszerzenie Live Server w VS Code. Docelowy pomiar i zgody będziecie sprawdzać na opublikowanym adresie HTTPS.
Zapiszcie wymagania dla AI: język polski, widok mobilny, jeden cel, formularz demonstracyjny, brak frameworków, osobne
pliki i zachowanie identyfikatorów elementów.
Zbuduj semantyczną strukturę HTML według poniższej makiety i treści. Zachowaj kolejność sekcji. Dodaj etykiety
formularza, logiczne nagłówki i CTA prowadzące do formularza. Nie dodawaj nowych obietnic, opinii ani statystyk. Nie
instaluj jeszcze analityki. Specyfikacja: [wklej].
Otwórzcie efekt w przeglądarce. Porównajcie każdą sekcję z makietą. Jeśli AI coś dopisało, zdecydujcie, czy jest to
potrzebne i prawdziwe.
Zlećcie przygotowanie CSS. Określcie czytelność tekstu, odstępy, hierarchię elementów i sposób ułożenia sekcji na
telefonie. Sprawdźcie stronę co najmniej przy szerokości około 390 px i 1366 px. Są to punkty testowe, a nie lista
wszystkich obsługiwanych urządzeń.
Formularz powinien zawierać 2–3 sensowne pola. Dla demonstracji mogą to być fikcyjny e-mail, wybór terminu i temat
zainteresowania. Każde pole ma mieć widoczną etykietę. Pole wymagane musi być oznaczone.
Zlećcie AI implementację następującego zachowania:

1. Niepoprawne dane powodują czytelny komunikat i nie wywołują sukcesu.
2. Poprawne dane powodują komunikat „Demonstracja zakończona — dane nie zostały wysłane”.
3. Nie ma żądania do serwera ani dodawania treści pól do adresu URL.
4. Powtórne kliknięcie po sukcesie nie tworzy drugiego sukcesu w tym samym wyświetleniu strony; przycisk zostaje
   zablokowany.
   Gdy użytkownik naprawdę wysyła formularz na serwer, zdarzenie sukcesu powinno wynikać z potwierdzenia serwera. W
   tym projekcie przyjmujemy jawnie opisaną symulację.
   Ustalcie trwałe identyfikatory. Tekst przycisku i jego wygląd mogą się zmieniać, a identyfikatory pozostają stałe.
   Element Przykład
   Sekcja oferty id="oferta"
   Formularz id="lead-form"
   CTA w hero id="cta-hero", data-cta-location="hero"
   CTA przy ofercie id="cta-oferta", data-cta-location="oferta"
   Dodajcie z AI sygnały do lokalnej warstwy danych dataLayer. Sama tablica nie wysyła danych do Google ani Meta;
   posłuży jako wejście dla GTM.
   Sygnał w dataLayer Kiedy Parametry
   cta_click Raz na rzeczywiste kliknięcie CTA cta_location
   form_start Pierwsza zmiana wartości pola w tym wyświetleniu strony form_id
   lead_success Poprawny demonstracyjny sukces, najwyżej raz na wyświetlenie strony form_id
   Przykład sygnału sukcesu do umieszczenia wewnątrz obsługi potwierdzonego sukcesu:
   window.dataLayer = window.dataLayer || [];
   window.dataLayer.push({
   event: 'lead_success',
   form_id: 'lead-form'
   });
   Nie wklejajcie go na końcu pliku jako kodu wykonywanego od razu po wejściu na stronę. Nie dodawajcie wartości pól do
   tego obiektu. Zlećcie AI wyjaśnienie, w którym miejscu kodu następuje walidacja, a w którym wysłanie sygnału.
   W narzędziach przeglądarki sprawdźcie zawartość window.dataLayer po kolejnych działaniach. Na razie potwierdzacie
   poprawność sygnałów lokalnych; odbiór w GA4 sprawdzicie na spotkaniu 3.
   Przekażcie stronie testerowi bez opowiadania, jak działa. Podajcie zadanie: „Sprawdź, czy oferta jest dla Ciebie, i zgłoś
   demonstracyjne zainteresowanie, używając danych fikcyjnych”.
   Test Oczekiwany wynik Wynik i uwaga
   Zrozumienie oferty Tester potrafi nazwać ofertę i główną akcję …
   CTA w hero i przy ofercie Oba prowadzą do formularza, lokalizacje są rozróżnialne …
   Pusty lub błędny formularz Informacja o błędzie; brak lead_success …
   Poprawny formularz Komunikat demonstracyjnego sukcesu; jeden lead_success …
   Podwójne kliknięcie Najwyżej jeden sukces …
   Telefon Brak poziomego przewijania, czytelny tekst, dostępne CTA …
   Klawiatura Widoczny fokus, dostępne pola i przycisk wysłania …
   Zapiszcie dwie obserwacje bez interpretacji, a następnie hipotezę dotyczącą jednej z nich. „Tester trzy razy kliknął zdjęcie”
   jest obserwacją; „zdjęcie wygląda jak przycisk” jest hipotezą.
   Wybierzcie problem i zlećcie ograniczoną zmianę:
   Przy szerokości 390 px CTA wychodzi poza ekran. Popraw tylko układ sekcji hero. Zachowaj treści, identyfikatory i
   sygnały dataLayer. Wyjaśnij zmianę oraz podaj kroki testu. Poniżej aktualny kod: [wklej].
   Po zmianie sprawdźcie rozwiązany problem oraz działanie formularza i sygnałów. Zachowajcie wersję sprzed poprawki, np.
   kopię katalogu lub commit w Git.
   Opublikujcie pliki w wybranym hostingu, np. usłudze statycznych stron albo przestrzeni uczelnianej. Użyjcie ścieżki
   pozwalającej wgrać HTML, CSS i JS. Sprawdźcie publiczny adres w innej przeglądarce. Szczegóły publikacji zależą od
   hostingu; w przypadku GitHub Pages skorzystajcie z instrukcji konfiguracji źródła publikacji.
   Nie umieszczajcie w publicznym repozytorium danych logowania. W przypadku strony w podkatalogu sprawdźcie względne
   ścieżki do CSS, JS i obrazów.
   Utwórzcie usługę GA4 ze strumieniem web i kontener GTM typu Web. Przygotujcie identyfikatory G-… i GTM-…, ale nie
   instalujcie GA4 jednocześnie przez GTM i osobny skrypt na stronie.
   Przygotujcie CMP dla publicznej domeny LP. W instrukcji kolejnego spotkania używany jest Cookiebot: konto i konfiguracja
   domeny powinny być gotowe przed zajęciami. Rozpocznijcie również sprawdzanie dostępów do Meta, aby problem z
   uprawnieniami nie pojawił się dopiero na spotkaniu 4.
   Spotkanie 2 Budowa i testowanie landing
   page
   1 Przygotuj pliki i poznaj ich role — 10 minut
   2 Buduj i sprawdzaj etapami — 35 minut
   Struktura i treść
   Wygląd i układ
   Formularz i zachowanie
   Przygotowanie do analityki
   3 Wykonaj test z drugą parą — 20 minut
   4 Popraw stronę i opublikuj — 25 minut
   Co zapisać po spotkaniu
   Publiczny adres LP i kopię plików.
   Zrzut widoku telefonu i komputera.
   Wyniki testów, w tym brak sukcesu po błędzie i brak podwójnego sukcesu.
   Drugi wpis do dziennika AI: problem, polecenie, zmiana i weryfikacja.
   Przykład poprawnego sygnału lead_success z dataLayer.
   Przygotowanie do spotkania 3
