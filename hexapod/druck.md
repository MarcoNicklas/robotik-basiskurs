# Otto Quad · Material und Druck

## Was auf den Tisch gehört

**Zählt zuerst die Servos.** Otto braucht acht. Mit einem SG90 könnt ihr ein Gelenk testen. Legt für den ganzen Roboter mehrere Kits zusammen.

| Menge | Material |
| --- | --- |
| 1 | Uno R3 mit USB-Datenkabel, neben dem Roboter |
| 8 | SG90-Positionsservos für 5 V, keine 360°-Dauerläufer |
| 8 Sätze | Einarmiges Servohorn, Wellenschraube und Befestigungsschrauben |
| 1 | Abschaltbare, geregelte [5-V-Servoversorgung](steuerung.md#1-stromversorgung-vorbereiten) mit Sicherung und belastbaren Verteilern |
| 1 Satz | Leitungen, Klebeband, Stift, Kreuzschlitzdreher, Messschieber, Feile und stabiler Sockel |
| Optional | [HC-SR04, passiver Piezo-Summer und 330-Ω-Widerstand](zusatz.md) |

Nano, Shield, Bluetooth, Akku, Wandler und LED-Matrix könnt ihr weglassen.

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
