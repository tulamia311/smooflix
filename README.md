# Smooflix - Die Smoothie-Suche 🥤

Eine interaktive Webanwendung zur Abfrage von Smoothie-Rezepten über eine externe API.

## Projektbeschreibung

Smooflix demonstriert die Verwendung der **Fetch API** zur Kommunikation mit externen Webservices. Die Anwendung sendet GET-Requests an eine Smoothie-API und zeigt die empfangenen Daten dynamisch im Browser an.

## API-Integration

### API-Endpunkt
```
https://storage01.dbe.academy/fswd/api-smoothie-mixer/
```

### GET-Parameter
Die API erwartet einen Parameter `smoothiename`:
```
?smoothiename=DrachenSmoothie
```

### Vollständige URL-Beispiele
```
https://storage01.dbe.academy/fswd/api-smoothie-mixer/?smoothiename=DrachenSmoothie
https://storage01.dbe.academy/fswd/api-smoothie-mixer/?smoothiename=BananenSmoothie
https://storage01.dbe.academy/fswd/api-smoothie-mixer/?smoothiename=ErdbeerSmoothie
```
