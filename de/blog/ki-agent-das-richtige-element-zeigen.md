# Wie man dem KI-Agenten genau das richtige Element zeigt, statt es zu beschreiben

2027-01-02 · https://mokt.dev/de/blog/ki-agent-das-richtige-element-zeigen/

Klicken Sie das Element im Browser an und fügen Sie den Verweis darauf in den Chat ein. Der Agent bekommt die Adresse der Seite und die genaue Stelle des Elements, und Sie schreiben nur noch, was sich ändern soll. In der Mokt-Erweiterung für Chrome ist das der Button **An KI senden** (Share with AI).

## Warum sich ein Element schwer beschreiben lässt

Sehen Sie sich den Installationsbereich auf [unserer eigenen Website](https://mokt.dev/#start) an. Dort stehen zwei Befehle, jeder mit einem Button „Copy“. Im Code der Seite gibt es sechs solche Buttons, weil jeder Agent einen eigenen Tab mit Befehlen hat.

Versuchen Sie nun, eine Änderung an einem davon zu erbitten: „der Copy-Button, der zweite, nein, im Claude-Tab, unter dem Text“. Sie wissen genau, welchen Sie meinen. Der Agent muss raten.

Ein Screenshot hilft nur teilweise. Er zeigt, wie der Button aussieht, aber nicht, wo er in der Seite steckt.

## Wie so ein Verweis aussieht

Hier ist der zweite Button im Browser ausgewählt:

![Der zweite Copy-Button ist auf der Seite ausgewählt](/img/share-with-ai-pick.webp)

Und das landet in der Zwischenablage:

```
Mokt pointer · https://mokt.dev/ · "Mokt — See it. Mokt it." · tab 1161392449
1. button "Copy" · 67×36 · div.end-pane:nth-of-type(2) > details.end-more > div.cmd:nth-of-type(2) > button.btn.cp
```

Die erste Zeile ist die Seite. Die zweite ist das Element: was es ist, was darauf steht, wie groß es ist und wo genau es sitzt. Mehr wird nicht kopiert, weder der Code der Seite noch ein Screenshot.

Danach schreiben Sie die Bitte mit eigenen Worten:

> Dieser Button soll nach dem Klick zwei Sekunden lang ein Häkchen zeigen.

## So geht es

1. **Installieren Sie die [Mokt-Erweiterung für Chrome](https://mokt.dev/extension/)** und verbinden Sie sie mit Ihrem Agenten. Die Erweiterung zeigt die Schritte.
2. **Öffnen Sie die Seite**, Ihre eigene Website oder eine lokale Adresse.
3. **Klicken Sie auf „An KI senden“ und dann auf das Element.** Liegt der Rahmen auf der falschen Ebene, kommen Sie mit den Pfeiltasten eine Ebene höher oder tiefer.
4. **Sie brauchen mehrere Elemente?** Halten Sie die Umschalttaste und klicken Sie jedes an. Sie bekommen Nummern, und Sie können schreiben: „mach 1 so wie 2“.
5. **In den Chat einfügen und ergänzen, was Sie möchten.**

Läuft Ihr Projekt im Entwicklungsmodus, kann der Verweis auch den Namen der Komponente und ihre Datei enthalten. Dann geht der Agent direkt an die richtige Stelle im Code.

## Wann Worte reichen

Hat die Seite eine große Überschrift und soll sie kürzer werden, sagen Sie es einfach. Zeigen hilft, wenn es mehrere ähnliche Elemente gibt, wenn etwas keinen Namen hat oder wenn Sie einen ganzen Satz bräuchten, um die Stelle zu erklären.

Auf Seiten mit langen Reihen gleicher Karten, etwa einem Videoraster, kann der Verweis auf mehrere Karten zugleich passen. Ergänzen Sie dort den Titel der Karte mit Worten.

## FAQ

### Wie sage ich Claude Code, welches Element ich meine?

Wählen Sie es im Browser mit einem Werkzeug aus, das einen Verweis kopiert, zum Beispiel „An KI senden“ in der Mokt-Erweiterung, und fügen Sie ihn in den Chat ein. Er enthält die Adresse der Seite und die genaue Stelle des Elements.

### Reicht ein Screenshot nicht?

Ein Screenshot zeigt, wie das Element aussieht. Er sagt nicht, wo es in der Seite oder im Code steckt. Der Verweis sagt es, mit wenigen Zeilen Text.

### Sendet die Erweiterung meine Seite irgendwohin?

Nein. Der Verweis landet in Ihrer Zwischenablage, und Sie entscheiden, wo Sie ihn einfügen.

### Funktioniert das mit Codex und anderen Agenten?

Ja. Der Verweis ist einfacher Text, Sie können ihn in jeden Chat einfügen. Um die Seite zu öffnen und das Element anzusehen, braucht der Agent eine Verbindung zu Mokt.

## Quelle

Das Beispiel entstand am 2. Januar 2027 auf mokt.dev mit der Mokt-Erweiterung für Chrome. Mokt ist unser eigenes Werkzeug.
