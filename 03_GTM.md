Połączcie zachowania na własnym LP z danymi w GA4. Sprawdzajcie osobno trzy rzeczy: powstanie sygnału na stronie,
uruchomienie właściwego taga w GTM i odbiór zdarzenia w GA4.
Czas: 90 minut. Rezultat: działający pomiar, dowody testów i przygotowany lejek. Odczyt danych raportowych
dokończycie pomiędzy spotkaniami.
Przed zajęciami musicie mieć opublikowany LP, sygnały dataLayer ze spotkania 2, usługę GA4, kontener GTM i
skonfigurowaną domenę w CMP. Poniższa ścieżka zgód wykorzystuje Cookiebot. Nazwy menu mogą różnić się zależnie
od języka interfejsu.
W GTM otwórzcie instrukcję instalacji swojego kontenera web. Wklejcie otrzymany fragment skryptu do head, a
fragment noscript zgodnie z instrukcją na początku body. Opublikujcie stronę. Nie nadpisujcie istniejącej tablicy
dataLayer pustą tablicą.
Uruchomcie Preview / Podgląd dla publicznego adresu LP. Sprawdźcie, czy Tag Assistant wykrywa właściwy kontener
GTM-…. Instrukcja instalacji GTM

1. Dodajcie szablon Cookiebot CMP z galerii GTM. W nowym tagu wpiszcie Domain Group ID ze swojego konta.
2. Ustawcie regułę Consent Initialization – All Pages.
3. Włączcie Google Consent Mode. Dla ustawienia globalnego wybierzcie domyślne denied dla
   analytics_storage, ad_storage, ad_user_data i ad_personalization.
4. W banerze zapewnijcie odmowę, akceptację oraz wybór kategorii. Statystyka odpowiada analityce, a marketing
   celom reklamowym.
5. Włączcie Consent Overview w ustawieniach kontenera.
   Sprawdźcie, czy CMP obejmuje dokładnie domenę używaną do testów. Nie instalujcie go jednocześnie przez GTM i
   drugi niezależny skrypt. Wdrożenie Cookiebot w GTM
   Utwórzcie regułę Custom Event / Zdarzenie niestandardowe o nazwie zdarzenia cookie_consent_update.
   Nazwijcie ją CE – consent update. Będzie uruchamiała tag podstawowy po ustaleniu zgód. Zablokowany tag na
   All Pages nie jest automatycznie ponownie uruchamiany po akceptacji. Podstawowy wariant zgód
   Dodajcie na stronie przycisk „Ustawienia prywatności” wywołujący Cookiebot.renew(). Zmiana decyzji ma być
   dostępna również po zamknięciu banera. Zlećcie AI obsługę cofnięcia kategorii: po zapisaniu nowej decyzji CMP strona
   ma się przeładować, aby wcześniej załadowane biblioteki nie działały dalej. Użyjcie zdarzenia
   CookiebotOnConsentReady, porównując poprzedni i nowy stan; przeładowanie wykonujcie tylko po cofnięciu
   wcześniej udzielonej kategorii, bez pętli odświeżania. Na spotkaniu 4 sprawdzicie ten mechanizm także z Meta i Clarity.
   API i zdarzenia Cookiebot
   W Tag Assistant sprawdźcie stany przed decyzją, po odmowie i po zgodzie tylko na analitykę. Oczekiwany wynik w
   ostatnim przypadku: analytics_storage = granted, trzy wymienione stany reklamowe pozostają denied.
   Spotkanie 3 GTM i GA4 oraz weryfikacja
   pomiaru
   1 Zainstaluj GTM i skonfiguruj zgody — 20 minut
   Instalacja kontenera
   Baner i stany zgody
