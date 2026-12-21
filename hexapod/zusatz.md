# HC-SR04 und passiver Summer aus dem Kit

[Ultraschall](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kit-5#augen) · [Summer](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kit-5#summer) · Nach dem Gesamtmodell die gewünschte Ansicht wählen.

> [!WARNING]
> Vor dem Stecken USB abziehen und alle Servos abstecken. Für diese Übung versorgt USB nur den Uno, den Sensor und den Summer.

## Vier Kabel für die Augen

**Buchsen** auf die Stifte des HC-SR04, **Stifte** in den Uno. Pin-Aufdruck am Modul prüfen.

| Sensor | Uno R3 |
| --- | --- |
| VCC | 5V |
| TRIG | D12 |
| ECHO | D11 |
| GND | GND direkt rechts neben 5V |

## Summer auf dem Steckbrett

„Steckbrett“ vergrößert den Ausschnitt. Spalte 1 liegt links, Reihe a unten. In jeder Spalte sind a bis e verbunden.

- **Passiver Summer** · Plus in e16, Minus in e18.
- **330 Ω** · c10 mit c16 verbinden.
- **Stift–Stift** · D13 nach a10, GND direkt links von VIN nach a18.
- Stromleisten frei lassen. Die zwei GND-Pins der POWER-Leiste sind intern verbunden.

![HC-SR04 und passiver Summer mit 330 Ω und beschrifteten Steckplätzen](zusatzplan.svg)

## Test

1. USB verbinden und [Otto_Quad.ino](Otto_Quad/Otto_Quad.ino) hochladen. Seriellen Monitor mit **115200 Baud** öffnen.
2. Buch etwa 20 cm vor beide Sensoröffnungen halten. `m` senden, Buch verschieben und erneut messen.
3. `p` senden. Der passive Summer piept kurz.
4. USB abziehen. Sensor mit den Augen nach vorn in den Kopf einsetzen.

`m` und `p` funktionieren nur in Mitte oder Stand. Otto stoppt vor Hindernissen nicht automatisch.
