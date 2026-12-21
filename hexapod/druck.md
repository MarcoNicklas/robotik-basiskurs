# Druck und Material

## Teile und Werkzeug

Für einen Roboter brauchst du drei **SG90-Positionsservos mit flachem Gehäuse**. Der Motor dreht sich auf einen vorgegebenen Winkel und hält ihn. Ein 360°-Servo mit Dauerrotation ist ungeeignet. Wenn ihr pro ELEGOO-Kit nur einen passenden Servo habt, könnt ihr drei Kits für einen Roboter zusammenlegen.

| Menge | Bauteil | Prüfen |
| --- | --- | --- |
| 1 | ELEGOO Uno R3 oder Arduino Uno R3 mit USB-Datenkabel | Der Uno bleibt auf dem Tisch. |
| 3 | Flache SG90 mit Kunststoffgetriebe | Je ein passendes Servohorn und die kleine Schraube für die Welle |
| 1 | Geregelte 5-V-Servoversorgung mit Schalter | Genug Strom für alle drei Servos unter Last, passende Verteiler und Kabel |
| 8 oder 10 | M3-Schrauben und ebenso viele Muttern | Zwei davon entfallen ohne Kopf. Für die sechs Gelenke vorzugsweise Nylon. |
| Mindestens 6 | Dünne Nylon-Unterlegscheiben | Je eine zwischen den beweglichen Teilen |
| 5 + 3 + 3 | Kleine Schrauben | Fünf für die Servogehäuse, drei für die Wellen, drei passende Verbindungen zwischen gedruckten Beinen und Hörnern |
| 1 Satz | Handwerkzeug | Kleiner Kreuzschlitzdreher, passender Schlüssel, Feile, Messschieber und Klebeband |

Für die ersten Schritte sind weder die ursprüngliche ATmega8-Platine noch Akku, Bluetooth oder Sensoren erforderlich. Die vier Löcher im Kopf sind für die ursprünglichen IR-Bauteile gedacht. Der Ultraschallsensor HC-SR04 aus dem Kit passt dort nicht direkt hinein.

## Druckdateien auswählen

Die Links öffnen die [Originalteile von Penny #3](https://github.com/ssloy/penny/tree/0526dc4/hardware/body) auf GitHub. Öffne dort die gewünschte Datei und klicke auf **Download raw file**. Wenn du das lokale Unterrichtspaket hast, verwende stattdessen den vollständigen Satz aus dem Ordner `Druckteile`. Er enthält überarbeitete Bohrungen und Mutternaufnahmen.

| Platte | Datei | Stück |
| --- | --- | ---: |
| 1 | [Chassis.stl](https://github.com/ssloy/penny/blob/0526dc4/hardware/body/Chassis.stl) | 1 |
| 1 | [FrontServoMount.stl](https://github.com/ssloy/penny/blob/0526dc4/hardware/body/FrontServoMount.stl) | 1 |
| 1 | [Head.stl](https://github.com/ssloy/penny/blob/0526dc4/hardware/body/Head.stl) · optional | 1 |
| 2 | [FrontLeftLeg.stl](https://github.com/ssloy/penny/blob/0526dc4/hardware/body/FrontLeftLeg.stl) | 1 |
| 2 | [FrontRightLeg.stl](https://github.com/ssloy/penny/blob/0526dc4/hardware/body/FrontRightLeg.stl) | 1 |
| 2 | [BackLeftLeg.stl](https://github.com/ssloy/penny/blob/0526dc4/hardware/body/BackLeftLeg.stl) | 1 |
| 2 | [BackRightLeg.stl](https://github.com/ssloy/penny/blob/0526dc4/hardware/body/BackRightLeg.stl) | 1 |
| 2 | [CenterLegs.stl](https://github.com/ssloy/penny/blob/0526dc4/hardware/body/CenterLegs.stl) | 1 |
| 2 | [LegPushRodFinal.stl](https://github.com/ssloy/penny/blob/0526dc4/hardware/body/LegPushRodFinal.stl) | **2** |

**Mit Kopf ergeben neun Dateien zehn Teile.** Drucke die Schubstange zweimal. Die gesamte Baugruppe als GLB oder als zusammengesetzte STL ist nur zum Anschauen gedacht.

## In Bambu Studio vorbereiten

1. Wähle dein Druckermodell, PLA und eine 0,4-mm-Düse. Importiere die STL-Dateien einzeln in Millimetern mit 100 % Skalierung. Bei der Frage nach einem einzigen Objekt mit mehreren Teilen wählst du Nein.
2. Lege zwei Platten entsprechend der Tabelle an. Dupliziere die Schubstange auf Platte 2. Die Beine liegen mit der großen flachen Seite auf dem Bett. Das Chassis steht mit den beiden Stegen nach oben. Beim optimierten Satz ist die Lage bereits eingestellt.
3. Starte mit 0,20 mm Schichthöhe, drei Wandlinien und 20 % Füllung. Verwende auf Platte 1 bei Bedarf automatische Baumstützen nur vom Bett aus. Bei den optimierten Teilen ist 45° ein erprobter Slicer-Startwert. Platte 2 kommt dort ohne Stützen aus.
4. Kontrolliere die Vorschau Schicht für Schicht. Bleiben die Gelenklöcher frei? Sind die Brücken am vorderen Halter unterstützt? Beim Originalchassis können dünne Zwischenhäute in den vier äußeren Mutternaufnahmen bleiben. Beim externen Uno bleiben diese Taschen ungenutzt.
5. Drucke im Zweifel zuerst eine Schubstange zur M3-Passprobe und prüfe das Chassis mit den echten Servos, bevor ihr eine ganze Klasse versorgt. Hinten misst die lichte Weite im Modell rund 23,2 mm. Die beiden Servos sitzen mit etwa 12,5 mm Achsabstand nebeneinander.

Für den optimierten Satz ergab eine digitale Slicer-Probe auf dem Bambu A1 mini etwa **42 g PLA und 2 h 9 min** einschließlich Stützen. Die tatsächlichen Werte hängen von Drucker, Profil und Bauteilsatz ab.
