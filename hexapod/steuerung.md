# Penny mit dem Uno R3 in Betrieb nehmen

Der Uno bleibt für den ersten Lauf neben Penny und ist per USB mit dem Computer verbunden. Die Servos erhalten Strom aus einem eigenen Netzteil. Über den seriellen Monitor kannst du jeden Servo einzeln testen und danach einen oder vier Gangzyklen auslösen. Penny startet beim Einschalten in der Mittelstellung.

**Vor der Montage der Beine** erledigst du die Abschnitte 1 bis 3. Danach montierst du die Mechanik. Für die Feinjustierung und den ersten Lauf geht es mit Abschnitt 4 weiter.

## 1. Stromversorgung vorbereiten

Du brauchst einen Uno R3, ein USB-Datenkabel, drei für 5 V geeignete SG90-Positionsservos, Kabel, einen geeigneten Stromverteiler und eine abschaltbare, geregelte 5-V-Quelle für die Servos. Ein Labornetzteil mit Strombegrenzung eignet sich gut. Lass die Lehrkraft Spannung, zulässige Stromstärke und Polung prüfen. Halte den Schalter der Servoversorgung jederzeit erreichbar.

Dimensioniere Netzteil, Verteiler und Zuleitung nach der Summe der Blockierströme der drei Servos mit etwas Reserve. Wenn im Datenblatt beispielsweise 0,8 A Blockierstrom je Servo stehen, brauchst du insgesamt 3 × 0,8 A = 2,4 A. Eine 5-V-Quelle mit 3 A bietet in diesem Beispiel 0,6 A Reserve. Prüfe den tatsächlichen Wert deiner Modelle. Er kann bei anderen SG90 abweichen. [Arduino erklärt die Stromaufnahme unter Last.](https://docs.arduino.cc/learn/electronics/servo-motors/)

> [!WARNING]
> Die rote Servoleitung gehört an den externen 5-V-Pluspol. Halte diesen Pluspol vom Uno getrennt. Ein 9-V-Block, der 5-V-Pin des Uno und das kleine Steckbrett-Netzteil aus dem Starter-Kit sind für diese Dreiergruppe ungeeignet. Bei einem blockierten Bein oder anhaltend lautem Brummen sofort die Servoversorgung abschalten.

## 2. Die drei Servos anschließen

![Anschlussplan der drei Servos an Uno R3, externe 5 V und gemeinsame Masse](verdrahtung.svg)

Zieh das USB-Kabel ab und schalte die Servoversorgung aus. Richte Penny mit dem Kopf von dir weg aus. Links und rechts beziehen sich immer auf die Laufrichtung. Markiere jeden Servostecker mit seiner Nummer.

| Nr. | Antrieb | Signalleitung zum Uno | Was bewegt sich später? |
| --- | --- | --- | --- |
| 1 | Servo hinten links | D9 | Linkes Hinterbein und über die Schubstange das linke Vorderbein |
| 2 | Servo hinten rechts | D10 | Rechtes Hinterbein und über die Schubstange das rechte Vorderbein |
| 3 | Servo vorn mit waagerechter Welle | D6 | Mittleres Beinpaar als gemeinsame Wippe |

1. Prüfe die Kabelfarben am Datenblatt des Servos. Meist ist **Braun oder Schwarz** die Masse, **Rot** die Versorgung und **Orange, Gelb oder Weiß** das Signal.
2. Schließe alle drei Masseleitungen am Minusverteiler der externen Quelle an. Verbinde diesen Verteiler zusätzlich mit einem **GND**-Pin des Uno. Über diese gemeinsame Masse haben alle drei Signale denselben Bezugspunkt. [Adafruit zeigt die drei Servoanschlüsse.](https://learn.adafruit.com/using-servos-with-circuitpython/hardware)
3. Verbinde die roten Leitungen über den Plusverteiler mit dem externen **+5-V-Ausgang**. Der Motorstrom fließt direkt über die Verteiler. Nutze dafür ausreichend belastbare Klemmen und Leitungen.
4. Verbinde die einzelnen Signalleitungen wie in der Tabelle mit dem Uno. Die Anschlüsse tragen auf dem Board die Zahlen 9, 10 und 6. Prüfe den gesamten Plan, bevor du Strom einschaltest.

## 3. Programm übertragen und Nullstellung finden

1. Lass die Beine und Servohebel zunächst ab. Lege die Servos so hin, dass sich die Abtriebswellen frei drehen können. Schalte die Servoversorgung noch nicht ein.
2. Verbinde den Uno per USB. Öffne [Penny_Uno.ino](Penny_Uno/Penny_Uno.ino) in der Arduino IDE. Der Ordner dazu heißt ebenfalls `Penny_Uno`. Falls `Servo.h` fehlt, installiere im Bibliotheksverwalter [Servo von Arduino](https://github.com/arduino-libraries/Servo).
3. Wähle **Arduino Uno** aus dem Paket **Arduino AVR Boards** und den passenden USB-Port. Klicke auf **Hochladen**.
4. Öffne den **seriellen Monitor** und wähle **115200 Baud**. Sende `?`. Du siehst die Befehle und die eingestellten Korrekturen. Der Monitor darf einen Zeilenumbruch anhängen.
5. Schalte die Servoversorgung ein. Alle drei Servos fahren in ihre Mitte. Im unveränderten Programm erhalten sie dafür Impulse von 1500 µs. Die Welle eines bereits zentrierten Servos bewegt sich dabei kaum.
6. Sende `1`, dann separat `t`. Nur der linke Antrieb darf kurz in beide Richtungen drehen. Warte auf `Neutral. Bereit.` und wiederhole den Test für `2` und `3`. Prüfe, ob die Nummern zu den Signalleitungen passen.
7. Sende `n` und warte auf `Neutral. Bereit.`. Schalte zuerst die Servoversorgung aus und ziehe dann USB ab. Stecke die Beine bzw. Hebel in der vorgesehenen Stellung auf. Halte dabei die Wellen möglichst in der zuvor angefahrenen Stellung und drehe sie nicht mit Gewalt.

**Kontrolle der Mechanik**  
Von oben gesehen stehen die seitlichen Beinschenkel ungefähr rechtwinklig zur Längsachse. Vorder- und Hinterbein jeder Seite sind parallel. Beide mittleren Füße stehen gleich hoch. Falls ein Bein deutlich schief steht, korrigiere seine Position auf der Verzahnung bei abgeschaltetem Strom.

## 4. Die Beine fein ausrichten

Stütze das Chassis mittig auf einem stabilen kleinen Sockel ab. Alle sechs Füße und beide Schubstangen brauchen freien Platz. Verbinde den Uno mit USB, öffne den Monitor und schalte dann die Servoversorgung ein.

| Eingabe | Wirkung |
| --- | --- |
| `1`, `2`, `3` | Linke Seite, rechte Seite oder Mitte auswählen |
| `t` | Gewählten Servo langsam in beide Richtungen bewegen und zentrieren |
| `+` oder `-` | Nullstellung des gewählten Servos um 10 µs ändern, bis höchstens ±100 µs |
| `u` | Bewegungsrichtung des gewählten Servos für Test und Gang umkehren |
| `?` | Auswahl, Korrekturen und Richtungen anzeigen |
| `e` | Einen Gangzyklus ausführen und wieder zentrieren |
| `g` | Vier Gangzyklen ausführen und wieder zentrieren |
| `s` | Bewegung abbrechen und die letzte Sollposition halten |
| `n` | Langsam zur eingestellten Mitte fahren und die Steuerung wieder freigeben |

Sende immer ein Zeichen auf einmal. Während der Bewegung sind nur `s`, `n` und `?` verfügbar. Nach `s` bleiben die Servos unter Strom. Bei einer Blockade schaltest du direkt das Servonetzteil ab.

**Beispiel für die linke Seite**  
Sende `1`, dann einmal `+`. Wird die Stellung besser, korrigiere bei Bedarf in derselben Richtung weiter. Wird sie schlechter, geh mit `-` zurück. Sende `t` und prüfe, ob die Schubstange das Vorderbein ohne Klemmen mitnimmt. Wiederhole die Prüfung rechts und an der mittleren Wippe. Bei einer groben Fehlstellung hilft es, das Bein stromlos um einen Zahn umzusetzen.

**Einstellungen behalten**  
Die Änderungen gelten bis zum nächsten Reset. Auch das erneute Öffnen des seriellen Monitors kann den Uno zurücksetzen. Sende nach der Justage `?` und notiere beide Dreiergruppen. Trage die ausgegebenen Werte oben im Sketch bei `TRIMM_US` und `RICHTUNG` jeweils in der Reihenfolge **links, rechts, Mitte** ein. Schalte die Servoversorgung vor dem erneuten Hochladen aus. Prüfe danach mit `?`, ob die Werte stimmen.

## 5. Erster Gangzyklus

1. Lass Penny zunächst auf dem Sockel. Sende `e` und beobachte den Ablauf. Die Wippe kippt, die beiden Seitenpaare schwenken gegenläufig, die Wippe kippt zur anderen Seite und die Beinpaare schwenken zurück. Zum Schluss stehen alle Beine wieder mittig.
2. Wenn sich alle Gelenke frei bewegen, schalte die Servoversorgung aus. Stelle Penny auf eine ebene, griffige Fläche mit Abstand zur Tischkante. Führe die Kabel von oben mit genügend Spiel nach. Sorge dafür, dass keine Schubstange an einem Kabel hängen bleibt.
3. Schalte die Servoversorgung ein und sende erneut `e`. Die mittlere Wippe verlagert das Gewicht so, dass sich jeweils zwei Seitenbeine und der gegenüberliegende mittlere Fuß abstützen. Beobachte die Füße von der Seite.
4. Erst wenn der Einzeldurchlauf funktioniert, sende `g`. Penny führt vier Zyklen aus und bleibt dann stehen. Die Strecke hängt von Untergrund, Ausschlag und Kabelzug ab. Diese Version erkennt keine Hindernisse.
5. Zum Ausschalten `n` senden, die Rückkehr zur Mitte abwarten, dann die externe Servoversorgung abschalten und USB abziehen.

### Wenn etwas nicht stimmt

| Beobachtung | Nächster Test |
| --- | --- |
| Im Monitor erscheinen unlesbare Zeichen. | 115200 Baud und den USB-Port prüfen. |
| Ein Servo zittert oder der Uno startet neu. | Abschalten. Gemeinsame Masse, Steckkontakte und die Spannung der Servoversorgung unter Last prüfen lassen. |
| Ein Servo brummt stark oder bewegt sich kaum. | Sofort abschalten. Gelenkschrauben, Freigängigkeit, Einbaulage und Nullstellung prüfen. |
| Beide Seitenpaare schwenken gleichzeitig nach vorn. | Mit `1`, `t` und anschließend `2`, `t` einzeln prüfen. Bei gleicher Schwenkrichtung der Füße die Richtung eines Seitenservos mit `u` umkehren. |
| Die Beinpaare laufen gegenläufig, aber Penny geht rückwärts. | `3` wählen, `u` senden und mit `e` die umgekehrte Kippfolge prüfen. |
| Die Füße schleifen trotz korrekter Ausrichtung. | Kabel entlasten und die Wippe prüfen. Wenn sie frei läuft, im Sketch nur den dritten Wert von `HUB_US` in Schritten von 10 µs erhöhen. Vor jedem Upload die Servoversorgung ausschalten und danach auf dem Sockel testen. Die Software begrenzt den Ausschlag auf 180 µs je Richtung. |

### Hintergrund zum Gang

Die [Gangfolge von Penny #3](https://github.com/ssloy/penny#gait-sequences) verwendet vier abwechselnde Phasen. Der Uno-Sketch ergänzt einen langsamen Übergang aus der Mitte und zurück. Er verwendet bewusst kleine Anfangsausschläge. Die [Originalelektronik](https://github.com/ssloy/penny#the-motherboard) mit ATmega8 und Infrarotsensoren ist dafür entbehrlich.

Der Sketch wurde mit dem AVR-Werkzeugsatz für den Uno R3 und der Servo-Bibliothek 1.3.0 kompiliert. Softwaretests haben die Sollwerte der Einzelfahrten, die Gangfolge, den Stopp und die Trimmung geprüft. Der praktische Aufbau und die Laufbewegung müssen am gedruckten Modell erprobt werden.
