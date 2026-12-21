# Otto Quad · Robotik Basiskurs

**[Bauanleitung mit 3D-Modell öffnen](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kabel-3)**

[![Otto Quad · Bigger Design](otto.png)](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kabel-3)

**[Kabel in 3D verfolgen](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kabel-3#strom)** · Servo antippen, „Weg zeigen“ wählen und mit „Uno“ die Buchse prüfen.

## Was brauchst du?

| Uno R3 | SG90 | Hebelsets | Servostrom |
|:---:|:---:|:---:|:---:|
| <img src="Bauteile/uno.svg" width="115" alt="Uno R3"> | <img src="Bauteile/vrS.webp" width="115" alt="Positionsservo"> | <img src="Bauteile/horn.svg" width="115" alt="Hebel und Schrauben"> | <img src="Bauteile/strom.svg" width="115" alt="Labornetzteil"> |
| 1 × mit USB | 8 × | 8 × | 5 V extern |

- [Bauteile ansehen und Servos zählen](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kabel-3#material)
- [18 Druckteile vorbereiten](druck.md) · 1 Rumpf, 1 Kopf, 4 Hüften, 4 Beine, 8 Stifte
- [Sensor und Summer](zusatz.md) sind optional.

## So baust du Otto

1. [Teile A und B sortieren](montage.md). Rumpfpfeil von dir weg richten.
2. [Servos anschließen und zentrieren](steuerung.md). Hebel erst danach anbringen.
3. [Gelenke montieren](montage.md#4-hüftservos-in-den-rumpf-einsetzen). Vorne rechts beginnen.
4. [Auf dem Sockel testen](steuerung.md#4-richtung-und-mittelstellung-kontrollieren). Alle Füße müssen frei hängen.

> [!WARNING]
> Uno über USB, Servos über ein eigenes geregeltes Netzteil. GND verbinden, Plusleitungen getrennt halten. Bei Blockade sofort Servostrom abschalten.

## Dateien

[Druckteile ZIP](https://marconicklas.github.io/robotik-basiskurs/hexapod/Druckteile.zip) · [3D-Modell GLB](https://marconicklas.github.io/robotik-basiskurs/hexapod/Otto_Quad.glb) · [3D-Modell mit Kabeln](https://marconicklas.github.io/robotik-basiskurs/hexapod/Otto_Quad_Kabel.glb) · [GitHub-Ansicht](Otto_Ansicht.stl) · [Schaltplan](verdrahtung.svg) · [Uno-Programm](Otto_Quad/Otto_Quad.ino)

Druckdateien und Programm sind digital geprüft. Passung und Gang am Roboter testen.

Modell nach [Otto Robot](https://www.printables.com/model/167324-otto-diy-quadruped-robot) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de) · [Quellen und Änderungen](QUELLEN.md)
