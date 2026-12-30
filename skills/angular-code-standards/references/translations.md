# Tłumaczenia — proces i integracje

Jeżeli po handoffie użytkownik prosi o kompletne query, INSERT, UPSERT albo
migrację tłumaczeń dla GoCouriers, wczytaj
`skills/gocouriers-translation-query/SKILL.md`. Ten skill pozostaje właścicielem
generowania wielojęzycznego SQL i jego walidacji; nie rozszerzaj zasad Angulara o
schemat bazy ani samodzielnie nie stosuj angielskich fallbacków.


Jeżeli projekt ma potwierdzony proces dodawania tłumaczeń przez osobne UI, CMS albo panel administracyjny, pełny nowy klucz użyty w kodzie nie musi jeszcze istnieć w słownikach trzymanych w repo. Traktuj listę kluczy z polskimi tekstami przekazaną użytkownikowi jako prawidłowy handoff do tego procesu.

W takim projekcie nie klasyfikuj samego braku wpisu słownikowego jako blockera implementacji, błędu runtime ani findingu blokującego code review lub publikację skilla. Nie wymagaj też dopisania wpisu do repo w tym samym zadaniu. Zgłoś brak wyłącznie informacyjnie w formacie wymaganym niżej. Blocker występuje dopiero wtedy, gdy projekt nie ma potwierdzonego zewnętrznego procesu uzupełniania tłumaczeń albo użytkownik jawnie wymaga kompletnego słownika przed wdrożeniem.


Dla błędów numerycznych z backendu używaj klasycznego wzorca `ERRORS.<numer>` i również wypisz brakujące tłumaczenia zamiast dopisywać je samodzielnie do plików i18n.

## Klucz tłumaczenia i tekst na granicy API

Przed tłumaczeniem wartości w TypeScripcie sprawdź, jak odbiorca jej używa. Typ `string` w DTO określa format transportowy. Znaczenie wartości sprawdź w dostępnym kontrakcie zgodnie z [zakresem weryfikacji API](../SKILL.md#25-mapowanie-danych). Jeśli odbiorca rozwiązuje klucz tłumaczenia, przekazuj klucz. Gotowy tekst przekazuj tam, gdzie kontrakt tego wymaga, np. do eksportu CSV generowanego w FE lub do pola z tekstem wpisanym przez użytkownika.

## Daty w widokach wielorynkowych

Używaj istniejącego formatera lub pipe'a projektu z locale bieżącego języka UI i strefą wynikającą z kontraktu widoku. Sprawdź osobno datę kalendarzową i znacznik czasu. Data kalendarzowa ma zachować dzień, a znacznik czasu może wymagać przeliczenia do strefy rynku lub użytkownika. Stałe locale, format i strefa mają uzasadnienie, gdy wynik wymaga ich wprost, np. w formacie transportowym lub eksporcie o ustalonej specyfikacji.
