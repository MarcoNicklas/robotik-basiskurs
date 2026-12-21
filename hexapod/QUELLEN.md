# Otto Quad · Herkunft und Änderungen

## Konstruktion und Lizenz

**Otto DIY Quadruped robot**, Variante „Bigger design“, von [Otto Robot](https://www.printables.com/@OttoDIY), [Printables-Modell 167324](https://www.printables.com/model/167324-otto-diy-quadruped-robot). Die Modellbeschreibung vom 10. November 2025 nennt [Otto DIY](https://www.printables.com/model/31955-otto-diy-build-your-own-robot) und [Poor Mini Kame von Makergal3D](https://www.printables.com/model/76672-poor-mini-kame-8-dof-quadruped-robot) als Vorlagen.

Die Druckdaten und die davon abgeleiteten 3D-Ansichten in diesem Ordner werden unter [Creative Commons Namensnennung – Weitergabe unter gleichen Bedingungen 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/deed.de) bereitgestellt. Bei Weitergabe bitte Titel, Urheber, Quelle, Lizenzlink und Änderungen nennen. Bearbeitungen stehen unter derselben Lizenz.

## Was geändert wurde

- Die STL-Dateien für Rumpf, Kopf, Hüftpaar und acht Stifte stammen unverändert aus dem Satz „Bigger design“.
- Aus dem Beinpaar wurden zwölf Dreiecke zweier winziger anhaftender Netzreste entfernt. Die Position der verbleibenden Punkte blieb bei der Reparatur erhalten. Für die Drucklage wurden die Teile gemeinsam um 0,501268° gedreht, zentriert und auf dem Druckbett abgesetzt. Dieser Satz heißt `ottoquadbigger_legs_flat.stl`.
- Für die Baugruppenansicht wurden die Teile getrennt, ausgerichtet, vervielfältigt und eingefärbt. Servo- und Sensormodelle, Schrauben und die Animation sind didaktische Ergänzungen. Die Ansicht zeigt die angenommene Standstellung. Sie dient der Orientierung und eignet sich nicht als einteiliger Ausdruck.
- Die drehbaren Einzelteile und ihre Vorschaubilder im Ordner `Bauteile` stammen aus der farbigen Baugruppe und stehen ebenfalls unter CC BY-SA 4.0. Die ergänzenden SVG-Zeichnungen zeigen Zubehör und Elektronik vereinfacht.
- Die Unterrichtsanleitung verwendet einen externen Uno R3, eine eigene Servoversorgung und ein eigenes Testprogramm mit seriellen Befehlen. Die Originalausstattung mit Nano, I/O-Platine, Akku und optionaler Funksteuerung ist eine andere Ausbaustufe.

- Im 3D-Modell sind die gespiegelten Fußachsen hinten rechts und vorne links an den Lagerbohrungen ausgerichtet. Die Druckteile bleiben unverändert.
- `Einzeltest.glb` zeigt einen einzelnen losen SG90 mit drei Steckbrücken am Uno. `Einzeltest.ino` bewegt ihn einmal und lässt ihn in der Mitte stehen.
- `Otto_Quad_Kabel.glb` dient der stromlosen Signalzuordnung. Uno und Stecker sind vergrößert. Die Leitungen von acht Gelenken bis zu den Steckern sind schematisch gebündelt und überschneiden sich stellenweise. Rot und Braun enden am Stecker. Eine Stromversorgung zum Laufen gehört nicht zur dargestellten Kit-Schaltung.
- Der HC-SR04 liegt zur besseren Ansicht neben dem Uno. Der passive Summer und der 330-Ω-Widerstand sitzen im Modell auf einem Steckbrett mit 830 Kontakten. Kabel, Bauteilgrößen und Farben sind vereinfacht.

## Starter-Kit und Versuche

- [Amazon-Artikel B01IHCCKKK](https://www.amazon.de/dp/B01IHCCKKK) · [Zuordnung zu GE-EL-KIT-001](https://dgxtech.com/de/sales/elegoo-uno-r3-ultimate-starter-kit-kompatibel-mit-arduino-ide-vollstaendigster-elektronik-projekt-baukasten-mit-deutschem-tutorial-uno-r3-mikrocontroller-board-und-zubehoer-mehr-als-200-teile).
- [ELEGOO UNO R3 Most Complete Starter Kit](https://de.elegoo.com/products/elegoo-uno-most-complete-starter-kit) · [Anleitungen für die Kit-Versionen](https://www.elegoo.com/blogs/arduino-projects/elegoo-uno-r3-project-the-most-complete-starter-kit-tutorial) · [Lieferumfang, S. 6–7](https://manuals.plus/m/38eb17a8372081e4712bd8e386e3fb8814f9f32378c2f2388bfb85afc4f85ee4_optim.pdf#page=6). Revision, Widerstandswert und Stecker an der eigenen Box prüfen.
- ELEGOO zu [einem SG90 am Uno](https://wiki.elegoo.com/en/oshw-getting-started-%26-kits/servo-uno), [passivem Summer](https://wiki.elegoo.com/en/oshw-getting-started-%26-kits/passivebuzzer-uno) und [Steckbrettmodul mit höchstens 700 mA](https://wiki.elegoo.com/en/oshw-getting-started-%26-kits/dc-motor-uno). Die Übungen wurden für den Basiskurs angepasst.

## Technische Quellen

- [Arduino Uno R3 · Pinbelegung](https://docs.arduino.cc/resources/pinouts/A000066-full-pinout.pdf) und [Datenblatt](https://docs.arduino.cc/resources/datasheets/A000066-datasheet.pdf) zur Orientierung der Anschlüsse.

- [Otto Quad von JARS](https://github.com/jarsoftelectrical/OTTOquad) mit [Montagebildern](https://github.com/jarsoftelectrical/OTTOquad/tree/master/Assembly) und [Servoanordnung der Firmware V9](https://github.com/jarsoftelectrical/OTTOquad/blob/2facba378ef6d9c3b466f41a227bd49b4e47c0c9/firmwareVER_9/OTTOKame.cpp#L22-L38). Die runden Lagerstifte dieser Druckversion unterscheiden sich von Teilen in älteren Abbildungen.
- [Arduino zur Stromversorgung von Servos](https://docs.arduino.cc/learn/electronics/servo-motors/) und [Adafruit zur gemeinsamen Masse](https://learn.adafruit.com/using-servos-with-circuitpython/hardware).
- [Datenblatt zum HC-SR04](https://cdn.sparkfun.com/datasheets/Sensors/Proximity/HCSR04.pdf) und [Servo-Bibliothek von Arduino](https://github.com/arduino-libraries/Servo).
