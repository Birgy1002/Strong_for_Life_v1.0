# Strong for Life · Version 1.4.6

Eine persönliche, mobile Krafttrainings-PWA für Birgit und den NOHRD SlimBeam.

## Update von Version 1.4.5

Die App speichert Sync-Störungen lokal und zeigt sie auf der Startseite sowie in den Einstellungen mit erneuter Sync-Möglichkeit an. Auch nach erfolgreicher Wiederholung bleibt die letzte Störung in den Einstellungen nachvollziehbar. Ausstehende Sätze werden erst nach ausdrücklicher Bestätigung entfernt. Bei Zeitüberschreitung kann eine Einheit bereits im Sheet gespeichert sein; unveränderte Satz-IDs verhindern doppelte Einträge bei wiederholtem Senden.

Für das neue Dashboard den Inhalt von `Google_Apps_Script.gs` im bestehenden Apps-Script-Projekt ersetzen und speichern, dann `refreshStrongForLifeDashboard` ausführen und die bestehende Web-App-Bereitstellung als neue Version aktualisieren (gleiche /exec-URL, gleicher Schlüssel). Keine erneute Einrichtung und keine Löschung vorhandener Daten nötig. Wochen vor der ersten gespeicherten Einheit verschwinden, spätere Wochen ohne Training bleiben sichtbar (maximal acht Wochen). Die tatsächlichen Trainingstage der aktuellen Woche werden zusätzlich angezeigt. Dashboard-Fehler werden getrennt von bestätigten Trainingsdaten behandelt.

## Update von Version 1.4.4

Auf dem iPhone/iPad im Home-Bildschirm-Modus steht neben der Senderauswahl ein eigener Stopp-Button auf der Startseite und während des Trainings bereit. Er startet per Apple-URL-Schema den bereits lokal eingerichteten Kurzbefehl „Musik stoppen“ (`shortcuts://run-shortcut?name=Musik%20stoppen`). Der Kurzbefehl enthält die Aktion „Wiedergeben/Anhalten“ in der Einstellung „Anhalten“. iOS kann beim ersten Aufruf nach Bestätigung fragen oder die Kurzbefehle-App in den Vordergrund holen. Die Web-App erhält keine Bestätigung der Wiedergabe und ändert beim Aufruf keine Trainingsdaten. Falls der Kurzbefehl fehlt, lässt sich die Wiedergabe im Kontrollzentrum pausieren.

## Update von Version 1.4.3

Auf iPhone/iPad im Home-Bildschirm-Modus versuchen die Radio-Links, Safari separat über das nicht offiziell dokumentierte Schema `x-safari-https:` zu öffnen. Zurückwechseln über den App-Umschalter, nicht den Zurück-Pfeil. Wenn die jeweilige iOS-Version das Schema nicht unterstützt, stehen die normalen HTTPS-Adressen zum Kopieren und Einfügen in Safari bereit. Andere Browser öffnen weiterhin einen regulären neuen Tab. Wiedergabe im Hintergrund hängt wie bisher von iOS und Sender ab.

## Update von Version 1.4.2

Der Button „Musik zum Training“ auf der Startseite und die kompakte Schaltfläche „Musik“ während des Trainings öffnen eine Auswahl aus Radio Meuh und Radio Funk. Die beiden Sender werden nur per normalem externem Link geöffnet; die App bindet keine Streams ein, speichert keine Musikpräferenzen und übermittelt keine Trainingsdaten. Für die Wiedergabe ist eine Internetverbindung nötig. Hintergrundwiedergabe beim Wechsel zurück zur App hängt vom Gerät, Browser und Sender ab. Trainingsplan, Verlauf, Datenformat und Google-Sheet-Anbindung bleiben unverändert.

## Update von Version 1.4.1

