# Otto Quad · Mechanik des Bigger Design

Bau zuerst die Ecke **vorne rechts** vollständig auf. Prüfe, ob die Servos in ihre Aufnahmen passen, ob die weißen Hebel unter den kleinen Bügeln sitzen und ob beide Gelenke frei laufen. Wiederhole die Arbeit an den anderen drei Ecken erst nach dieser Probe.

Der **Hüftservo sitzt am Rumpf** und schwenkt das ganze Bein vor und zurück. Der **Fußservo sitzt in der gedruckten Hüfte** und hebt oder senkt den Fuß. Das grüne Druckteil aus der Datei `legs_flat` ist der komplette Unterschenkel einschließlich Fuß.

## 1. Teile bestimmen und den Rumpf ausrichten

Lege den Rumpf mit der Öffnung nach oben vor dich. Suche den eingeprägten Pfeil im Boden. **Seine Spitze zeigt nach vorn**, dorthin schauen später die Augen. Dreh den Rumpf so, dass die Pfeilspitze von dir weg zeigt. Damit ist Ottos rechte Seite auch deine rechte Seite.

| Datei | Datei je Roboter verwenden | Ergebnis |
|---|---:|---|
| `ottoquadbigger_body.stl` | 1 | 1 Rumpf mit vier Servoaufnahmen |
| `ottoquadbigger_head.stl` | 1 | 1 Kopf mit zwei runden Öffnungen |
| `ottoquadbigger_hips.stl` | 2 | 2 Hüften A und 2 Hüften B |
| `ottoquadbigger_legs_flat.stl` | 2 | 2 Beine A und 2 Beine B |
| `ottoquadbigger_pins.stl` | 1 | 8 runde Gegenlagerstifte |

Insgesamt sind es **18 Druckteile**. Die beiden Hüften und die beiden Beine liegen jeweils schon als gespiegeltes Paar in ihrer Datei. Die Bezeichnungen A und B gelten für diese Anleitung. Bei unveränderter Drucklage und Draufsicht mit +Y nach oben liegt A links und B rechts.

**So erkennst du A und B auch nach dem Abnehmen vom Druckbett**

Lege die Teile flach wie beim Druck hin. Vergleiche die großen runden Löcher an den Enden der beiden Gabelarme. Die Wange mit dem kleinen aufgesetzten Bügel hat die kleinere Bohrung. Der Bügel hält später die Spitze des weißen Servohebels.

| Teil | So liegt es vor dir | Typ A | Typ B |
|---|---|---|---|
| Hüfte | Rechteckige Servotasche von dir weg, offene Gabel zu dir | Bügel rechts | Bügel links |
| Bein | Fuß zu dir, offene Gabel von dir weg | Bügel links | Bügel rechts |

Lege vier Paare bereit. Zu einer Hüfte A gehört ein Bein A, zu einer Hüfte B ein Bein B. Markiere beide Kabel pro Ecke, bevor du die Motoren einbaust.

| Ecke aus Sicht des Roboters | Paar | Hüftservo am Rumpf | Fußservo in der Hüfte | Welle des Fußservos bei gerader Hüfte |
|---|---|---|---|---|
| Vorne rechts · VR | A + A | D2 | D3 | nach vorn |
| Hinten rechts · HR | B + B | D4 | D5 | nach hinten |
| Hinten links · HL | A + A | D6 | D7 | nach hinten |
| Vorne links · VL | B + B | D8 | D9 | nach vorn |

## 2. Werkzeug, Befestigung und Passprobe

Lege acht SG90-Positionsservos, acht passende einarmige Servohörner, die acht kleinen Schrauben für die Wellen und je zwei Befestigungsschrauben für die Gehäuselaschen bereit. Für acht Servos sind das **16 Gehäuseschrauben und 8 Wellenschrauben**. Verwende die zum jeweiligen Servo mitgelieferten Schrauben. Die lange Gehäuseschraube kann im Wellengewinde das Getriebe beschädigen.

Du brauchst außerdem einen kleinen Kreuzschlitzschraubendreher, eine feine Feile, Klebeband zum Beschriften und möglichst einen Messschieber. Entferne lose Fäden und Grate besonders an den beiden kleinen Bügeln, den Servotaschen und den Lagerflächen.

