# Wie man prüft, ob eine Website dem Design entspricht, wenn der KI-Agent „fertig“ sagt

2027-01-02 · https://mokt.dev/de/blog/website-mit-dem-design-vergleichen/

Fragen Sie den Agenten nicht, ob die Seite dem Design entspricht. Geben Sie ihm das Design als Bild, geben Sie ihm die Seite und bitten Sie um eine Liste der Unterschiede mit Zahlen. Danach entscheiden Sie, was korrigiert wird und was bleibt.

## Warum „fertig“ nicht reicht

Ein Agent, der die Seite selbst geschrieben hat, lässt sich leicht überzeugen, dass alles stimmt. Er sieht sich einen Screenshot an, erkennt dieselben Blöcke in derselben Reihenfolge und sagt „fertig“. Eine Schrift, die 2 px abweicht, ein etwas anderes Grau oder eine verrutschte Kopfzeile sind so schwer zu sehen. Sie finden sie später, mit dem Auge, einzeln.

Ein Vergleich arbeitet anders. Er legt beide Bilder nebeneinander, geht die ganze Seite durch und nennt jede Stelle, die abweicht.

## Eine echte Prüfung unserer eigenen Seite

Wir haben [eine Tabelle auf unserer Benchmark-Seite geändert](https://mokt.dev/de/blog/website-design-aendern-ohne-figma/), nachdem wir die Änderung im Browser ausprobiert hatten. So gab es ein Bild der Seite mit der Änderung, die uns gefiel, und die Seite, die online ging. Wir baten den Agenten, beide zu vergleichen:

> Vergleiche dieses Bild mit mokt.dev/benchmark bei 390 px Breite. Liste die Unterschiede auf, die größten zuerst.

Auf dem Handy ist die Seite 8586 px hoch. Mokt ging sie ganz durch und fand drei echte Unterschiede:

- **Die Kopfzeile der Tabelle rutschte 24 px nach unten.** Im Code ist sie unten ausgerichtet, auf dem Bild war sie oben.
- **Der kleine graue Text wurde dunkler:** aus `#646462` wurde `#5e5d59`. Wir hatten das Grau der Website genommen statt eines durchsichtigen Schwarz.
- **Der Hinweis unter der Tabelle lautete anders.** Früher stand dort, die Spanne stehe in Klammern, und Klammern gibt es nicht mehr.

Außerdem markierte er einige Aufzählungspunkte, deren Rand etwas anders gezeichnet war. Das ist kein Unterschied im Design.

![Die Kopfzeile der Tabelle: links auf dem gewählten Bild, rechts auf der Website](/img/design-check-header.webp)

Diesmal war keiner der drei ein Fehler, also haben wir sie behalten. Aber auf die ersten beiden hatte niemand hingewiesen. Wir erfuhren davon aus der Liste und nicht von einem Besucher.

## So prüfen Sie Ihre Seite

1. **Exportieren Sie das Design als PNG.** Aus Figma oder einem anderen Tool, die ganze Seite, in der Breite, die Sie prüfen, zum Beispiel 390 oder 1440.
2. **Geben Sie dem Agenten das Bild und die Adresse der Seite.** Eine lokale Adresse wie `http://localhost:3000` geht auch.
3. **Bitten Sie um Unterschiede, nicht um eine Meinung.** Eine fertige Bitte steht weiter unten.
4. **Gehen Sie die Liste selbst durch.** Manche Unterschiede sind Fehler, manche sind Entscheidungen. Sagen Sie dem Agenten, was was ist.
5. **Lassen Sie die Fehler beheben und noch einmal vergleichen.** Beginnen Sie oben: Ein fehlender Block verschiebt alles darunter.

Die Bitte für Schritt 3:

> Vergleiche design.png mit http://localhost:3000 bei 1440 px Breite. Liste die Unterschiede mit Werten auf. Korrigiere noch nichts.

## Was ein Bild nicht zeigt

Ein Bild zeigt eine Breite und einen Zustand. Es sagt nichts über Hover, offene Menüs, Fehlermeldungen oder andere Bildschirmgrößen. Prüfen Sie das getrennt: Lassen Sie den Agenten jeden Zustand öffnen und ein Bild davon machen.

Auch Größen und Farben werden aus den Pixeln des Bildes gemessen. Ist das Original eine laufende Seite, vergleichen Sie die beiden Seiten direkt. Dann liest der Agent die genaue Schrift, Größe und Farbe auf beiden.

## FAQ

### Kann ein KI-Agent eine Website mit einem Figma-Design vergleichen?

Ja. Exportieren Sie das Design aus Figma als PNG und geben Sie es einem Agenten mit einem Werkzeug, das Bilder mit Seiten vergleicht, zum Beispiel Mokt. Der Agent liefert eine Liste der Stellen, die abweichen, mit Größen, Positionen und Farben.

### Muss die Seite genau dem Design entsprechen?

Nein. Die Liste der Unterschiede hilft bei Entscheidungen. Echter Text ist länger als im Entwurf, und manches wird absichtlich geändert. Wichtig ist, dass Sie davon wissen.

### Kann ich eine Seite prüfen, die noch nicht veröffentlicht ist?

Ja. Mokt läuft auf Ihrem Computer und öffnet deshalb auch lokale Adressen wie localhost.

### Warum nicht einfach zwei Screenshots ansehen?

Bei einem kleinen Block reicht das oft. Auf einer langen Seite übersehen Menschen und KI-Modelle kleine Verschiebungen und ähnliche Farben leicht.

## Quelle

Die Prüfung fand am 2. Januar 2027 auf mokt.dev/benchmark mit Mokt MCP 1.1.5 bei 390 px Breite statt. Mokt ist unser eigenes Werkzeug.