Kniebeuge mit Blick zum SlimBeam und tiefem Zug (persönliche Variante nach NOHRD 6-0), Schulterdrücken mit Zug auf Taillenhöhe wie auf dem Übungsplakat. Beide Animationen und Übungsbeschreibungen wurden angepasst; die übrigen drei Übungen bleiben unverändert. Unveränderte frühere Standardübungen werden automatisch auch beim Sync aktualisiert. Eigene Varianten, Plan, Einstellungen, Verlauf und begonnene Einheiten bleiben erhalten. Die PDFs zeigen teilweise andere Zughöhen; deshalb sind sie weiterhin nur optional und entsprechend gekennzeichnet. Die bestehende Google-Sheet-Bereitstellung muss nicht geändert werden. Frühere Gewichte der beiden Übungen sind wegen der geänderten Seilführung nur eingeschränkt vergleichbar.

## Update von Version 1.3.0

Personalisierte Startseite, begonnene Einheiten können nach Bestätigung zurückgesetzt werden. Unter Einstellungen lassen sich vor der ersten Google-Sheet-Synchronisierung die lokal gespeicherten Testeinheiten nach Bestätigung löschen; Plan und Einstellungen bleiben erhalten. Der vollständige Verlauf kann unter Fortschritt als CSV (UTF-8, Semikolon, Dezimalkomma) exportiert werden. Die JSON-Sicherung bleibt unter Einstellungen und enthält weiterhin keine Zugangsdaten. Die Google-Sheet-Schnittstelle bleibt append-only; nach der Synchronisierung wird das Zurücksetzen des Verlaufs gesperrt.

## Update von Version 1.2.0

Warme Orange- und Gelbtöne, neue Startseite mit Wochenziel-Ring und neu eingefärbtes Hantelsymbol. Alle fünf Animationen sowie Trainingslogik, Datenspeicherung und Google-Sheet-Schnittstelle bleiben unverändert. Die App-Adresse und Manifest-ID bleiben identisch; ein vorhandenes Homescreen-Icon kann vom Betriebssystem länger zwischengespeichert bleiben.

## Update von Version 1.1.0

Alle fünf Standardübungen zeigen eine eigene kurze, tonlose schematische Animation direkt beim Ansehen und im Training. Kein externer Dienst für die Animation. Die Originalquellen bleiben nur in den Übungsdetails unter „Externe Anleitung (optional)“ erreichbar. Die fünf MP4s und ihre Vorschaubilder sind Teil des Offline-Caches. Native Videosteuerung erlaubt das Pausieren; bei reduziertem Bewegungsmodus startet das Video nicht automatisch. Geänderte Übungsvarianten oder eigene Übungen behalten ihre individuellen Links. App-Einstellungen, Übungsdaten, Trainingsverlauf und Google-Sheet-Schnittstelle bleiben unverändert.

Die Animationsquellen unter `tools/` bauen auf einer eigenen stilisierten Figur auf; es werden keine Herstellerbilder kopiert. Sie benötigen Python mit Pillow, PyMuPDF und NumPy; MP4-Encoding per ffmpeg (H.264, yuv420p, 25 Bilder/s). Die Bewegungsrichtungen und die Seilführung sind schematisch und nicht physiotherapeutisch geprüft.

## Update von Version 1.0.0

Ersetze die gelieferten Dateien im bestehenden Repository (kein neues Repository anlegen). Das Update ersetzt unveränderte Standardübungen automatisch, behält aber eigene Übungsänderungen, Trainingsplan, Verlauf, Einstellungen und eine bereits begonnene Einheit bei. Neue Einheiten starten standardmäßig im Modus Zusatzgewicht, sofern noch kein Satz für die Übung erfasst wurde. Früher erfasste Gewichte bei geänderter Übungsausführung sind nur bedingt vergleichbar. Wurde ein Google Sheet bereits eingerichtet, erfolgt die Übernahme über die normale Synchronisierung; bei einem echten Plankonflikt bleibt die Auswahl beim Nutzer. Bei einer neuen Einrichtung die aktualisierte Google_Apps_Script.gs verwenden. Nach Veröffentlichung die App neu laden und in den Einstellungen die aktuelle Versionsnummer kontrollieren.

## 1. App ausprobieren (noch ohne Google Sheet)

Die App funktioniert zunächst lokal. Die Dateien in diesem Ordner (ohne Google_Apps_Script.gs, optional ohne diese README) in ein neues GitHub-Repository kopieren:
- index.html
- styles.css
- app.js
- manifest.webmanifest
- sw.js
- icons/ (alle drei PNG-Dateien)
- media/ (fünf eigene MP4-Animationen und Startbilder, offline zwischengespeichert)

