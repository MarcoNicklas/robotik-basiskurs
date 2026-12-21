# Penny #3 mit dem Uno R3

**[Interaktive Bauanleitung und 3D-Modell öffnen](https://marconicklas.github.io/robotik-basiskurs/hexapod/)**

[![Penny von schräg vorne, mit orangefarbenen Beinen, gelben Stangen, türkisfarbener Wippe und drei blauen Servos](penny.png)](https://marconicklas.github.io/robotik-basiskurs/hexapod/)

Zwei Servos bewegen je ein Hinterbein. Über zwei Schubstangen nehmen sie die Vorderbeine mit. Der dritte Servo kippt die beiden mittleren Beine. So entstehen mit drei Antrieben sechs bewegliche Beine.

Die Unterrichtsversion läuft am Kabel. Der Uno R3 bleibt neben dem Roboter. Die Servos erhalten separat geregelte 5 V mit gemeinsamer Masse zum Uno. Die Software hat keine Hinderniserkennung.

## In dieser Reihenfolge vorgehen

1. **[Stückliste und 3D-Druck](druck.md)** · Neun verschiedene Dateien, zehn Teile einschließlich Kopf. Die Schubstange wird zweimal gedruckt.
2. **[Teile und Schrauben sortieren](montage.md#1-teile-sortieren)** · In Laufrichtung gehört `BackRightLeg` hinter `FrontLeftLeg`. Prüfe vor dem Befestigen die Lage im Modell.
3. **[Verdrahten und zentrieren](steuerung.md)** · Bearbeite die Abschnitte 1 bis 3 ohne aufgesteckte Hebel. Öffne [Penny_Uno.ino](Penny_Uno/Penny_Uno.ino) in der Arduino IDE. Wähle Arduino Uno und 115200 Baud im seriellen Monitor.
4. **[Mechanik aufbauen](montage.md#3-kopf-und-vorderen-halter-montieren)** · Schalte die Versorgung aus und trenne USB. Montiere Halter, Wippe, Hinterbeine, Vorderbeine und Stangen.
5. **[Kalibrieren und laufen lassen](steuerung.md#4-die-beine-fein-ausrichten)** · Teste auf einem Sockel, dann auf einer ebenen Fläche. Mit `e` läuft ein Zyklus, mit `s` hält Penny ihre Stellung unter Strom. Bei einer Blockade sofort die Servoversorgung abschalten.

## Anschlüsse

| Uno R3 | Antrieb in Laufrichtung |
| --- | --- |
| D9 | Linker Servo hinten |
| D10 | Rechter Servo hinten |
| D6 | Mittlere Wippe am vorderen Halter |
| GND | Gemeinsame Masse mit der externen 5-V-Servoversorgung |

![Schaltplan zum Vergrößern anklicken](verdrahtung.svg)

## Modell und Prüfstand

Öffne die [drehbare STL-Ansicht direkt auf GitHub](Penny_Ansicht.stl) oder lade die GLB-Datei herunter. Das [3D-Modell im GLB-Format](Penny.glb) zeigt die Mechanik vereinfacht. In der [Webansicht](https://marconicklas.github.io/robotik-basiskurs/hexapod/) kannst du die Baugruppen drehen, auseinanderziehen, einzeln hervorheben und den Gang beobachten. Zum Drucken verwendest du die in der [Druckanleitung](druck.md) verlinkten Einzelteile.

Der Sketch wurde für den Uno R3 kompiliert. Einzelbewegungen, Gangfolge und Stopp wurden in Software getestet. Ob die vorhandenen Servohörner passen und der Roboter auf dem Boden läuft, muss am realen Aufbau geprüft werden.

## Projekt und Quellen

Die ursprüngliche Mechanik stammt von Jeremy Zimmer, die frühere Platine von Dennis van Elteren. [Dmitry Sokolov dokumentiert Penny #3 und die Herkunft der Konstruktion](https://github.com/ssloy/penny#credits). Hier findest du ein eigenes vereinfachtes Anschauungsmodell, eine Uno-Steuerung und eine deutschsprachige Bauanleitung für den Robotikunterricht. Die originalen [STL-Dateien](https://github.com/ssloy/penny/tree/0526dc4/hardware/body) bleiben beim Ursprungsprojekt.