| Stelle | Ungefähres Maß aus den fünf STL-Dateien | Was passen muss |
|---|---|---|
| Servotasche | 23,5 × 12,4 mm | Gehäuse ohne Spreizen der dünnen Wände |
| Große Gabelbohrung | Ø 10,4 mm | Dicker Stiftteil mit Ø 10 mm muss drehbar bleiben |
| Gegenlager in der festen Aufnahme | Ø 7 mm | Kurzer Stiftansatz mit Ø 6,7 mm |
| Kleine Gabelbohrung | Ø 7,2 mm | Nabe des weißen Servohebels |
| Haltebügel | ca. 5,6 mm breit und 2,1 mm hoch innen | Schmaler Arm des Servohebels |
| Augen im Kopf | Ø 16,3 mm, Mittenabstand ca. 26,5 mm | Die beiden Schallkapseln des optionalen HC-SR04 |

Probiere einen Servo in einer Rumpftasche und einen in einer Hüfte aus. Die Laschen sollen satt aufliegen, die beiden Schraubenlöcher müssen fluchten. Die gleichen Typenbezeichnungen garantieren bei Nachbauten keine identischen Gehäuse oder Servohörner. Bei einem zu breiten Hebel zuerst die anderen mitgelieferten Hebel vergleichen. Wenn ein Gehäuse nicht passt, vor dem Weiterbauen die Maße am Druck prüfen.

## 3. Motoren vor der Montage zentrieren

1. Lass zunächst alle weißen Hebel ab. Verbinde die gekennzeichneten Servos nach dem Verdrahtungsplan. Der Uno erhält USB-Strom. Die Servos benötigen eine ausreichend belastbare eigene 5-V-Versorgung mit gemeinsamer Masse zum Uno.
2. Lade den Sketch `Otto_Quad.ino` hoch. Öffne den seriellen Monitor mit **115200 Baud**. Schalte die Servoversorgung ein und sende `n`. Im unveränderten Sketch fahren alle acht Servos auf **1500 µs**.
3. Wähle mit `2` den ersten Servo und sende danach `t`. Prüfe, ob der Motor mit der Markierung D2 reagiert. Wiederhole den Test für D3 bis D9. Sende jedes Zeichen einzeln und warte zwischendurch, bis der jeweilige Test abgeschlossen ist.
4. Sende erneut `n`. Sobald alle Wellen stehen, schalte die Servoversorgung aus und trenne USB. Behalte die Stellung der Wellen bei.

> Die Montage erfolgt in der **Mittelstellung**. Erst der spätere Befehl `h` spreizt die vorderen Hüften nach vorn und die hinteren nach hinten. Die gespreizte Standansicht im 3D-Modell ist deshalb keine Schablone für die Stellung der Hüften beim Aufstecken.

## 4. Hüftservos in den Rumpf einsetzen

Setze zuerst D2 in die Aufnahme vorne rechts. Die Ausgangswelle zeigt nach oben. Der runde Getriebeaufsatz liegt am **vorderen** Ende des Motorgehäuses. Bei D8 gilt dasselbe. Die beiden hinteren Servos D4 und D6 drehst du so, dass ihre Wellen am **hinteren** Ende liegen.

1. Führe das Kabel seitlich aus der dafür offenen Stelle heraus. Halte die runde Gegenlageröffnung am Boden der Tasche frei.
2. Setze das Gehäuse ganz in die Aufnahme. Stecke die zwei Befestigungsschrauben durch die Laschen und ziehe sie von Hand abwechselnd an. Stoppe, sobald die Laschen anliegen. Das Gehäuse darf sich beim Anziehen nicht verformen.
3. Prüfe von unten, ob die runde Bohrung genau gegenüber der Welle liegt. Die gedachte Drehachse verläuft senkrecht durch den Servo.

**Kontrolle** · Auf jeder Körperseite haben die beiden Wellen den größtmöglichen Abstand voneinander. Die Kabel liegen neben den Gehäusen und werden von keiner Schraube erfasst.

## 5. Die beiden Seiten eines Gelenks verbinden