Auf GitHub unter Settings → Pages aus dem Branch main und Root (/) veröffentlichen. Die GitHub-Pages-HTTPS-Adresse auf dem iPhone in Safari öffnen. Teilen → „Zum Home-Bildschirm“ → Hinzufügen. Bei einem ersten Online-Aufruf installiert sich der Offline-Cache.

Zum lokalen Test auf dem Computer z. B. in diesem Ordner `python -m http.server 8000` starten und http://localhost:8000 öffnen. Die HTML-Datei nicht einfach per Doppelklick als produktive Version benutzen, da der Service Worker über HTTPS bzw. localhost benötigt wird.

## 2. Google Sheet vorbereiten

Der Apps-Script-Adapter v1.2.1 erstellt zusätzlich **Dashboard** als erstes Blatt im gleichen warmen Orange/Gelb der App. Die für die App benötigten Blätter bleiben technisch unverändert. **Trainingshistorie** ist das Rohdatenblatt (ein Satz pro Zeile); **Übungen**, **Trainingsplan** und **Einstellungen** enthalten die synchronisierte Konfiguration. Das Dashboard zeigt Einheiten der aktuellen Woche im Verhältnis zum Ziel, Einheiten gesamt, letztes Training, die letzten acht Kalenderwochen als natives Diagramm und je Übung die ersten, letzten und besten höchsten Blockgewichte pro Einheit plus Änderung und Anzahl Einheiten. Körpergewichtssätze fließen in die Anzahl ein, aber nicht in die Blockgewichte; fehlende Gewichte bleiben leer. Die Wochen orientieren sich an der Berliner Zeitzone. Die Auswertung wird bei jeder Synchronisierung aus der Rohdatenhistorie aktualisiert. Bei Bedarf im Sheet über **Strong for Life → Dashboard aktualisieren** manuell neu erzeugen. Das Dashboard ist eine generierte Ausgabe und sollte nicht manuell bearbeitet werden. Die Vergleichbarkeit setzt gleiche Geräteeinstellung und Übungsausführung voraus.


1. Im eigenen Google-Konto eine NEUE, leere Tabelle erstellen (Name z. B. Strong for Life). Nicht öffentlich freigeben.
2. Erweiterungen → Apps Script öffnen. Den Inhalt von Google_Apps_Script.gs in Code.gs einfügen, speichern.
3. Im Funktionsmenü setupStrongForLife auswählen, Ausführen. Die Google-Berechtigung für das eigene Script erteilen.
4. Im Ausführungsprotokoll den neu erzeugten privaten Schlüssel notieren und sicher aufbewahren. Nicht veröffentlichen. Das Script erstellt Dashboard, Trainingshistorie, Übungen, Trainingsplan und Einstellungen. Ein leeres Standard-Tabellenblatt kann nach erfolgreichem Setup manuell gelöscht werden.
5. Bereitstellen → Neue Bereitstellung → Typ Web-App. Ausführen als: Ich. Zugriff: Jeder (auch anonym, abhängig von den Kontoeinstellungen). Dies ist nur die Zugriffsebene der Web-App; das private Sheet selbst bleibt privat. Der Code prüft den separaten Schlüssel serverseitig, bevor er irgendwelche Daten liest oder schreibt.
6. URL mit /exec kopieren. In der PWA unter Einstellungen URL und Schlüssel eintragen. Verbindung speichern & synchronisieren. Das erste echte Training erst danach übertragen, wenn die Synchronisierung bestätigt ist.
7. Test: Eine Übung bzw. einen Satz erfassen, Training speichern; in Trainingshistorie nachsehen; erneut synchronisieren und sicherstellen, dass kein doppelter Satz entsteht. App neu laden und prüfen, ob der Verlauf erscheint.

