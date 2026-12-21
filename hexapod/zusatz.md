# Kopf und Ton optional anschließen

[Ultraschallsensor in 3D](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=sensor-4#augen) · [Summer in 3D](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=sensor-4#summer) · [Kabelmodell herunterladen](https://marconicklas.github.io/robotik-basiskurs/hexapod/Otto_Quad_Kabel.glb?v=sensor-4)

- **Weg zeigen** verfolgt die gewählte Ader bis zur Buchse am Uno.
- **Bauteil** vergrößert die Anschlüsse am Modul. **Uno** zeigt die passende Buchse.
- **Mit Otto** zeigt Sensor, Summer und acht Servos zusammen.

## Augen und Summer testen

Teste die [Gelenke](steuerung.md#4-richtung-und-mittelstellung-kontrollieren) zuerst. Für den Lauf brauchst du weder Sensor noch Summer.

> [!WARNING]
> **Servostrom aus, USB abziehen, dann umstecken.** Die roten Servokabel bleiben am eigenen Netzteil. Nur der Sensor kommt an 5V des Uno R3. Beide Plusleitungen bleiben getrennt.

Lies die Beschriftung am Modul. Die Reihenfolge der Pins kann abweichen.

| Bauteil | Anschluss am Uno R3 |
| --- | --- |
| HC-SR04 · VCC | 5V |
| HC-SR04 · GND | POWER · GND direkt rechts neben 5V |
| HC-SR04 · TRIG | D12 |
| HC-SR04 · ECHO | D11 |
| Passiver Piezo-Summer · + | Über 330 Ω an D13 |
| Passiver Piezo-Summer · − | POWER · GND direkt links von VIN |

Die USB-Buchse zeigt nach links. Am oberen GND neben D13 bleibt der Minusverteiler der Servos angeschlossen. Die beiden unteren GND-Buchsen sind elektrisch verbunden.

![Sechs Verbindungen am Uno mit 330-Ω-Widerstand in Reihe](zusatzplan.svg)

1. Lass den Servostrom aus. Verbinde USB und öffne den seriellen Monitor mit **115200 Baud**.
2. Halte ein Buch etwa 20 cm vor beide Sensoröffnungen. Sende `m`. Verschiebe das Buch und miss erneut. Fehlt das Echo, prüfe TRIG, ECHO, Strom und Ausrichtung.
3. Sende `p`. Der Summer piept kurz.
4. Zieh USB ab. Befestige den Sensor von innen im Kopf. Halte die Kabel von den Gelenken fern.

`m` und `p` funktionieren nur in Mitte oder Stand. **Otto stoppt vor Hindernissen nicht automatisch.**

## Was aus dem Schaltbild entfällt

- Der Uno, USB und die separate Servoversorgung reichen aus.
- Nano-Shield, Bluetooth, Akku, Wandler und Batterieüberwachung entfallen. Der Kopf hat keine Öffnung für die LED-Matrix.

[Datenblatt des HC-SR04](https://cdn.sparkfun.com/datasheets/Sensors/Proximity/HCSR04.pdf)