Alle acht Gelenke arbeiten nach demselben Prinzip. Auf einer Seite treibt die verzahnte Welle den weißen Hebel an. Auf der Gegenseite stützt der runde Druckstift die Gabel. Übe diese Reihenfolge zuerst an der Hüfte vorne rechts.

1. **Gabel ansetzen.** Führe die offene Gabel der Hüfte A von der rechten Seite über D2. Die Wange mit Bügel und kleiner Bohrung liegt oben an der Welle. Die Wange mit der großen Öffnung liegt unten am Boden der Servotasche. Halte die Hüfte gerade seitlich vom Rumpf weg.
2. **Lagerstift einsetzen.** Stecke den kurzen, dünneren Ansatz des Stifts von unten durch die große Gabelöffnung in die kleinere Bohrung im Taschenboden. Sein breiter zylindrischer Teil bleibt in der großen Gabelöffnung. Die flache Stirnseite zeigt von der Tasche weg. Der Stift ist eine zweite Lagerstelle, keine Schraube.
3. **Stiftsitz prüfen.** Halte die Gabel fest und kippe den ausgeschalteten Aufbau vorsichtig über der Arbeitsfläche. Der Stift muss in der festen Aufnahme bleiben und die Gabel muss sich um den dicken Teil drehen können. Es gibt im Stift kein durchgehendes Schraubloch. Fällt er heraus, prüfe zuerst Grate, Maße und die Passung eines zweiten Stifts. Bei zu losem Sitz muss der kurze Ansatz passend nachgearbeitet oder neu gedruckt werden. Setze den Roboter erst mit gesicherten Stiften in Bewegung.
4. **Hebel einführen.** Schiebe das schmale Ende des weißen einarmigen Servohebels von der runden Bohrung aus unter den kleinen Bügel. Seine verzahnte Nabe zeigt durch das kleine Loch zur Welle. Der freie Arm verläuft vom Rumpf in Richtung Fußservo.
5. **Verzahnung sichern.** Setze die Nabe auf die Welle, ohne den Servo zu verdrehen. Wähle den Zahn, bei dem die Hüfte in der Draufsicht möglichst rechtwinklig vom Körper absteht. Drehe die kurze Original-Wellenschraube in die Mitte des Hebels. Der Hebel muss auf der Welle sitzen und darf nicht aus dem Bügel herausrutschen.

**Kontrolle** · Die gegenüberliegenden Lager liegen auf derselben Achse. Beide Gabelwangen sind parallel. Der Servohebel wird vom Bügel mitgenommen und der Stift bleibt an seinem Platz. Falls du die Gabel nur durch starkes Aufbiegen aufsetzen kannst, nimm den Stift heraus und setze zuerst die Gabel auf.

## 6. Fußservo und Bein ergänzen

1. Setze D3 in die rechteckige Tasche am freien Ende der Hüfte A. Die lange Seite des Gehäuses steht senkrecht, die beiden Laschen liegen übereinander. Die Welle sitzt **unten** und zeigt waagerecht nach **vorn**. Die Gegenlageröffnung zeigt nach hinten.
2. Führe die Leitung mit einem lockeren Bogen zurück zum Rumpf. Lass so viel Spiel, dass sie bei beiden Hüftstellungen frei bleibt. Befestige das Gehäuse mit zwei Schrauben an den Laschen.
3. Nimm das Bein A. Setze die Gabel über den Fußservo. Die Wange mit Bügel zeigt nach vorn zur Welle, die große runde Öffnung nach hinten zum Gegenlager. Setze den Stift diesmal waagerecht von hinten ein. Prüfe seinen Sitz wie im Abschnitt „Die beiden Seiten eines Gelenks verbinden“.
4. Halte die obere Gabel schräg nach außen und unten. Am Knick verläuft der Fuß wieder steiler nach unten zur Aufstandsfläche. Richte die kleine, flache Sohle möglichst parallel zur Tischfläche aus. Ein gerades Lineal unter den Füßen hilft dabei. Die Gabel liegt dann ungefähr **55° von der Senkrechten** entfernt. Das ist ein Winkel am Druckteil und kein Eingabewert für den Servo.
5. Schiebe den Hornarm durch den Bügel in Richtung Fuß. Drücke die Nabe auf die Welle und sichere sie mit der kurzen Wellenschraube.
6. Baue die anderen drei Ecken anhand der Tabelle zur Teilezuordnung auf. An den beiden Hinterbeinen zeigt die Hornseite des Fußservos nach hinten. Dort steckst du den Gegenlagerstift von vorn ein.

