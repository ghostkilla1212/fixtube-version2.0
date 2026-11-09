// worker.ts

// Reagiert auf Nachrichten von der Hauptanwendung
self.onmessage = (event: MessageEvent) => {
    const data = event.data;
    console.log("Worker hat Daten empfangen:", data);

    // Beispiel für eine Hintergrundaufgabe (z. B. komplexe Berechnung)
    if (data.action === "starteBerechnung") {
        let ergebnis = 0;
        for (let i = 0; i < 1000000000; i++) {
            ergebnis += i;
        }

        // Ergebnis zurück an den Haupt-Thread schicken
        self.postMessage({ status: "fertig", ergebnis });
    }
};
