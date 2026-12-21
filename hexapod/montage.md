# Otto Quad · Bigger Design zusammenbauen

## 1. Teile sortieren

- Zähle 18 Druckteile. Du brauchst Rumpf, Kopf, 4 Hüften, 4 Beine und 8 Stifte.
- Lege den Rumpf mit der Öffnung nach oben hin. **Der Pfeil zeigt von dir weg.** Dort ist vorne.
- Lege die Teile flach wie beim Druck hin. Vergleiche die kleinen Bügel mit der [3D-Ansicht](https://marconicklas.github.io/robotik-basiskurs/hexapod/#sortieren).

| Teil | Typ A | Typ B |
|---|---|---|
| Hüfte, offene Gabel zu dir | Bügel rechts | Bügel links |
| Bein, Fuß zu dir | Bügel links | Bügel rechts |

## 2. Kabel beschriften

| Ecke | Hüfte + Bein | Hüftservo | Fußservo |
|---|---|---|---|
| Vorne rechts | A + A | D2 | D3 |
| Hinten rechts | B + B | D4 | D5 |
| Hinten links | A + A | D6 | D7 |
| Vorne links | B + B | D8 | D9 |

## 3. Servos zentrieren

- [Einzeltest.ino](Einzeltest/Einzeltest.ino) ohne angeschlossenen Servo hochladen.
- [Jeden geeigneten, losen SG90 ohne Hebel einzeln zentrieren](steuerung.md). Vor jedem Wechsel USB abziehen.
- Welle mittig lassen. Nach dem Test den Stecker passend [beschriften](https://marconicklas.github.io/robotik-basiskurs/hexapod/?v=kit-5#signale).

## 4. Hüftservos in den Rumpf einsetzen

- Beginne **vorne rechts mit D2**. Alle Wellen zeigen nach oben. Drehe die Servos so, dass die beiden Wellen jeder Seite möglichst weit auseinanderliegen.
- Befestige jeden Servo mit zwei Gehäuseschrauben. Klemme kein Kabel ein.

## 5. Gelenke verbinden

- Halte die Hüfte gerade seitlich vom Rumpf weg. Bügel und kleines Loch gehören zur Welle.
- Stecke den [Stift](https://marconicklas.github.io/robotik-basiskurs/hexapod/#gelenk) mit dem dünnen Ende durch das große Gabelloch in die feste Aufnahme. Der dicke Teil bleibt im Gabelloch.
- Schiebe den weißen Hebel unter den Bügel. Drücke die verzahnte Öffnung auf die Welle. Sichere sie mit der **kurzen Wellenschraube**.
- Prüfe, ob der Stift hält und die Gabel frei beweglich bleibt.

## 6. Beine und Kopf montieren

- Setze den [Fußservo](https://marconicklas.github.io/robotik-basiskurs/hexapod/#beine) senkrecht in die Hüfte. Die Welle sitzt unten. Bei den Vorderbeinen zeigt sie nach vorn, bei den Hinterbeinen nach hinten.
- Montiere das Bein wie in Schritt 5. Richte die Sohle waagerecht aus. Wiederhole alles an den übrigen Ecken.
- Setze den [Kopf](https://marconicklas.github.io/robotik-basiskurs/hexapod/#augen) in Pfeilrichtung auf. Halte die Kabel frei.

## 7. Testen

- Erst nach der [Freigabe für acht Servos](steuerung.md#3-strom-für-acht-servos) mit dem Otto-Programm testen.
- Stelle den Rumpf auf einen Sockel. Alle Füße müssen frei hängen. Verbinde USB und schalte die Servoversorgung ein.
- [Teste jedes Gelenk](https://marconicklas.github.io/robotik-basiskurs/hexapod/#justieren) einzeln mit Pinnummer und `t`.
- Sende `h` für den Stand. Warte, dann starte mit `e` [einen Gangzyklus](https://marconicklas.github.io/robotik-basiskurs/hexapod/#laufen).
- **Bei Blockade oder Dauerbrummen sofort die Servoversorgung ausschalten.** `s` allein lässt die Servos unter Strom.