6. Nazwijcie tag GA4 – Google tag. Po zgodzie na analitykę sprawdźcie automatyczny page_view.
7. Utwórzcie zmienną stałą CONST – GA4 ID zawierającą identyfikator G-….
8. Utwórzcie tag typu Google tag i podajcie tę zmienną jako Tag ID.
9. Ustawcie regułę CE – consent update oraz uruchamianie raz na stronę.
10. W Advanced Settings → Consent Settings → Require additional consent dodajcie analytics_storage.
    Nie twórzcie drugiego taga wysyłającego page_view. Nie wklejajcie dodatkowego skryptu GA4 bezpośrednio do LP.
    W GA4 wejdźcie w ustawienia strumienia web i pomiaru zaawansowanego. Wyłączcie automatyczny pomiar
    interakcji z formularzem, ponieważ implementujecie własny form_start oraz potwierdzenie sukcesu. Automatyczny
    scroll przy 90% nie zastępuje pomiaru widoczności sekcji. Pomiar zaawansowany GA4
    Dodajcie zmienne typu Data Layer Variable, wersja 2:
    Nazwa zmiennej GTM Data Layer Variable Name
    DLV – cta_location cta_location
    DLV – form_id form_id
    Dla każdego wiersza poniżej utwórzcie osobną regułę Custom Event i tag Google Analytics GA4 Event. W tagu
    wskażcie identyfikator G-…. Nazwa sygnału strony i nazwa zdarzenia wysyłanego do GA4 mogą być różne.
    Zdarzenie w regule GTM Zdarzenie wysyłane do GA4 Parametr i wartość
    cta_click cta_click cta_location = {{DLV – cta_location}}
    form_start form_start form_id = {{DLV – form_id}}
    lead_success generate_lead form_id = {{DLV – form_id}}
    Każdy z tych tagów ma dodatkowo wymagać analytics_storage. Pozostawcie zdarzenia kliknięć uruchamiane raz
    na zdarzenie, aby kolejne prawdziwe kliknięcia mogły zostać zmierzone. Brak powtórzeń sukcesu zapewnia logika
    formularza.
    Utwórzcie regułę Element Visibility / Widoczność elementu:
    2 Uruchom GA4 i zdarzenia strony — 20 minut
    Google tag
    Zmienne i reguły
    3 Zmierz widoczność oferty i przygotuj
    raportowanie — 20 minut
    Widoczność elementu
    metoda: ID; identyfikator: oferta, bez znaku #;
    minimum widoczności: 50%; minimalny czas na ekranie: 2000 ms;
    częstotliwość: raz na stronę.
    Podepnijcie tag GA4 Event section_view z parametrem section_id = oferta i wymaganą zgodą
    analytics_storage. Testujcie po udzieleniu zgody i odświeżeniu strony, zaczynając od góry. Zdarzenie zablokowane
    przed zgodą nie zostaje automatycznie odtworzone później.
    Próg 50% może być nieosiągalny dla sekcji znacznie wyższej niż ekran. W takim przypadku wybierzcie mniejszy blok
    podsumowania oferty i udokumentujcie jego ID. Warunek widoczności opisuje obecność elementu na ekranie; nie
    dowodzi przeczytania treści ani uwagi użytkownika. Reguła widoczności GTM
    W administracji GA4 oznaczcie generate_lead jako zdarzenie kluczowe. Zapiszcie wybraną metodę zliczania; dla
    projektu wybierzcie raz na zdarzenie. Kliknięcie CTA pozostaje działaniem pośrednim. Metody zliczania zdarzeń
    kluczowych
    Utwórzcie wymiary niestandardowe o zakresie Event / Zdarzenie dla parametrów cta_location, form_id i
    section_id. Zróbcie to przed zbieraniem właściwego ruchu testowego. Widoczność parametrów w DebugView nie
    oznacza, że są już dostępne jako wymiary eksploracji. Raportowanie nowych wymiarów może wymagać 24–48 godzin.
    Wymiary niestandardowe GA4
    Włączcie Preview, otwórzcie GA4 DebugView i wykonajcie scenariusze. Za każdym razem zapiszcie wynik oczekiwany i
    rzeczywisty. Dla testów wymagających świeżego wyboru zgody wyczyśćcie dane witryny albo użyjcie nowego profilu
    testowego.
    Scenariusz Oczekiwany wynik
    Brak decyzji, następnie odmowa i interakcje z
    LP Brak uruchomienia tagów GA4 i wysyłki zdarzeń do GA4
    Zgoda na analitykę Jeden page_view dla tego wyświetlenia strony
    Kliknięcie CTA w dwóch miejscach Dwa zdarzenia cta_click z różnymi lokalizacjami
    Oferta widoczna zbyt krótko Brak section_view
    Oferta spełnia próg i czas Jeden section_view
    Rozpoczęcie i błędne wysłanie formularza Jeden form_start, brak generate_lead
    Poprawne zakończenie i ponowne kliknięcie Jeden generate_lead
    Cofnięcie zgody i przeładowanie Tag GA4 pozostaje zablokowany; nowe interakcje nie wysyłają
    zdarzeń
    Sprawdźcie też kartę Network / Sieć przeglądarki: brak cookies sam w sobie nie dowodzi braku transmisji. Szukajcie
    żądań pomiarowych GA4, np. do google-analytics.com/g/collect. Rozróżnijcie żądania pomiarowe od ruchu
    Zdarzenie kluczowe i wymiary
    4 Sprawdź wdrożenie — 15 minut
    niezbędnego do załadowania GTM i CMP.
    Zapiszcie po jednym dowodzie: otrzymany generate_lead z parametrem, negatywny test formularza i odmowa
    zgody. Każdy podpiszcie scenariuszem i rezultatem. „Tag uruchomił się” oraz „GA4 otrzymało zdarzenie” są różnymi
    dowodami.
    Utwórzcie lejek zamknięty, z przejściami pośrednimi:
    page_view → form_start → generate_lead
    Ograniczcie analizę do własnego LP i okresu testowego. Jeżeli usługa obejmuje więcej stron, użyjcie segmentu
    użytkowników odwiedzających wasz LP oraz warunku adresu LP w krokach. Zapiszcie dokładne ustawienia i
    zastosowane filtry.
    Jednostką bazowej eksploracji są użytkownicy. Bez dodatkowego ograniczenia lejek może objąć przejścia z różnych
    sesji; nie nazywajcie wyniku konwersją sesyjną. Zapiszcie, czy dodaliście limit czasu. Definicja eksploracji lejka
    Przygotujcie także eksplorację swobodną: wiersze cta_location, metryka liczby zdarzeń, filtr event_name =
    cta_click. Jeżeli wymiar nie jest jeszcze dostępny, zapiszcie konfigurację do dokończenia po przetworzeniu danych.
    Opublikujcie kontener z opisem wersji, np. P1 – GA4 i testy zgód. Otwórzcie LP poza Preview i wykonajcie
    kontrolę w Realtime. Sam podgląd GTM nie publikuje konfiguracji.
    Przygotujcie dwa adresy do tego samego LP, np.:
    https://twoja-domena.example/oferta/?utm_source=newsletter&utm_medium=email&utm_campaign=projek
    https://twoja-domena.example/oferta/?utm_source=facebook&utm_medium=paid_social&utm_campaign=pr
    Zastąpcie domenę własną. Są to oznaczenia symulowanych wejść, a nie dowód emisji reklam. Nie dodawajcie UTM do
    wewnętrznych CTA ani nie twórzcie „direct” przez sztuczny parametr UTM. Zmiana UTM w już trwającej sesji nie
    gwarantuje utworzenia nowej sesji.
    Poproście inne pary o sześć udokumentowanych prób: dwa sukcesy, dwa rozpoczęcia bez zakończenia, jedno wejście
    bez formularza i jedną odmowę zgody. Dla pierwszych pięciu prób potrzebna jest zgoda na analitykę. Wykonujcie je
    poza Preview. Sześć prób nie oznacza sześciu unikalnych użytkowników ani sześciu sesji.
    Po przetworzeniu danych zapiszcie daty, populację i liczebności lejka N1, N2, N3. Obliczcie N2/N1, N3/N2 i N3/N1; przy
    zerowym mianowniku wpiszcie „nie można obliczyć”. Rozróżnijcie liczbę zdarzeń i liczbę użytkowników. Raportowane
    wyniki mogą pojawić się z opóźnieniem. Świeżość danych GA4
    Porównajcie lokalizacje CTA według liczby kliknięć. Sama liczba kliknięć nie jest współczynnikiem skuteczności
    przycisku — nie znacie jeszcze liczby jego ekspozycji. Zapiszcie jedną obserwację, hipotezę, alternatywę i propozycję
    sprawdzenia.
    5 Przygotuj eksploracje i opublikuj kontener — 15
    minut
    Pomiędzy spotkaniami 3 i 4
    Ruch testowy i UTM
    Odczyt danych
    Jeżeli dane nie są jeszcze gotowe, zachowajcie dowody DebugView, konfigurację eksploracji i datę sprawdzenia. Nie
    zastępujcie wyników liczbami wygenerowanymi przez AI.
    Objaw Co sprawdzić
    Sygnał istnieje, tag nie działa Nazwę reguły, parametry i stan zgód na danym zdarzeniu
    Tag działa, GA4 nie pokazuje zdarzenia Właściwy identyfikator, profil debugowania, żądanie sieciowe,
    blokery
    Zdarzenia występują podwójnie Dwie instalacje GA4, dwa listenery JS, pomiar automatyczny
    formularzy
    Parametr jest w DebugView, nie ma go w
    eksploracji
    Rejestrację wymiaru, zakres Event, nazwę parametru i czas
    przetwarzania
    Działa w Preview, nie działa zwykłe wejście Publikację kontenera i aktualność plików LP
    Diagnostyka typowych problemów
    Co zapisać po spotkaniu
    Słownik zdarzeń i parametrów zgodny z wdrożeniem.
    Wyniki testów pozytywnych i negatywnych.
    Numer opublikowanej wersji GTM.
    Ustawienia lejka i zestawienia CTA; później ich wyniki.
    Trzeci wpis w dzienniku AI dotyczący pomiaru lub diagnostyki.
    Sprawdzone dostępy do Meta oraz projekt Clarity przygotowany na spotkanie 4.