Der Schlüssel wird im Browser-Speicher des jeweiligen Geräts abgelegt (nicht im öffentlichen GitHub-Repository, nicht im JSON-Export). Er wird nur im HTTPS-POST-Body übertragen. Die GET-Methode gibt keine Daten zurück. Zugangsschlüssel und URL nicht im Repository ablegen. Ein verlorenes/entsperrtes Gerät oder ein kompromittierter Browser kann dennoch auf die gespeicherten Daten zugreifen. Schlüssel bei Bedarf in Apps Script unter Projekteinstellungen → Skripteigenschaften (SFL_ACCESS_KEY) ändern und auf den eigenen Geräten neu eingeben.

## 3. Daten und Synchronisierung

- Offline: App-Oberfläche und lokale Daten sind nach Erstaufruf verfügbar. Eigene Animationen funktionieren offline; externe Anleitungen benötigen Internet. Beginnende Einheiten werden lokal gespeichert und können fortgesetzt werden.
- Ein Trainingssatz wird nach dem Beenden der Einheit dauerhaft in den lokalen Verlauf übernommen. Nicht abgeschlossene Sätze werden nicht protokolliert.
- Das Sheet speichert jeden Satz mit stabiler ID; erneute Übertragung ist idempotent.
- Die App überträgt ausstehende neue Sätze und lädt den Verlauf und Plan aus dem Sheet. Wenn beide Seiten den Plan geändert haben, muss man bewusst auswählen, welche Version gelten soll. Die Satzhistorie wird anhand der IDs zusammengeführt.
- Trainingshistorie ist ein append-only Protokoll; direkte Änderungen/löschen von bereits synchronisierten Zeilen werden nicht automatisch auf Geräten nachgezogen. Für die erste Version bitte dort nur lesen. Die Übungen, Plan und Einstellungen können im Sheet angepasst werden; IDs und Spaltenüberschriften nicht ändern.
- Wenn der Sync nicht bestätigt wird, bleiben die Daten lokal und können später erneut übertragen werden. Die Web-App nutzt einen einfachen HTTPS-POST (text/plain), Google-Redirects werden verfolgt. Der tatsächlich bereitgestellte Google-Endpunkt, das Dashboard in Google Sheets und Safari müssen bei der Einrichtung gemeinsam getestet werden. Kein unsicherer JSONP-Fallback mit Zugangsschlüssel oder Daten in der URL.
- Export in Einstellungen regelmäßig als zusätzliche Sicherung nutzen. Er enthält keinen Zugangsschlüssel.
- Das Wochenziel zählt jede gespeicherte Einheit, auch eine bewusst abgespeicherte Teil-/Kurzeinheit. Der Kraftverlauf zeigt das höchste notierte Zusatzgewicht pro Übung und Einheit; es ist keine Messung der tatsächlichen Kraft, und Griff-/Übersetzungsänderungen verfälschen den Vergleich.
- Keine automatische Bluetooth-Verbindung zum SlimBeam. Gewicht am Gewichtsblock manuell erfassen und Griff-/Übersetzung je Übung in der Einstellung festhalten. 0 kg = kein notiertes Zusatzgewicht.
- Die Übungen sind auf den SlimBeam abgestimmt: Kniebeuge als tiefe Zugvariante nach NOHRD 6-0, Rudern 2-0, Brustdrücken 1-0, Schulterdrücken mit Zug auf Taillenhöhe wie auf dem NOHRD-Plakat. Die Hüftbeuge ist ein Romanian Deadlift (weniger Kniebeugung als NOHRD 6-4) mit einem passenden allgemeinen Kabelzug-Video. Die optionalen externen Links führen bei den übrigen Übungen direkt zur jeweiligen Seite im NOHRD-Trainingsbuch. Die Übungsausführung wurde nicht am eigenen Gerät praktisch überprüft; mit geringem Widerstand einsteigen.

## 4. Prüfstand dieser Version
`node tests/client.test.cjs` und `node tests/backend.test.cjs` prüfen die Client-Logik und die Apps-Script-Schnittstelle mit simulierten Browser- bzw. Google-Diensten (keine echten Zugangsdaten). Diese Tests sind bestanden; die Dashboard-Erstellung und -Aktualisierung wurden mit simulierten Google-Diensten getestet, nicht in einem echten Google Sheet. Live-Synchronisation, Installation auf dem iPhone und die Übungsausführung am eigenen SlimBeam sind deshalb noch einmal praktisch zu prüfen.
