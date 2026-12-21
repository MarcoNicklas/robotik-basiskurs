# Otto Quad · Bigger Design

**[Interaktive Bauanleitung mit 3D-Modell öffnen](https://marconicklas.github.io/robotik-basiskurs/hexapod/)**

[![Otto Quad mit vier Beinen, grüner Sensorkappe und acht Servos](otto.png)](https://marconicklas.github.io/robotik-basiskurs/hexapod/)

Mit vier Hüftservos und vier Fußservos bewegt Otto seine Beine diagonal. Der Aufbau hier verwendet die fünf Druckdateien der Variante **Bigger Design**, einen externen ELEGOO Uno R3 und eine eigene geregelte 5-V-Versorgung für die Servos. Die Fernsteuerung erfolgt über den seriellen Monitor.

[STL-Drucksatz herunterladen](https://marconicklas.github.io/robotik-basiskurs/hexapod/Druckteile.zip) · [3D-Ansicht auf GitHub](Otto_Ansicht.stl) · [Farbmodell als GLB](https://marconicklas.github.io/robotik-basiskurs/hexapod/Otto_Quad.glb) · [Arduino-Sketch](Otto_Quad/Otto_Quad.ino)

## So baust du Otto

1. **[Material und 3D-Druck](druck.md)** · Drucke jeweils einen Rumpf, einen Kopf und einen Satz Stifte. Hüft- und Beinpaare brauchst du jeweils zweimal. Das sind 18 Teile.
2. **[Teile ausrichten und prüfen](montage.md)** · Die Pfeilspitze im Boden zeigt nach vorn. Beginne mit der Ecke vorn rechts und kontrolliere zuerst die Passung eines einzelnen Antriebs.
3. **[Verkabeln, Programm hochladen und zentrieren](steuerung.md)** · Arbeite zuerst die Abschnitte 1 bis 3 durch. Die weißen Hebel bleiben dabei abgenommen.
4. **[Die acht Gelenke montieren](montage.md#4-hüftservos-in-den-rumpf-einsetzen)** · Wähle im 3D-Modell „Neutralstellung“. Erst der Befehl `h` spreizt die Hüften.
5. **[Augen und Summer ausprobieren](zusatz.md)** · Mit `m` misst der HC-SR04 einmal den Abstand. Mit `p` ertönt ein kurzer Testton. Beide Module sind optional.
6. **[Justieren und laufen lassen](steuerung.md#4-richtung-und-mittelstellung-kontrollieren)** · Teste die Gelenke auf einem stabilen Sockel. Im seriellen Monitor mit 115200 Baud führt `h` zum Stand und danach `e` zu einem ersten Gangzyklus. Die Steuerung erkennt keine Hindernisse automatisch.

## Stecker am Uno

| Ecke in Laufrichtung | Druckteile | Hüfte | Fuß |
| --- | --- | --- | --- |
| Vorne rechts | A + A | D2 | D3 |
| Hinten rechts | B + B | D4 | D5 |
| Hinten links | A + A | D6 | D7 |
| Vorne links | B + B | D8 | D9 |

> [!WARNING]
> Verbinde die Masse der externen Servoversorgung mit GND des Uno. Halte die beiden Plusleitungen getrennt. Der Uno erhält USB-Strom. Bei Blockade die Servoversorgung abschalten. Der Befehl `s` hält die Position und lässt die Servos unter Strom.

![Anschlussplan der acht Servos, der externen Stromversorgung und des Uno](verdrahtung.svg)

## Was das Modell zeigt

Der Regler „Aufbau“ zeigt die Montage in sieben Stufen. Die Explosionsansicht trennt die Baugruppen. In der Teileauswahl kannst du jeden Servo, jeden Stift und jedes Bein hervorheben. Servos, Hörner und Sensor sind vereinfacht. Der Uno und die Leitungen bleiben außerhalb der Darstellung. Für den Druck die [Einzeldateien](Druckteile) verwenden.

Alle fünf Druckdateien wurden digital geslicet. Der Sketch wurde für den Uno R3 kompiliert und in Software geprüft. Passungen, Drehrichtungen und Standfestigkeit müssen am realen Aufbau geprüft werden.

## Urheber und Lizenz

Die Konstruktion basiert auf [Otto DIY Quadruped robot von Otto Robot](https://www.printables.com/model/167324-otto-diy-quadruped-robot). Die Druckteile und abgeleiteten 3D-Modelle stehen unter [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de). [Quellen und Änderungen](QUELLEN.md)
