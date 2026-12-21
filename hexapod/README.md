# Otto Quad · Robotik Basiskurs

**[Otto in 3D ansehen und den Gang starten](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kit-5)**

[![Otto Quad · Bigger Design](otto.png)](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kit-5)

## 1. Was steckt in der ELEGOO-Box?

| Uno R3 | SG90 | Steckbrett | Stift–Stift | Buchse–Stift |
|:---:|:---:|:---:|:---:|:---:|
| <img src="Bauteile/uno.svg" width="100" alt="Uno R3"> | <img src="Bauteile/vrS.webp" width="100" alt="SG90"> | <img src="Bauteile/verteiler.svg" width="100" alt="830er Steckbrett"> | <img src="Bauteile/strom.svg" width="100" alt="Steckbrücken"> | <img src="Bauteile/dupont.svg" width="100" alt="Sensorkabel"> |
| mit USB | einzeln testen | für den Summer | 3 für den Test | 4 für den Sensor |

- [Material ansehen](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kit-5#material) · ELEGOO UNO R3 Ultimate · B01IHCCKKK
- [18 Teile drucken](druck.md) · 1 Rumpf, 1 Kopf, 4 Hüften, 4 Beine, 8 Stifte
- 8 vorhandene SG90 mit Hebeln und Schrauben bereitlegen.

## 2. Was geht ohne weitere Elektronik?

1. [Einen SG90 zentrieren](steuerung.md) · ohne Hebel, mit drei Steckbrücken und [Einzeltest.ino](Einzeltest/Einzeltest.ino).
2. [Alle acht Kabel zuordnen](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kit-5#signale) · stromlos die Signale D2 bis D9 verfolgen.
3. [Otto zusammenbauen](montage.md) · vorne rechts anfangen.
4. [Sensor und Summer testen](zusatz.md) · Servos vorher abstecken.

## 3. Was braucht Otto zum Laufen?

> [!WARNING]
> Nur mit eigener, abgesicherter 5-V-Servoversorgung und belastbarer Verkabelung für acht Servos. Die Lehrkraft prüft den Aufbau. USB, Uno, Steckbrett und Kit-Strommodul reichen dafür nicht. Niemals 9 V direkt an einen Servo.

[Erst auf dem Sockel prüfen](steuerung.md#4-richtung-und-mittelstellung-kontrollieren) · Ohne passende Stromquelle „Gang zeigen“ im Modell verwenden.

## Dateien

[Druckteile](Druckteile.zip) · [Otto in 3D](Otto_Quad.glb) · [Einzeltest in 3D](Einzeltest.glb) · [Otto mit Signalkabeln](Otto_Quad_Kabel.glb) · [GitHub-Ansicht](Otto_Ansicht.stl) · [Einzeltest](verdrahtung.svg) · [Sensor und Summer](zusatzplan.svg) · [Otto-Programm](Otto_Quad/Otto_Quad.ino)

Druckdateien und Programme sind digital geprüft. Der Test am echten Roboter steht aus.

Modell nach [Otto Robot](https://www.printables.com/model/167324-otto-diy-quadruped-robot) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de) · [Quellen und Änderungen](QUELLEN.md)
