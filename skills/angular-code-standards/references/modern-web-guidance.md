# Pierwszeństwo standardów przy stosowaniu Modern Web Guidance

Jeśli Modern Web Guidance (MWG) jest dostępne w bieżącej sesji i dotyczy
zadania, przed wyborem implementacji sprawdź właściwy przewodnik i lokalne
zasady. Kolejność wczytania skilli nie ustala priorytetu decyzji.

Jeśli skill MWG jest niedostępny albo jego przewodnika nie da się pobrać,
kontynuuj według standardów Angulara i właściwego kontraktu DS. Instalacja MWG
nie jest warunkiem pracy. Gdy zadanie wymaga potwierdzenia zachowania API lub
wsparcia przeglądarek, sprawdź dokumentację tego API.

1. Uwzględnij jawne wymagania bieżącego zadania. Jeżeli wymaganie oznacza zmianę
   opublikowanego kontraktu lub wyjątek, wskaż konkretne zachowanie, które ulegnie
   zmianie, oraz miejsce tej zmiany.
2. Stosuj publiczne API i manifest właściwego design systemu w obszarach
   należących do paczki oraz standardy Angulara w kodzie aplikacji.
3. W ramach tych reguł używaj MWG do wyboru mechanizmów przeglądarkowych
   i sprawdzania dostępności, kompatybilności oraz fallbacków. Gdy zalecenie
   jest zgodne z lokalną regułą, zastosuj oba. Przy rozbieżności zastosuj
   standard lokalny. Jeśli przez to wymaganie zadania pozostaje niespełnione,
   wskaż konkretną decyzję, np. zmianę API komponentu DS lub zakres wyjątku.

## Dostęp do MWG przed implementacją

1. Przy zadaniu objętym MWG wykonaj `search` i przeczytaj pasujący przewodnik przed edycją kodu.
   W środowisku z ograniczoną siecią użyj zatwierdzonej ścieżki dostępu do npm.
   W Codex użyj `sandbox_permissions: "require_escalated"` dla konkretnego polecenia MWG.
2. Gdy sandbox zwróci `ENOTFOUND`, `EAI_AGAIN`, timeout lub podobny błąd dostępu
   do rejestru, ponów to samo polecenie raz z zatwierdzonym dostępem do sieci.
   Błąd uruchomienia nie oznacza pustego wyniku wyszukiwania ani awarii rejestru.
3. Jeśli dostęp jest niedostępny albo próba ponownie zawiedzie, uruchom polecenie
   z cache, np. `npx --offline -y modern-web-guidance@latest search "<query>"`
   z argumentami wskazanymi w zainstalowanym skillu. Na Windows użyj `npx.cmd`.
   Jeśli cache nie wystarczy, sprawdź katalog `guides/` zainstalowanego skilla
   i przeczytaj odpowiedni lokalny przewodnik.

## Znane przypadki

- **Motyw.** Stosuj [firmowy kontrakt Angulara](../../pleo-design-system/references/angular-grid-and-theming.md),
  jeśli obowiązuje w projekcie. Przewiduje start w trybie jasnym,
  `body[data-theme]`, `sessionStorage` i `loadTheme()`. Zmiana domyślnego
  motywu na systemowy, trwały zapis wyboru i inicjalizacja przed renderem
  wymagają jawnej decyzji o zmianie kontraktu.
- **Zmienne CSS.** Dla lokalnych wartości pomocniczych stosuj SCSS zgodnie
  z [§1.5 standardów Angulara](../SKILL.md#15-zmienne-pomocnicze-scss-przed-css).
  Gdy wymaganie zależy od odczytu wartości z kaskady w runtime, np. przez
  `@container style()`, zastosuj istniejący wyjątek z §1.5 i sprawdź potrzebę
  fallbacku dla wspieranych przeglądarek.
- **Modale i popovery.** Użyj pasującego publicznego komponentu DS. Z MWG
  weź kryteria weryfikacji nazwy dostępnej, fokusu i zamykania. Jeżeli API
  nie pozwala spełnić wymagania, wskaż brak w komponencie DS.
- **Responsywność.** Siatka i breakpointy strony wynikają z kontraktu DS.
  Container queries można stosować wewnątrz komponentu, którego układ zależy
  od szerokości kontenera, jeśli zachowuje to kontrakt siatki.
