# Otto Quad · Material und Druck

## Aus dem ELEGOO UNO R3 Ultimate Starter Kit

| Übung | Bereitlegen |
| --- | --- |
| Immer | 1 Uno R3 und das USB-Datenkabel |
| [Einzeltest](steuerung.md) | 1 loser SG90 ohne Hebel, 3 Stift–Stift-Kabel |
| [Abstand](zusatz.md) | 1 HC-SR04 und 4 Buchse–Stift-Kabel |
| [Ton](zusatz.md) | 1 passiver Summer, 1 Widerstand 330 Ω, 1 Steckbrett mit 830 Kontakten und 2 Stift–Stift-Kabel |
| Zuordnung an Otto | 8 Stift–Stift-Kabel für die Signale |

Die Steckbrücken lassen sich für die nächste Übung wiederverwenden. Vor dem Umstecken USB und Strom abziehen.

## Aus dem Schulbestand

- 8 passende 5-V-Positionsservos SG90 insgesamt, je ein Hebel, eine Wellenschraube und zwei Gehäuseschrauben. Keine Dauerläufer.
- Druckmaterial, Klebeband, Stift, Kreuzschlitzdreher, Feile und ein stabiler Sockel.
- **Nur zum Laufen** eine separat abgesicherte, abschaltbare [5-V-Servoversorgung](steuerung.md#3-strom-für-acht-servos) mit belastbaren Anschlüssen.

## Fünf Dateien, 18 Druckteile

**[ZIP herunterladen](Druckteile.zip)** und entpacken. Wähle **Bigger Design**, Millimeter und **100 %**. Verdopple nur die beiden Dateien mit Hüften und Beinen.

| Datei | Je Datei | Wie oft drucken? |
| --- | --- | ---: |
| [body](Druckteile/ottoquadbigger_body.stl) | 1 Rumpf | 1 × |
| [head](Druckteile/ottoquadbigger_head.stl) | 1 Kopf | 1 × |
| [hips](Druckteile/ottoquadbigger_hips.stl) | 2 Hüften | **2 ×** |
| [legs_flat](Druckteile/ottoquadbigger_legs_flat.stl) | 2 Beine | **2 ×** |
| [pins](Druckteile/ottoquadbigger_pins.stl) | 8 Lagerstifte | 1 × |

## In Bambu Studio vorbereiten

1. Wähle deinen Drucker, PLA, 0,4-mm-Düse, 0,20-mm-Schichten und 15 % Füllung.
2. Behalte die Lage bei. Setze alle Teile aufs Bett. Der Kopf liegt auf dem Dach.
3. Prüfe ohne Raft und Stützen die Vorschau. Achte bei 12 mm Höhe auf Brücken über den Servoöffnungen. Stütze sie bei Bedarf.
4. Drucke zuerst **ein Hüftpaar, ein Beinpaar und die Stifte**. Prüfe Servo, Horn, Laschen und Beweglichkeit. Drucke dann den Rest.
5. Beschrifte die spiegelbildlichen Teile. Entferne Grate und halte Löcher und Rastnasen frei.

<details>
<summary>Druckzeit und Prüfstand</summary>

- A1 mini, 0,20 mm Standard, Einzelaufträge zusammen etwa **127 g PLA und 6 h 13 min**.
- Bambu Studio 2.8.2.61 hat alle fünf Dateien ohne Druckwarnung verarbeitet. Die Beine sind repariert und ausgerichtet. Die Hüften haben fünf punktförmige Flächenkontakte.
- Die Passung am echten Modell ist noch offen.

</details>
