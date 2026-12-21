# Otto Quad · Material und Druck

## Was auf den Tisch gehört

| Menge | Bauteil | Worauf du achten solltest |
| --- | --- | --- |
| 1 | ELEGOO Uno R3 oder Arduino Uno R3 mit USB-Datenkabel | Der Uno bleibt für den Versuch neben dem Roboter. |
| 8 | SG90-Microservos, Positionsregelung, für 5 V geeignet | Vier schwenken die Hüften, vier heben und senken die Füße. Keine 360°-Dauerläufer verwenden. |
| 8 Sätze | Einarmige Servohörner, Wellenschrauben und Befestigungsschrauben | Vor dem Druck an einer Aufnahme prüfen. Je Servo eine Wellenschraube und in der Regel zwei Schrauben an den Gehäuselaschen vorsehen. |
| 1 | Abschaltbare, geregelte 5-V-Quelle für die Servos | Ausreichend belastbare und abgesicherte Verteilung mit gemeinsamer Masse zum Uno |
| 1 Satz | Leitungen, Verteiler und Markierungen | Die acht Signale gehen einzeln zum Uno. Rot und Masse werden separat verteilt. |
| Optional | HC-SR04 und passiver Piezo-Summer, 330-Ω-Widerstand | Der mitgelieferte Kopf hat zwei runde Öffnungen für den Ultraschallsensor. |
| 1 Satz | Kleiner Kreuzschlitzdreher, Messschieber, Feile, Klebeband und stabiler Sockel | Für den ersten Servotest müssen alle Füße frei hängen. |

**Mit den Starter-Kits arbeiten.** Zähle zuerst die passenden Positionsservos. Steht ein SG90 pro Kit zur Verfügung, fehlen für diesen Vierbeiner sieben. Ihr könnt mehrere Kits zusammenlegen und vorhandene SG90 aus anderen Projekten verwenden. Mit einem einzigen Servo lässt sich vorab eine Gelenkaufnahme ausprobieren.

In der Modellbeschreibung ist ein Nano mit I/O-Platine vorgesehen. Für den kabelgebundenen Aufbau reichen der Uno und die getrennte Stromversorgung. Bluetooth, LiPo, Wandler und LED-Matrix sind für diese Übung entbehrlich.

## Fünf Dateien, 18 Druckteile

**[Druckdateien als ZIP herunterladen](Druckteile.zip)** und entpacken. Importiere die Dateien in Millimetern bei 100 %. Dupliziere in Bambu Studio nur das komplette Hüftpaar und das komplette Beinpaar.

| STL-Datei | Inhalt | Drucke |
| --- | --- | ---: |
| [body](Druckteile/ottoquadbigger_body.stl) | 1 Rumpf mit vier Servoaufnahmen | 1 × |
| [head](Druckteile/ottoquadbigger_head.stl) | 1 Kopf mit zwei runden Öffnungen | 1 × |
| [hips](Druckteile/ottoquadbigger_hips.stl) | 2 spiegelbildliche Hüften | **2 ×** |
| [legs_flat](Druckteile/ottoquadbigger_legs_flat.stl) | 2 spiegelbildliche Beine | **2 ×** |
| [pins](Druckteile/ottoquadbigger_pins.stl) | 8 runde Lagerstifte | 1 × |

Zähle vor dem Zusammenbau einmal nach. Du brauchst einen Rumpf, einen Kopf, vier Hüften, vier Beine und acht Stifte. Die Dateien für „Compact design“ gehören zu einer anderen Variante.

## In Bambu Studio vorbereiten

1. Wähle dein Druckermodell, PLA, eine 0,4-mm-Düse und zunächst 0,20 mm Schichthöhe mit 15 % Füllung. Der Konstrukteur empfiehlt als Ausgangspunkt einen Druck ohne Raft und Stützen.
2. Lass die Bauteile in ihrer gespeicherten Drucklage und setze sie auf das Bett. Der Kopf liegt auf seinem Dach, der Rumpf auf dem Boden und die Stifte stehen mit der breiten Seite unten.
3. Drucke für die Passprobe zuerst ein Hüftpaar, ein Beinpaar und den Satz Stifte. Lege einen echten Servo und ein Horn an. Prüfe, ob die Schraublaschen passen und das Gelenk ohne Klemmen schwenken kann.
4. Kontrolliere die Vorschau, besonders die Brücken an den Servoausschnitten bei etwa 12 mm Höhe. Setze nur bei Bedarf lokal Stützen. Drucke dann die restlichen Teile. Halte die beiden Teile jedes Paares nach dem Ablösen auseinander und beschrifte sie.
5. Entferne lose Fäden und Grate. Halte Bohrungen, Führungsbügel und Rastnasen frei. Vergrößere enge Passungen erst nach einer Prüfung mit den echten Teilen.

**Planungswert für einen A1 mini.** Die einzeln geslicten Dateien ergeben mit den nötigen Wiederholungen rund 127 g PLA und 6 h 13 min. Das war eine digitale Probe mit Bambu Studio 2.8.2.61 und dem Profil „0,20 mm Standard“. Gemeinsame Druckplatten und abweichende Einstellungen verändern die Werte.

Die Datei `legs_flat` enthält das auf der Auflagefläche ausgerichtete und reparierte Beinpaar. Alle fünf Druckdateien wurden ohne Druckwarnung geslicet. Die Hüften haben im ursprünglichen Netz fünf punktförmige Flächenkontakte. Prüfe bei einem anderen Slicer die Vorschau. Die Passungen wurden noch nicht physisch getestet.
