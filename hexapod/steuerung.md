# Uno R3 · Von einem Servo zu acht Gelenken

## 1. Einen SG90 ohne Hebel zentrieren

**[3D-Einzeltest öffnen](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kit-5#strom)** · Nach dem Gesamtmodell „Zum Einzeltest“ wählen.

> [!WARNING]
> Nur für einen einzelnen losen Kit-SG90 ohne Last. Die Lehrkraft prüft vorab, ob Strombedarf und USB-Versorgung zusammenpassen. Bei unbekannten Werten den USB-Versuch auslassen. Bei Zittern, Brummen oder Neustart sofort USB ziehen.

1. Alle Bauteile vom Uno abstecken. Uno per USB verbinden.
2. [Einzeltest.ino](Einzeltest/Einzeltest.ino) in der Arduino IDE öffnen. Uno und Port wählen. Hochladen. Bei Bedarf [Servo](https://github.com/arduino-libraries/Servo) installieren.
3. **USB abziehen.** Drei Stift–Stift-Kabel vom Servostecker zum Uno stecken.
4. Orange an **D9**, Rot an **5V**, Braun an **GND rechts neben 5V**. Farben am Servo prüfen.
5. Welle frei halten. USB verbinden. Der Servo fährt zur Mitte, kurz in beide Richtungen und zurück.
6. **LED L leuchtet dauerhaft** · Test beendet. USB abziehen, dann erst den Servo abstecken. Die Welle so lassen.

![Einzelversuch mit drei Steckbrücken und spätere Zuordnung der Signale](verdrahtung.svg)

## 2. Stecker beschriften

[![Fuß hinten links an D7, Rot und Braun enden am Servostecker](verkabelung.png)](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kit-5#signale)

**[Signale am offenen Otto verfolgen](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kit-5#signale)** · Ohne Strom zuordnen. „Weg zeigen“ folgt dem Signal. „Uno“ zeigt die Buchse.

Otto schaut von dir weg. Die USB-Buchse zeigt nach links. Am Uno steht die Ziffer ohne das D.

| Ecke | Hüfte innen | Fuß außen |
| --- | --- | --- |
| Vorn rechts (VR) | D2 | D3 |
| Hinten rechts (HR) | D4 | D5 |
| Hinten links (HL) | D6 | D7 |
| Vorn links (VL) | D8 | D9 |

- D9 war beim Zentrieren der Testpin für jeden Servo. Am fertigen Otto gehört er zum Fuß vorne links.
- Nur das Signal geht an den jeweiligen Digitalpin. Rot und Braun bleiben im Zuordnungsmodell frei.
- Ohne Servoversorgung geht es mit [Montage](montage.md) und [Abstand und Ton](zusatz.md) weiter.

## 3. Strom für acht Servos

**Zusatzaufbau unter Aufsicht.** Zuerst klären, was im Technikraum vorhanden ist.

- Die Lehrkraft prüft die Summe der Blockierströme aus den Servodatenblättern. Geregelte 5 V, Reserve, Schalter, Sicherung, Kabel und Kontakte darauf auslegen.
- Das Kit-Strommodul liefert laut [ELEGOO](https://wiki.elegoo.com/en/oshw-getting-started-%26-kits/dc-motor-uno) höchstens 700 mA. Es reicht nicht für acht Servos. Kein Laufbetrieb über Uno, USB, Steckbrett oder dünne Steckbrücken. Niemals 9 V direkt an die Servos.
- [Otto_Quad.ino](Otto_Quad/Otto_Quad.ino) ohne angeschlossene Servos hochladen. USB abziehen. Externe Versorgung aus.
- **Orange** einzeln an D2 bis D9. **Rot** an externe 5 V. **Braun** an externes Minus. Dieses Minus zusätzlich an **GND neben D13**. Plus vom Uno getrennt halten.
- Für den nächsten Schritt muss die Lehrkraft den Aufbau freigeben. Bei Blockade oder Dauerbrummen sofort den Servostrom abschalten.

## 4. Richtung und Mittelstellung kontrollieren

Otto auf einen stabilen Sockel stellen. **Füße frei, Hände weg von den Gelenken.** USB verbinden, Monitor bei **115200 Baud** öffnen, `?` senden. Erst nach der Hilfe Servostrom einschalten.

| Sende jeweils ein Zeichen | Beobachte oder korrigiere |
| --- | --- |
| `2` bis `9`, danach `t` | Prüfe jeden Pin. Gerade Pins schwenken die Hüfte vor, ungerade heben den Fuß. |
| `u` | Nur bei falscher Richtung in der Mitte umkehren. Mit `t` erneut testen. |
| `+` oder `-` | Korrigiere die Mitte in 10-µs-Schritten bis ±100 µs. |
| `?` | Lies Auswahl, Korrekturen und Richtungen ab. |
| `m` oder `p` | [Abstand oder Ton testen](zusatz.md), nur in Mitte oder Stand. |

**Stromlos korrigieren.** Bei großer Schieflage Verzahnung um einen Zahn versetzen. Bei falschem Gelenk Stecker prüfen.

<details>
<summary>Einstellungen vor dem Reset sichern</summary>

Der Monitor kann beim Öffnen die Werte zurücksetzen. Mit `?` beide Reihen ablesen und für **D2 bis D9** in `TRIMM_US` und `RICHTUNG` übernehmen. Vor dem Hochladen Servostrom aus. Danach mit `?` prüfen.

</details>

## 5. Stand und erste Schritte

1. **Sockel** · `h` spreizt die Vorderbeine nach vorn und die Hinterbeine nach hinten.
2. **Ein Zyklus** · Nach `Stand.` sende `e`. Erst heben VR und HL ab, dann VL und HR. Bei falscher Richtung mit `n` zurück zur Mitte und erneut prüfen.
3. **Bodenprobe** · `n` senden, Mitte abwarten, Servostrom aus. Otto auf eine ebene, griffige Fläche fern der Tischkante stellen. Kabel locker mitführen.
4. **Laufen** · Servostrom ein. `h` senden, `Stand.` abwarten, `e` senden. Erst bei stabilem Gang `g` für vier Zyklen testen. **Keine Hinderniserkennung.**
5. **Stopp** · `s` hält die Position. Die Servos bleiben unter Strom. Bei freier Mechanik mit `n` zur Mitte. Erst Servostrom aus, dann USB abziehen.

### Wenn etwas nicht stimmt

| Problem | Nächster Schritt |
| --- | --- |
| Unlesbarer Text | 115200 Baud und USB-Port prüfen. |
| Kein Lauf | `n`, dann `h` senden. Auf `Stand.` warten. |
| Zittern oder Neustart | Ausschalten. Lehrkraft prüft Masse, Kontakte und Spannung unter Last. |
| Schleifen oder Kippen | Zurück auf den Sockel. Richtungen, Sohlenhöhe und Kabelzug prüfen. |

### Technische Grundlage und Teststand

Der Sketch wurde kompiliert und in Software getestet. Der Praxistest am gedruckten Roboter steht noch aus.

<details>
<summary>Quellen zum Nachlesen</summary>

- [Servoanschlüsse](https://learn.adafruit.com/using-servos-with-circuitpython/hardware)
- Originalprojekt mit [Pinbelegung](https://github.com/jarsoftelectrical/OTTOquad/blob/2facba378ef6d9c3b466f41a227bd49b4e47c0c9/firmwareVER_9/OTTOKame.cpp#L22-L38), [Gangfolge](https://github.com/jarsoftelectrical/OTTOquad/blob/2facba378ef6d9c3b466f41a227bd49b4e47c0c9/firmwareVER_9/OTTOKame.cpp#L260-L310) und [Standstellung](https://github.com/jarsoftelectrical/OTTOquad/blob/2facba378ef6d9c3b466f41a227bd49b4e47c0c9/firmwareVER_9/OTTOKame.cpp#L364-L377).

</details>