**Kontrolle** · Alle vier Hüften stehen in der Mittelstellung seitlich ab. Die Füße einer Seite zeigen in dieselbe Richtung nach außen und alle vier Sohlen erreichen etwa dieselbe Höhe. Die acht Leitungen und Stifte sind sichtbar oder gut erreichbar.

## 7. Kopf anpassen und den ersten Schritt testen

1. Probiere den Kopf zunächst leer aus. Seine offene Seite zeigt nach unten. Die beiden Augen schauen über die Spitze des Rumpfpfeils hinweg. Die seitlichen Rastnasen gehören in die beiden länglichen Fenster des Rumpfes. Führe die Nasen von innen an die Fenster und drücke die Seiten beim Aufsetzen nur leicht zusammen.
2. Wenn du einen HC-SR04 als Augen verwendest, setze die Platine von innen an die Front. Lass beide Kapseln gleich weit durch die Öffnungen ragen. Der Bewegungs-Sketch benötigt den Sensor nicht. Lass ihn für den ersten Test ohne elektrische Verbindung. Ein locker sitzendes Modul muss vor dem Laufen sicher gehalten oder herausgenommen werden.
3. Für den Aufbau mit externem Uno kann der Kopf beim ersten Laufversuch offen bleiben. Lege alle Kabel zugfrei über eine freie Öffnung. Sitzt eine Leitung auf der Gehäusekante oder klemmt an einer Rastnase, nimm den Kopf wieder ab.
4. Stütze den Rumpf auf einem schmalen, standsicheren Sockel ab. Alle vier Beine brauchen freien Bewegungsraum. Verbinde USB, öffne den seriellen Monitor und schalte erst dann die Servoversorgung ein.
5. Sende `n`. Teste jede Ecke einzeln mit der Pin-Nummer und danach `t`. Die Hüfte soll zuerst nach vorn schwenken und der Fuß soll sich zuerst heben. Prüfe gleichzeitig, dass kein Stift herauswandert und kein Kabel straff wird. Bei Blockade oder anhaltendem Brummen sofort die Servoversorgung abschalten.
6. Sende auf dem Sockel `h` für den Stand und danach `e` für einen Gangzyklus. Erst wenn die Bewegung frei läuft, folgt derselbe Versuch auf ebenem Boden. Kleine Abweichungen korrigierst du nach der Steuerungsanleitung. Sitzt ein Bein deutlich schief, nimm bei abgeschalteter Versorgung den Servohebel ab und setze ihn einen Zahn versetzt wieder auf.

## Welche Vorlage gehört zu diesem Aufbau?

Die [Printables-Vorlage von Otto Robot](https://www.printables.com/model/167324-otto-diy-quadruped-robot) nennt auf den Seiten 4 und 5 der mitgelieferten Modellbeschreibung zwei Varianten. Diese Anleitung verwendet ausschließlich die fünf Dateien mit dem Namen `ottoquadbigger_`. Die Dateien mit `v13` oder `ax2` und `bx2` gehören zur kompakten Variante.

Die [Montagebilder von jarsoftelectrical](https://github.com/jarsoftelectrical/OTTOquad/tree/master/Assembly) zeigen die Orientierung der [Hüftservos](https://github.com/jarsoftelectrical/OTTOquad/blob/master/Assembly/Assembly_2.png), der [Fußservos](https://github.com/jarsoftelectrical/OTTOquad/blob/master/Assembly/Assembly_4.png) und der [einarmigen Servohebel](https://github.com/jarsoftelectrical/OTTOquad/blob/master/Assembly/Assembly_6.png). Die dort eingezeichneten grünen Lagerplatten unterscheiden sich von den acht runden Stiften im hier verwendeten Bigger-Design-Satz.

Die Maße, die Stiftrichtung und die Zuordnung der Spiegelteile wurden an den gelieferten STL-Dateien ermittelt. Die tatsächliche Klemmung, das Spiel der Gelenke und die Gangbewegung sind am gedruckten Aufbau zu prüfen.
