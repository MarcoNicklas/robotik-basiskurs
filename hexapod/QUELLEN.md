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

## Technische Quellen

- [Otto Quad von JARS](https://github.com/jarsoftelectrical/OTTOquad) mit [Montagebildern](https://github.com/jarsoftelectrical/OTTOquad/tree/master/Assembly) und [Servoanordnung der Firmware V9](https://github.com/jarsoftelectrical/OTTOquad/blob/2facba378ef6d9c3b466f41a227bd49b4e47c0c9/firmwareVER_9/OTTOKame.cpp#L22-L38). Die runden Lagerstifte dieser Druckversion unterscheiden sich von Teilen in älteren Abbildungen.
- [Arduino zur Stromversorgung von Servos](https://docs.arduino.cc/learn/electronics/servo-motors/) und [Adafruit zur gemeinsamen Masse](https://learn.adafruit.com/using-servos-with-circuitpython/hardware).
- [Datenblatt zum HC-SR04](https://cdn.sparkfun.com/datasheets/Sensors/Proximity/HCSR04.pdf) und [Servo-Bibliothek von Arduino](https://github.com/arduino-libraries/Servo).
