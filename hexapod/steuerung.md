# Otto Quad mit dem Uno R3 in Betrieb nehmen

**Schritte 1 bis 3 ohne Hebel und Beine durchführen.** Der Uno bleibt neben Otto.

> [!WARNING]
> **Bei Blockade oder lautem Dauerbrummen sofort den Servostrom abschalten.** `s` hält nur die Position. Vor dem Umstecken oder Schrauben zuerst Servostrom aus, dann USB abziehen.

## 1. Stromversorgung vorbereiten

- [Material prüfen](druck.md). Für acht SG90 ein eigenes, geregeltes **5-V-Netzteil** verwenden. Schalter erreichbar halten.
- Lass die Lehrkraft Spannung, Stromstärke, Polung, Leitungen, Verteiler und Sicherung prüfen.
- Kein Servostrom über Uno, Steckbrett oder dünne Steckleitung. 9-V-Block und Steckbrett-Netzteil sind ungeeignet.

<details>
<summary>Wie viel Strom muss das Netzteil liefern?</summary>

Lies im Datenblatt den **Blockierstrom** eines feststeckenden Servos ab. Rechne mit Reserve. Bei 8 × 0,8 A = 6,4 A reichen zum Beispiel 5 V und 8 A. [Mehr dazu bei Arduino](https://docs.arduino.cc/learn/electronics/servo-motors/)

</details>

## 2. Alle acht Servos anschließen

[![Fuß hinten links an D7 und am separaten 5-V-Verteiler](verkabelung.png)](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=sensor-4#strom)

**[Interaktive Verkabelung öffnen](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=sensor-4#strom)**

- Wähle eine Hüfte oder einen Fuß. „Weg zeigen“ verfolgt das Signal bis zum Uno.
- Unter „Stecker“ siehst du die drei Adern. Nur die Signalader geht über einen passenden Stiftverbinder an den Digitalpin.
- Unter „Uno“ siehst du die Buchse. USB zeigt nach links. D2 ist die dritte Buchse von rechts, D8 die erste rechts im linken Block.
- Wähle „Masse“, um die Leitung vom Minusverteiler zum GND neben D13 zu sehen.
- Die Kabelführung ist schematisch. Der Uno ist doppelt so groß dargestellt, damit die Kontakte erkennbar sind.

**Netzteil aus, USB abziehen.** Otto blickt von dir weg. Beschrifte die Stecker nach der Tabelle.

| Ecke | Hüfte innen | Fuß außen |
| --- | --- | --- |
| Vorn rechts (VR) | D2 | D3 |
| Hinten rechts (HR) | D4 | D5 |
| Hinten links (HL) | D6 | D7 |
| Vorn links (VL) | D8 | D9 |

![Acht Servoanschlüsse am Uno R3 mit eigener 5-V-Versorgung und gemeinsamer Masse](verdrahtung.svg)

Prüfe die üblichen Kabelfarben im Datenblatt.

- **Braun oder Schwarz** an den Minusverteiler. Verbinde ihn auch mit **GND am Uno**.
- **Rot** an den externen +5-V-Verteiler. **Kein externes Plus an den Uno.**
- **Orange, Gelb oder Weiß** einzeln an D2 bis D9 laut Tabelle. Halte alle Kabel von den Gelenken fern.

[Sensor und Summer in 3D anschließen](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=sensor-4#augen) · Die beiden GND-Buchsen unten sind für die Zusatzmodule vorgesehen.

## 3. Die Servos vor der Montage zentrieren

1. Wellen frei, Servostrom aus. Verbinde USB.
2. Öffne [Otto_Quad.ino](Otto_Quad/Otto_Quad.ino) in der Arduino IDE. Wähle **Arduino Uno**, USB-Port und **Hochladen**. Fehlt `Servo.h`, installiere [Servo](https://github.com/arduino-libraries/Servo).
3. Seriellen Monitor mit **115200 Baud** öffnen. `?` senden. Erscheint die Hilfe, Servostrom einschalten.
4. Sende `2`, dann `t`. Nur D2 darf kurz drehen. Warte auf `Mitte. Bereit.` und wiederhole das für D3 bis D9.
5. Sende `n`. Warte auf die Mitte. Servostrom aus, USB abziehen.

**Jetzt montieren.** Wellen mittig lassen, Hüften seitlich ausrichten, alle Sohlen flach auf gleiche Höhe bringen.

## 4. Richtung und Mittelstellung kontrollieren

Otto auf einen stabilen Sockel stellen. **Füße frei, Hände weg von den Gelenken.** USB verbinden, Monitor öffnen, Servostrom einschalten.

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
