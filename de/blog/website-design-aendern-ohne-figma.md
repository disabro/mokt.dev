# Wie man das Design einer bestehenden Website ändert, ohne sie in Figma nachzuzeichnen

2027-01-02 · https://mokt.dev/de/blog/website-design-aendern-ohne-figma/

Wenn es die Seite schon gibt, müssen Sie sie für eine Änderung nicht nachzeichnen. Öffnen Sie sie im Browser, zeigen Sie Ihrem KI-Agenten das Element und sagen Sie, was anders werden soll. Der Agent probiert es direkt auf der Seite aus und zeigt Ihnen ein Bild. Wenn es Ihnen gefällt, übernimmt er die Änderung in Ihren Code.

## Warum eine Seite nachzeichnen, die es schon gibt

Der übliche Weg, eine Karte auf einer bestehenden Website zu ändern, ist lang. Man baut die Karte in einem Design-Tool nach oder sucht eine alte Datei, die nicht mehr zur Website passt. Man ändert sie dort. Dann überträgt jemand alles von Hand zurück in den Code und prüft, ob nichts verloren ging.

Im Browser ist schon alles da, woraus die Karte besteht: die echte Schrift, der echte Text, die echte Breite auf dem Handy. Für eine kleine Änderung ist die Seite selbst ein besserer Ausgangspunkt als eine Kopie.

## Ein echtes Beispiel von dieser Website

Auf unserer [Benchmark-Seite](https://mokt.dev/benchmark/) steht eine Tabelle mit Zeiten. Auf dem Handy war sie schwer zu lesen: „4 min 38 s (2 min 45 s to 8 min 14 s)“ brach in bis zu sechs Zeilen um, Reihe für Reihe.

In einem Entwurf übersieht man das leicht, weil man nur eine ordentliche Zeile zeichnet. Auf der echten Seite, mit echten Zahlen und Handybreite, sieht man es sofort.

Die Bitte an den Agenten kann so kurz sein:

> Öffne mokt.dev/benchmark in Handybreite. Die Zeiten in der Tabelle brechen in viele Zeilen um. Setz die Spanne in eine eigene Zeile unter die Zeit, kleiner und heller. Zeig mir vorher und nachher.

Der Agent hat die Seite mit Mokt geöffnet, die Änderung ausprobiert und beide Bilder gemacht:

![Dieselbe Tabelle auf dem Handy vor und nach der Änderung](/img/table-before-after.webp)

Die Tabelle wurde 2,5-mal kürzer: 683 px statt 1675 px. Bis dahin hatte sich auf der Website nichts geändert, es war nur ein Versuch im Browser des Agenten. Danach kam dieselbe Änderung in den Code, und die Tabelle auf der Website sieht jetzt aus wie auf dem rechten Bild.

## So geht es auf Ihrer Website

1. **Verbinden Sie Mokt mit Ihrem Agenten.** Das geht mit Claude Code, Codex, Cursor und anderen. Die Installation steht auf der [Hauptseite](https://mokt.dev/).
2. **Zeigen Sie das Element.** Klicken Sie in der [Chrome-Erweiterung](https://mokt.dev/extension/) auf **An KI senden** (Share with AI), wählen Sie das Element und fügen Sie das Ergebnis in den Chat ein. Oder nennen Sie Seite und Element einfach mit Worten.
3. **Bitten Sie um die Änderung.** Sagen Sie, was stört, so wie Sie es einem Kollegen sagen würden: „auf dem Handy schwer zu lesen“, „mach eine dunkle Version“, „der Button geht unter“.
4. **Ansehen und nachbessern.** Lassen Sie sich vorher und nachher zeigen, auch in Handybreite. Hier die Meinung zu ändern, kostet nichts.
5. **In den Code übernehmen.** Bitten Sie den Agenten um dieselbe Änderung in Ihrem Projekt und um einen Vergleich mit der Version, die Ihnen gefallen hat.

## Was für den letzten Schritt nötig ist

Eine Änderung im Browser hält, bis die Seite neu lädt. Damit sie bleibt, braucht der Agent den Quellcode der Website. Liegt das Projekt auf Ihrem Computer, kann er das sofort erledigen. Wenn nicht, geben Sie die Bilder und die neuen Stile an die Person weiter, die den Code hat.

## Wie Product Designer im Team direkt in den Code gehen

Viele Designer fragen, wie man das im Team organisiert: mit KI direkt im Code gestalten, an Figma vorbei oder zusammen mit Figma. Den Code zu schreiben ist oft der leichtere Teil. Schwieriger ist es, die Entwickler nicht zu überraschen. Eine Reihenfolge, bei der alle Bescheid wissen:

1. **Beginnen Sie mit Änderungen an bestehenden Seiten.** Abstände, Zustände, eine Karte, die auf dem Handy bricht. Das ist klein und leicht zu prüfen.
2. **Einigen Sie sich auf der echten Seite.** Der Designer probiert die Änderung dort aus und zeigt vorher und nachher.
3. **Übergeben Sie etwas, das Entwickler prüfen können.** Bilder mit genauen Stilen oder einen Pull Request wie jeden anderen.
4. **Nutzen Sie vorhandene Komponenten.** Lassen Sie den Agenten [dieselbe Komponente in Ihrem Code suchen](https://mokt.dev/blog/find-the-same-component-in-your-code/) (Artikel auf Englisch), bevor er eine neue schreibt.
5. **Lassen Sie die Entscheidung bei den Entwicklern.** Was ins Produkt kommt, entscheiden sie.

Figma bleibt für das, was es gut kann. Das eine schließt das andere nicht aus.

## Wann ein Design-Tool weiterhin besser passt

- Sie beginnen etwas Neues, und es gibt noch keine Seite.
- Sie möchten zehn verschiedene Richtungen nebeneinander legen.
- Ihr Team bespricht und genehmigt Entwürfe dort.

Wenn die Seite schon funktioniert, beginnen Sie mit der Seite.

## FAQ

### Kann ich das Design einer Website ohne Figma ändern?

Ja, wenn es die Seite schon gibt. Ein KI-Agent mit einem Browser-Werkzeug wie Mokt probiert die Änderung auf der echten Seite aus und zeigt vorher und nachher. Damit sie bleibt, braucht der Agent Zugriff auf den Code der Website.

### Können Product Designer auf Figma verzichten und mit KI direkt im Code gestalten?

Bei Änderungen an bestehenden Seiten ja. Der Designer probiert die Änderung mit dem Agenten auf der echten Seite aus und gibt den Entwicklern einen Pull Request oder Bilder mit genauen Stilen. Für neue Ansichten und den Vergleich vieler Varianten ist ein Design-Tool weiterhin praktisch.

### Muss ich CSS können?

Nein. Sie sagen, was stört, und sehen sich das Ergebnis an. Die Stile schreibt der Agent.

### Sehen Besucher die Änderungen, während ich sie ausprobiere?

Nein. Der Versuch läuft nur im Browser auf Ihrem Computer. Besucher sehen die Änderung erst, wenn sie im Code ist und die Website veröffentlicht wurde.

### Kann ich eine Änderung auf einer fremden Website ausprobieren?

In Ihrem eigenen Browser ja, zum Beispiel um zu verstehen, wie eine Seite gebaut ist. Auf der Website selbst ändert sich nichts. Veröffentlichen Sie fremdes Design nicht als Ihr eigenes.

## Quelle

Das Beispiel entstand am 2. Januar 2027 auf mokt.dev/benchmark mit Mokt MCP 1.1.5 bei 390 px Breite. Mokt ist unser eigenes Werkzeug.
