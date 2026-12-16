# Handschrift-Schreiber

Eine einzelne HTML-Seite, die deine Handschrift lernt und Text damit als Vektor-PDF schreibt, zum Import in GoodNotes.

1. **Trainieren:** Buchstaben, häufige Wörter und kurze Sätze mit Stift, Finger oder Maus schreiben. Aus den Sätzen misst die Seite deine Buchstaben- und Wortabstände.
2. **Schreiben:** Text eintippen oder als `.txt` hochladen und in Handschrift umwandeln. Jeder Text wird ein Block auf der Seite, den man wie in einem Editor verschiebt, breiter oder schmaler zieht und größer oder kleiner macht (rastet an den Linien ein, mit Rückgängig, Farbe je Block und mehreren Seiten). Bilder und Skizzen lassen sich nachzeichnen: die Seite erkennt die Linien (Skizze oder Foto-Umrisse) und zeichnet sie leicht zittrig wie von Hand nach. Dann als PDF oder `.goodnotes` speichern.

- **Lernzettel-Zeichen:** `# Überschrift`, `- Punkt`, `1. Punkt`, `[ ]`/`[x]` Aufgaben, `> Merkkasten`, `---` Linie, `==Textmarker==`, `**fett**`, `__unterstrichen__`, `~wellig~`, `~~durchgestrichen~~`, `[Kasten]`, `((Kreis))` und Pfeile `-> <- <-> =>` werden von Hand gezeichnet.
- **Mehr Zeichen:** `{rot: Text}` andere Stiftfarbe, `==grün: Text==` Textmarker in Farbe, `*kursiv*`, `!!doppelt unterstrichen!!`, `x^2` und `H_2O`, `(*) (!) (?) (v) (x) <3` als Symbole, `-> ` / `+ ` / `!> ` / `?> ` / `| ` am Zeilenanfang, `->Titel<-` mittig, `===` und `~~~` als Linien.
- **Mathe:** Brüche `{3/4}`, Wurzeln `wurzel(x+1)`, Vektoren `\vec{AB}`, `<= >= != ~= +- <=>` und `\pi \alpha \Delta \mal \geteilt \summe \integral \unendlich \grad \winkel` werden von Hand gezeichnet, solange du das Zeichen nicht selbst trainiert hast.
- **Formatierungs-Prompt:** Der Knopf kopiert einen Prompt, den du am Anfang eines Chats an ChatGPT, Claude oder Gemini schickst. Danach schreibt die KI alles gleich mit den Lernzettel-Zeichen.
- **Wie von Hand:** Brüche sind größer und bekommen Platz, Ziffern und Kommas mehr Luft, gleiche Wörter sehen nie exakt gleich aus. Der Regler „Zeilen locker“ bestimmt, wie stark Zeilen, linker Rand, Umbrüche und Leerzeilen wandern (0 % = genau auf der Linie). „Buchstaben verbinden“ lässt den Stift zwischen Buchstaben auf dem Papier, wo die Hand weitergleitet (z. B. „nn“, „en“, „ch“).
- **Maße aus echten Seiten:** „Aus echter Seite lernen“ liest eine `.goodnotes`-Datei mit deinen echten Notizen und misst Zeilenabstand, Größe, Buchstaben- und Wortabstand, Neigung und wie locker die Zeilen sitzen. „Übernehmen“ stellt die Regler darauf ein.
- **Eigenheiten:** ein gemeinsamer Querstrich bei „tt“ und „ft“, i-Punkte als kleiner Strich, Wörter mal etwas größer, mal etwas kleiner (Regler „Eigenheiten“).
- **Tabellen:** `| a | b |` pro Reihe, `|---|---|` unter der Kopfzeile; Spalten passen sich dem Inhalt an, Linien von Hand.
- **Als App:** über „Zum Home-Bildschirm“ als App installierbar (ohne Adressleiste, läuft offline).
- **Müde Hand:** weiter unten auf der Seite wird die Schrift schneller und unordentlicher.
- **Mehrere Handschriften:** Profile (z. B. für Freunde) mit eigenen Proben; jeder Textblock merkt sich seine Handschrift.

Die trainierte Schrift bleibt nur im Browser gespeichert (localStorage). Für ein anderes Gerät: „Handschrift exportieren“ und dort importieren.

- Eingebaute GoodNotes-Vorlagen (A5 gelb: liniert, kariert, gepunktet) in `templates/`; die Schrift wird auf die Linien gesetzt.
- Export als PDF oder als `.goodnotes` (auf Basis einer eigenen GoodNotes-Vorlage; das Format ist nicht offiziell dokumentiert).

Online: https://ihrentscheidet.github.io/handschrift/
