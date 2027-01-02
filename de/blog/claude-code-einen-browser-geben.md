# Wie man Claude Code einen Browser gibt (und Codex, Gemini CLI und Antigravity)

2027-01-02 · https://mokt.dev/de/blog/claude-code-einen-browser-geben/

Es gibt zwei Wege, und sie sind für verschiedene Aufgaben da. Über die Erweiterung Claude in Chrome von Anthropic verbindet sich Claude Code mit Ihrem Chrome: gut, um eine Web-App zu testen, Formulare auszufüllen und die Konsole zu lesen. Für Design-Arbeit, etwa eine Seite mit echtem CSS kopieren, einen Block als Datei holen oder das Ergebnis mit dem Original vergleichen, kommt Mokt dazu. Mokt läuft auch in Codex, Gemini CLI und Antigravity, und zwar auf Ihrem Computer, ohne Konto und ohne Cloud.

## Was Sie davon brauchen

| Sie möchten | Nehmen Sie |
|---|---|
| Ihre App durchklicken, Formulare ausfüllen, Fehler in der Konsole lesen | Claude in Chrome: starten Sie mit `claude --chrome` ([Dokumentation](https://code.claude.com/docs/en/chrome), auf Englisch) |
| Eine Seite oder einen Block mit echtem CSS, Schriften und Bildern speichern | Mokt |
| Sehen, was sich zwischen Ihrer Seite und dem Design noch unterscheidet | Mokt |
| Die Komponente finden, die es in Ihrem Code schon gibt | Mokt |
| Dasselbe Werkzeug in Codex, Gemini CLI oder Antigravity nutzen | Mokt |

Sie können beide haben. Der Rest dieser Seite handelt von Mokt.

## Mit einer Bitte installieren

Fügen Sie das in Claude Code ein:

```
Install the Mokt plugin from its GitHub repository disabro/mokt: run `claude plugin marketplace add disabro/mokt` and `claude plugin install mokt@mokt`. Then tell me in one sentence what Mokt lets me do, and to restart Claude Code and say “Set up Mokt”: it checks everything and shows me a first result.
```

Starten Sie Claude Code neu und schreiben Sie „Set up Mokt“. Es prüft, ob Node.js 22 oder neuer und Google Chrome installiert sind, und macht ein erstes Bild. Dasselbe Plugin läuft in Codex, Gemini CLI und Antigravity; die Texte für die Installation stehen auf [mokt.dev](https://mokt.dev/#install).

## Was Claude Code mit Mokt kann

- **Eine Seite sehen.** `shot` macht ein Bild der ganzen Seite, eines Blocks oder des Fensters, in jeder Breite: 375 px fürs Handy, 1440 px für den Desktop.
- **Eine Seite sparsam verstehen.** `outline` liefert eine Übersicht der Seite in 1.000 bis 3.000 Tokens: Aufbau, wiederholte Elemente, was sich wodurch öffnet. Das liest der Agent statt Megabytes an HTML.
- **Klicken, mit der Maus darüberfahren und tippen.** `act` führt die Schritte aus und meldet, was sich geändert hat: ein geöffnetes Menü, eine andere Beschriftung, eine neue Adresse.
- **Versteckte Zustände finden.** `probe` fährt über alles, was auf die Maus reagiert, und listet Tooltips, Pop-ups und versteckte Buttons auf.
- **Eine Seite oder einen Block kopieren.** `page` speichert die ganze Seite als HTML-Datei, `extract` liefert einen Block nur mit dem CSS, das er benutzt.
- **Die eigene Arbeit prüfen.** `compare` misst die Website und Ihre lokale Version und listet die Unterschiede auf.

## Worum Sie bitten können

- „Mach Bilder von meiner Website bei 375 und 1440 px.“
- „Öffne das Menü auf dieser Seite und zeig mir, was darin ist.“
- „Was ändert sich an dieser Karte, wenn die Maus darüber ist?“
- „Kopiere diesen Preisbereich in mein Projekt.“
- „Stimmt meine lokale Version mit der Website überein?“

## Ist das sicher

Normalerweise arbeitet Mokt in einem eigenen Chrome-Fenster mit eigenem Profil und rührt Ihre Tabs und Anmeldungen nicht an. Soll der Agent dort arbeiten, wo Sie schon angemeldet sind, installieren Sie die [Mokt-Erweiterung](https://mokt.dev/extension/) und verbinden Sie sie mit einem Schlüssel. Ohne das bleibt Ihr Chrome außer Reichweite. Mokt hat keinen Server und sendet nichts; die Ergebnisse liegen in `~/Downloads/mokt`. Es fragt nicht nach Passwörtern und umgeht weder Bezahlschranken noch Bot-Schutz.

## FAQ

### Kann Claude Code im Web surfen?

Ja. Es kann eine Seite als Text lesen und mit der Erweiterung Claude in Chrome in Ihrem Chrome klicken und tippen. Mokt ergänzt die Design-Seite: Kopien mit echtem CSS, Blöcke als Dateien und den Vergleich mit dem Original.

### Kann Claude Code auf einer Website arbeiten, auf der ich angemeldet bin?

Ja, auf zwei Wegen. Claude in Chrome nutzt die Anmeldungen Ihres Browsers, und Mokt auch, sobald die Mokt-Erweiterung verbunden ist. Ohne die Erweiterung nutzt Mokt einen eigenen Chrome ohne Anmeldung.

### Wie lasse ich Claude Code einen Screenshot einer Website machen?

Installieren Sie das Mokt-Plugin und schreiben Sie: „Mach ein Bild von <Adresse> bei 1440 px“. Mokt öffnet die Seite im eigenen Chrome-Fenster und liefert ein PNG.

### Braucht Mokt Chrome?

Ja. Mokt nutzt Google Chrome auf Ihrem Computer und braucht Node.js 22 oder neuer. Es läuft unter macOS, Windows und Linux.

### Geht das auch in Codex und Gemini CLI?

Ja. Dasselbe Plugin lässt sich in Claude Code, Codex, Gemini CLI und Antigravity installieren; für jedes steht auf mokt.dev eine eigene Zeile.

## Quelle

Namen und Verhalten der Werkzeuge stammen aus der [Mokt-Dokumentation](https://mokt.dev/docs/) (auf Englisch). Claude in Chrome ist nach der [Claude-Code-Dokumentation](https://code.claude.com/docs/en/chrome) beschrieben, gelesen am 21. Dezember 2026. Mokt ist unser eigenes Werkzeug.
