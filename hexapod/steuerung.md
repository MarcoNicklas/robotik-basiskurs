# Otto Quad mit dem Uno R3 in Betrieb nehmen

Dieser Aufbau steuert die acht Gelenke des **Otto Quad Bigger Design**. Für den ersten Versuch bleibt der Uno am USB-Kabel neben dem Roboter. Die Servos erhalten Strom aus einer eigenen Quelle. Für den hier beschriebenen Test brauchst du keine Sensoren und keine Funkverbindung.

**Vor dem Aufstecken der Beine** bearbeitest du die Abschnitte 1 bis 3. Anschließend montierst du die Gelenke und setzt in Abschnitt 4 fort.

## 1. Stromversorgung vorbereiten

Du brauchst einen Uno R3 mit USB-Datenkabel, acht für 5 V geeignete SG90-Positionsservos, Signalkabel, belastbare Stromverteiler für Plus und Minus und eine abschaltbare, geregelte 5-V-Quelle für die Servos. Ein Labornetzteil mit Strombegrenzung eignet sich zum Testen. Lass die Lehrkraft Spannung, zulässige Stromstärke, Leitungen und Polung prüfen. Halte den Schalter der Servoversorgung jederzeit erreichbar.

Dimensioniere die 5-V-Quelle und ihre Verteilung nach den **Blockierströmen deiner Servos**. Dieser Strom fließt, wenn der Antrieb gegen ein Hindernis arbeitet. Wenn das Datenblatt beispielsweise 0,8 A pro Servo nennt, ergeben acht Servos zusammen 6,4 A. Eine Quelle mit 5 V und 8 A hätte in diesem Beispiel 1,6 A Reserve. Andere SG90 können mehr benötigen. [Arduino erklärt die Stromaufnahme bei Belastung.](https://docs.arduino.cc/learn/electronics/servo-motors/)

> [!WARNING]
> Der gesamte Servostrom darf weder über den Uno noch über das Steckbrett oder eine einzelne dünne Steckleitung fließen. Auch der 9-V-Block und das kleine Steckbrett-Netzteil aus dem Starter-Kit sind dafür ungeeignet. Verwende ausreichend belastbare Verteiler, passende Leitungen und eine zur Verkabelung passende Absicherung. **Wenn ein Gelenk klemmt oder anhaltend laut brummt, schalte die Servoversorgung sofort ab.**

## 2. Alle acht Servos anschließen

![Acht Servoanschlüsse am Uno R3 mit eigener geregelter 5-V-Versorgung und gemeinsamer Masse](verdrahtung.svg)

Zieh das USB-Kabel ab und schalte das Servonetzteil aus. Schau von oben auf Otto. Richte sein Gesicht von dir weg. Rechts und links gelten **aus Ottos Sicht in Laufrichtung**. Die Hüfte ist das innere Gelenk am Körper, der Fuß das äußere Gelenk am Ende des Arms.

| Ecke | Hüftservo | Fußservo | Kürzel |
| --- | --- | --- | --- |
| Vorn rechts | D2 | D3 | VR |
| Hinten rechts | D4 | D5 | HR |
| Hinten links | D6 | D7 | HL |
| Vorn links | D8 | D9 | VL |

1. Beschrifte die acht Stecker mit ihren Pinnummern. Prüfe die Kabelfarben am Datenblatt. Meist ist **Braun oder Schwarz** die Masse, **Rot** die Versorgung und **Orange, Gelb oder Weiß** das Signal.
2. Schließe die acht Masseleitungen am Minusverteiler der externen Quelle an. Verbinde diesen Verteiler zusätzlich mit einem **GND**-Pin des Uno. Über diese gemeinsame Masse haben alle Steuersignale denselben Bezugspunkt. [Adafruit zeigt die Servoanschlüsse.](https://learn.adafruit.com/using-servos-with-circuitpython/hardware)
3. Verbinde die roten Leitungen über den Plusverteiler mit dem externen **+5-V-Ausgang**. Der externe Pluspol bleibt vom Uno getrennt. Der Uno erhält seine Versorgung über USB.
4. Stecke die Signalleitungen entsprechend der Tabelle einzeln an die digitalen Pins mit den Zahlen 2 bis 9. Auch die Pins ohne Wellensymbol können mit der [Arduino-Bibliothek Servo](https://github.com/arduino-libraries/Servo) Servos ansteuern.
5. Kontrolliere die Verbindungen und prüfe, ob die Kabel bei jeder Bewegung frei bleiben. Wenn du umstecken musst, schalte zuerst das Servonetzteil aus und zieh USB ab.

## 3. Die Servos vor der Montage zentrieren

1. Lass die Servohebel und Gelenke zunächst ab. Lege die Servos so hin, dass sich ihre Wellen frei drehen können. Lass das Servonetzteil ausgeschaltet.
2. Verbinde den Uno per USB. Öffne [Otto_Quad.ino](Otto_Quad/Otto_Quad.ino) im gleichnamigen Ordner mit der Arduino IDE. Falls `Servo.h` fehlt, installiere im Bibliotheksverwalter **Servo** von Arduino.
3. Wähle **Arduino Uno** aus dem Paket **Arduino AVR Boards** und den passenden USB-Port. Klicke auf **Hochladen**.
4. Öffne den **seriellen Monitor** und wähle **115200 Baud**. Sende `?`. Du siehst die Befehle und die eingestellten Korrekturen. Ein angehängter Zeilenumbruch ist erlaubt.
5. Schalte die Servoversorgung ein. Alle acht Servos fahren in die Mitte. Im unveränderten Programm erhalten sie Impulse von 1500 µs. Eine bereits zentrierte Welle bewegt sich dabei kaum.
6. Sende `2`, dann separat `t`. Nur der Servo an D2 darf kurz ausschlagen und zurückkehren. Warte auf `Mitte. Bereit.` und wiederhole den Test nacheinander mit `3` bis `9`. Bestätige jeweils die Nummer auf dem Stecker.
7. Sende `n` und warte auf `Mitte. Bereit.`. Schalte zuerst die Servoversorgung aus, zieh dann USB ab. Behalte die Wellenpositionen bei, während du die Servos in die Halter einsetzt.

**Montagestellung**  
Die vier Hüften zeigen von oben gesehen quer zur Längsachse nach außen. Richte die Füße so aus, dass alle vier Sohlen flach auf einer ebenen Fläche stehen können. Die Spreizung für den Lauf entsteht später mit dem Befehl `h`. Wenn ein Gelenk deutlich schief steht, korrigiere seine Position auf der Verzahnung im stromlosen Zustand.

## 4. Richtung und Mittelstellung kontrollieren

Stütze Otto unter dem Körper auf einem stabilen Sockel ab. Alle vier Füße müssen den Boden frei verlassen können. Halte die Hände aus dem Bewegungsbereich. Verbinde den Uno per USB und öffne den seriellen Monitor. Schalte dann die Servoversorgung ein.

| Sende jeweils ein Zeichen | Wirkung |
| --- | --- |
| `2` bis `9` | Den Servo mit dieser **Pinnummer** auswählen |
| `t` | Ausgewähltes Gelenk geringfügig bewegen und wieder zentrieren |
| `+` oder `-` | Nullstellung um 10 µs ändern, bis höchstens ±100 µs |
| `u` | Bewegungsrichtung des ausgewählten Servos umkehren |
| `?` | Auswahl, Korrekturen und Richtungen anzeigen |
| `h` | Aus der Mitte langsam in die gespreizte Standstellung fahren |
| `e` oder `g` | Aus dem Stand einen bzw. vier Gangzyklen ausführen und wieder stehen bleiben |
| `m` oder `p` | Einmal Abstand messen oder einen Testton ausgeben. Nur in Mitte oder Stand mit den [optionalen Bauteilen](zusatz.md) |
| `s` | Bewegung abbrechen und die letzte Sollposition halten |
| `n` | Zur eingestellten Mitte fahren und die Einzeltests wieder freigeben |

**Erst die Richtung prüfen.** Sende `2`, dann `t`. Die rechte vordere Hüfte soll den Fuß ein kleines Stück **nach vorn** bewegen und wieder zurückführen. Sende `3`, dann `t`. Der rechte vordere Fuß soll sich kurz **heben** und danach absenken. Falls eine Bewegung umgekehrt erfolgt, warte auf `Mitte. Bereit.`, sende `u` und prüfe mit `t` erneut.

Wiederhole diesen Test mit **jedem** Gelenk. Für alle geraden Pins gilt „nach vorn“, für alle ungeraden „anheben“. Wenn sich das falsche Gelenk bewegt, prüfe die Beschriftung und die Verkabelung bei getrennter Versorgung.

**Dann fein ausrichten.** Wähle den betreffenden Pin und sende einmal `+`. Wird die Stellung besser, korrigiere bei Bedarf in derselben Richtung weiter. Wird sie schlechter, geh mit `-` zurück. Die Hüften sollen jetzt symmetrisch seitlich stehen und die vier Sohlen auf gleicher Höhe liegen. Bei einer großen Abweichung die Verzahnung stromlos um einen Zahn versetzen und erneut prüfen.

**Einstellungen behalten.** Die Änderungen gelten bis zum nächsten Reset. Auch das erneute Öffnen des seriellen Monitors kann den Uno zurücksetzen. Sende `?` und notiere beide Zahlengruppen. Übertrage sie im Sketch in `TRIMM_US` und `RICHTUNG`, immer in der Reihenfolge **D2 bis D9**. Schalte die Servoversorgung vor dem erneuten Hochladen aus. Prüfe danach mit `?`, ob die Werte stimmen.

## 5. Stand und erste Schritte

1. **Stand auf dem Sockel prüfen.** Sende `h`. Die beiden vorderen Hüften öffnen sich nach vorn, die hinteren nach hinten. Der Körper liegt zwischen vier symmetrisch gespreizten Beinen. Bei einer falschen Bewegung mit `n` zur Mitte zurückkehren und das betroffene Gelenk erneut testen.
2. **Einen Zyklus beobachten.** Warte auf `Stand.`, dann sende `e`. Zuerst hebt Otto die Diagonale **vorn rechts und hinten links**, schwenkt diese Beine nach vorn und setzt sie ab. Dann hebt er **vorn links und hinten rechts**, führt die Hüften zurück zur Standstellung und setzt beide Füße ab.
3. **Auf den Boden wechseln.** Sende `n`, warte auf die Mitte und schalte die Servoversorgung aus. Stelle Otto auf eine ebene, griffige Fläche mit Abstand zur Tischkante. Lass die Kabel locker von oben mitlaufen. Schalte die Servoversorgung ein, sende `h` und beobachte den Stand.
4. **Ersten Lauf versuchen.** Sende nach Erreichen des Stands `e`. Erst wenn Otto die Füße frei anhebt und stabil bleibt, probiere mit `g` vier Zyklen. Beim Wechsel der Diagonalen ruht das Gewicht kurz auf zwei Füßen. Die Balance hängt von Montage, Untergrund, Kabelführung und Gewichtsverteilung ab. Der Sketch erkennt keine Hindernisse.
5. **Stoppen.** Während einer Bewegung sind `s`, `n` und `?` verfügbar. Nach `s` bleiben die Servos unter Strom. Mit `n` kehrst du zur Mitte zurück, sofern die Mechanik frei ist. Bei einer Blockade sofort das Servonetzteil abschalten.
6. **Ausschalten.** Lass Otto die Mitte erreichen, schalte zuerst die Servoversorgung aus und ziehe dann das USB-Kabel ab.

### Wenn etwas nicht stimmt

| Beobachtung | Nächster Test |
| --- | --- |
| Der Monitor zeigt unlesbare Zeichen. | 115200 Baud und USB-Port kontrollieren. |
| `e` oder `g` löst keinen Lauf aus. | Nach einem Stopp `n` senden. Anschließend `h` senden und die Meldung `Stand.` abwarten. |
| Ein Gelenk klemmt oder brummt stark. | Servonetzteil sofort ausschalten. Achse, Schrauben, Kabelführung und Verzahnung prüfen. |
| Mehrere Servos zittern oder der Uno startet neu. | Abschalten. Gemeinsame Masse, Steckkontakte und Spannung der Quelle unter Last durch die Lehrkraft prüfen lassen. |
| Ein Fuß schleift, Otto dreht sich oder kippt. | Auf dem Sockel jeden der acht Richtungstests wiederholen. Danach gleiche Sohlenhöhe, freie Gelenke und Kabelzug prüfen. Die Bodenprobe erst fortsetzen, wenn die Diagonalen sauber wechseln. |

### Technische Grundlage und Teststand

Die Zuordnung entspricht dem Schaltbild auf Seite 2 der Modellbeschreibung und den [Pinzuweisungen im Originalprojekt](https://github.com/jarsoftelectrical/OTTOquad/blob/2facba378ef6d9c3b466f41a227bd49b4e47c0c9/firmwareVER_9/OTTOKame.cpp#L22-L38). Die [Originalfirmware](https://github.com/jarsoftelectrical/OTTOquad/blob/2facba378ef6d9c3b466f41a227bd49b4e47c0c9/firmwareVER_9/OTTOKame.cpp#L260-L310) wechselt die beiden Diagonalen. Der Uno-Sketch setzt dieses Prinzip mit sechs langsamen Phasen um. Die [gespreizte Grundstellung](https://github.com/jarsoftelectrical/OTTOquad/blob/2facba378ef6d9c3b466f41a227bd49b4e47c0c9/firmwareVER_9/OTTOKame.cpp#L364-L377) wird hier erst auf Befehl angefahren. Die Startwerte der Servorichtungen musst du am eigenen Aufbau prüfen.

Der Sketch wurde für den Uno R3 mit der Servo-Bibliothek 1.3.0 kompiliert. Softwaretests prüfen die acht Pinzuweisungen, Einzelbewegungen, Korrekturgrenzen, Phasenfolge und den Stopp. Der mechanische Aufbau und ein freier Lauf am gedruckten Modell stehen als Praxistest aus.
