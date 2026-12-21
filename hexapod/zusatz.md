# Kopf und Ton optional anschließen

## Augen und Summer testen

Der mitgelieferte Kopf hat zwei Öffnungen für den **HC-SR04**. Der Sensor und der passive Piezo-Summer sind für die Bewegungen optional. Probiere sie erst aus, wenn die Gelenke einzeln funktionieren.

**Ziehe USB ab und schalte die Servoversorgung aus, bevor du etwas umsteckst.** Die folgenden Anschlüsse gelten für den 5-V-Uno R3. Verwende die Beschriftung der Pins auf dem Modul, denn die Steckerreihenfolge kann je nach Bauart abweichen.

| Bauteil | Anschluss am Uno |
| --- | --- |
| HC-SR04 · VCC | 5V des Uno für den Sensor |
| HC-SR04 · GND | GND des Uno |
| HC-SR04 · TRIG | D12 |
| HC-SR04 · ECHO | D11 |
| Passiver Piezo-Summer · + | Über 330 Ω an D13 |
| Passiver Piezo-Summer · − | GND des Uno |

Die roten Servokabel bleiben ausschließlich an der separaten 5-V-Quelle. Schließe nur den kleinen Ultraschallsensor an den 5-V-Pin des Uno an. Die beiden Plusleitungen bleiben getrennt.

1. Probiere den Sensor zunächst lose aus. Verbinde USB, öffne den seriellen Monitor mit 115200 Baud und lass die Servoversorgung für diesen Test aus.
2. Halte in etwa 20 cm Entfernung eine ebene Fläche vor beide Schallkapseln. Sende `m`. Der Monitor zeigt genau eine Messung an. Ändere die Entfernung und sende erneut `m`. Bei fehlendem Echo prüfe TRIG und ECHO, die Versorgung und die Ausrichtung.
3. Sende `p`. Der passive Piezo-Summer sollte einmal kurz piepen. Ohne angeschlossenen Summer kann auch die eingebaute LED an D13 kurz aufleuchten.
4. Trenne USB. Setze das Modul von innen in den Kopf, sichere es gegen Verrutschen und halte die Leitungen aus den Gelenken heraus. Lass bei Bedarf den Kopf offen, bis die Verkabelung passt.

Die Befehle `m` und `p` sind nur in der Mitte oder im Stand verfügbar. Eine Messung löst keine Bewegung aus. Der Sketch hält vor Hindernissen nicht automatisch an.

## Was aus dem Schaltbild entfällt

Das Nano-I/O-Shield vereinfacht den Anschluss am Nano. Für den externen Uno übernimmt eine separate, belastbare Stromverteilung diese Aufgabe. Das Bluetooth-Modul, die LED-Matrix, der LiPo-Akku mit Wandler und die Batterieüberwachung sind in diesem Versuchsaufbau nicht angeschlossen. Der mitgelieferte Ultraschallkopf hat keine passende Frontöffnung für die LED-Matrix.

[Zum Datenblatt des HC-SR04](https://cdn.sparkfun.com/datasheets/Sensors/Proximity/HCSR04.pdf)
