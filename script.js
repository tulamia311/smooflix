// Smooflix - Smoothie-Suche mit API-Integration
// 
// Diese Anwendung demonstriert die Verwendung der Fetch API
// zur Kommunikation mit einer externen Smoothie-Datenbank.
//
// API-Endpunkt: https://storage01.dbe.academy/fswd/api-smoothie-mixer/
// GET-Parameter: ?smoothiename=DrachenSmoothie
//
// Die API gibt ein verschachteltes JSON-Objekt zurück:
// {
//   success: true,
//   message: "GET-Anfrage erfolgreich empfangen.",
//   data: {
//     name: "Smoothie-Name",
//     image: "URL zum Bild",
//     taste: "Geschmacksbeschreibung",
//     ingredients: ["Zutat1", "Zutat2", ...]
//   }
// }

// HTML-Elemente holen - Eingabe und Steuerung
const smoothieInput = document.getElementById('smoothieInput');
const searchButton = document.getElementById('searchButton');

// HTML-Elemente holen - Anzeigebereiche
const resultSection = document.getElementById('resultSection');
const loadingSection = document.getElementById('loadingSection');
const errorSection = document.getElementById('errorSection');
const errorMessage = document.getElementById('errorMessage');

// HTML-Elemente holen - Smoothie-Daten
const smoothieName = document.getElementById('smoothieName');
const smoothieImage = document.getElementById('smoothieImage');
const smoothieTaste = document.getElementById('smoothieTaste');
const ingredientsList = document.getElementById('ingredientsList');

// API-Basis-URL (ohne Parameter)
const API_URL = 'https://storage01.dbe.academy/fswd/api-smoothie-mixer/';

// Funktion: Smoothie von API abrufen
async function holeSmoothie(smoothiename) {
    // Alle Bereiche ausblenden, Lade-Anzeige einblenden
    resultSection.classList.add('hidden');
    errorSection.classList.add('hidden');
    loadingSection.classList.remove('hidden');

    // API-URL mit GET-Parameter zusammenbauen
    // encodeURIComponent() macht Sonderzeichen URL-sicher (z.B. Leerzeichen → %20)
    const apiUrlMitParameter = `${API_URL}?smoothiename=${encodeURIComponent(smoothiename)}`;

    try {
        // Fetch-Request an API senden (asynchron mit await)
        const response = await fetch(apiUrlMitParameter);

        // Prüfen ob HTTP-Request erfolgreich war (Status 200-299)
        if (!response.ok) {
            throw new Error(`HTTP-Fehler! Status: ${response.status}`);
        }

        // Response-Body als JSON parsen
        // Die API gibt ein verschachteltes Objekt zurück:
        // {
        //   success: true,
        //   message: "GET-Anfrage erfolgreich empfangen.",
        //   data: {
        //     name: "DrachenSmoothie-Smoothie",
        //     image: "https://...",
        //     taste: "Süß & Cremig",
        //     ingredients: ["DrachenSmoothie", "Limette", ...]
        //   }
        // }
        const response_data = await response.json();

        // Prüfen ob API-Anfrage erfolgreich war (success-Flag)
        if (!response_data.success) {
            zeigeFehlermeldung(response_data.message || 'Smoothie nicht gefunden');
            return;
        }

        // Eigentliche Smoothie-Daten aus verschachteltem Objekt holen
        // Die Smoothie-Informationen sind in response_data.data gespeichert
        const smoothieData = response_data.data;

        // Smoothie-Daten im HTML anzeigen
        zeigeSmoothie(smoothieData);

    } catch (error) {
        // Fehlerbehandlung: Netzwerkfehler, Parsing-Fehler, etc.
        console.error('Fehler bei API-Anfrage:', error);
        zeigeFehlermeldung('Fehler beim Laden des Smoothies. Bitte versuche es erneut.');
    }
}

// Funktion: Smoothie-Daten im HTML anzeigen
function zeigeSmoothie(data) {
    // Lade-Anzeige ausblenden
    loadingSection.classList.add('hidden');

    // Smoothie-Name in Überschrift einfügen
    smoothieName.textContent = data.name || 'Unbekannter Smoothie';

    // Smoothie-Bild setzen (falls vorhanden)
    if (data.image) {
        smoothieImage.src = data.image;
        smoothieImage.alt = data.name || 'Smoothie';
    }

    // Geschmacksbeschreibung setzen (falls vorhanden)
    if (data.taste) {
        smoothieTaste.textContent = data.taste;
    }

    // Zutaten-Liste dynamisch generieren
    ingredientsList.innerHTML = ''; // Alte Liste leeren
    
    // Prüfen ob ingredients-Array vorhanden ist
    if (data.ingredients && Array.isArray(data.ingredients)) {
        // Für jede Zutat ein <li>-Element erstellen
        data.ingredients.forEach(zutat => {
            const li = document.createElement('li');
            li.textContent = zutat;
            ingredientsList.appendChild(li);
        });
    }

    // Ergebnis-Bereich sichtbar machen
    resultSection.classList.remove('hidden');
}

// Funktion: Fehlermeldung anzeigen
function zeigeFehlermeldung(nachricht) {
    // Lade- und Ergebnis-Bereiche ausblenden
    loadingSection.classList.add('hidden');
    resultSection.classList.add('hidden');

    // Fehlermeldung setzen und Fehler-Bereich anzeigen
    errorMessage.textContent = nachricht;
    errorSection.classList.remove('hidden');
}

// Event Listener: Button-Klick startet Smoothie-Suche
searchButton.addEventListener('click', function() {
    // Eingabewert holen und Leerzeichen entfernen
    const smoothiename = smoothieInput.value.trim();

    // Validierung: Prüfen ob Eingabe nicht leer ist
    if (smoothiename === '') {
        zeigeFehlermeldung('Bitte gib einen Smoothie-Namen ein!');
        return;
    }

    // API-Anfrage starten
    holeSmoothie(smoothiename);
});

// Event Listener: Enter-Taste im Input-Feld
// Ermöglicht Suche durch Enter-Taste statt Button-Klick
smoothieInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        searchButton.click();
    }
});
