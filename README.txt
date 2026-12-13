BLOOMSMP — statyczny landing
1. Rozpakuj ZIP.
2. W config.js wpisz modpackUrl oraz discordUrl (pełne linki HTTPS). Możesz zmienić opis, nazwę i IP.
3. Wgraj wszystkie pliki do katalogu publicznego hostingu lub repozytorium statycznego.
4. Lokalnie: python -m http.server 8000, otwórz http://localhost:8000.
Nie potrzeba npm ani procesu budowania. API: https://api.mcsrvstat.us/3/<adres>. Status zależy od dostępności zewnętrznego API, które może buforować wyniki. Puste linki są nieaktywne.
