# Penny #3 zusammenbauen

Zwei Servos bewegen jeweils die Vorder- und Hinterbeine einer Seite. Eine Schubstange überträgt die Drehung vom Hinterbein auf das Vorderbein. Der dritte Servo kippt die beiden mittleren Beine wie eine Wippe. So kann Penny ihr Gewicht von einer Seite auf die andere verlagern.

**Für die ersten Tests bleiben Uno und Stromversorgung neben dem Roboter.** Der kleine Kopf ist eine Blende für die Infrarotsensoren der ursprünglichen Penny. Für die ersten Schritte brauchst du weder die Sensoren noch den Kopf.

## 1. Teile sortieren

Lege das Chassis mit der flachen Unterseite auf den Tisch. Die schmale Zunge mit den zwei Löchern zeigt von dir weg. Dort ist vorne. Die beiden hohen Querstege stehen hinten bei dir. Links und rechts beziehen sich im Folgenden auf Pennys Laufrichtung.

| Einbauort | Druckteil | Woran du es erkennst |
|---|---|---|
| Grundplatte | `Chassis.stl` | Schmale Zunge vorn, breites rundes Ende hinten |
| Halter vorn | `FrontServoMount.stl` | U-förmige Aufnahme mit zwei seitlichen Laschen und einem Querbalken |
| Vorne links und vorne rechts | `FrontLeftLeg.stl` und `FrontRightLeg.stl` | Zwei gleich große Löcher pro Bein |
| Hinten links und hinten rechts | **`BackRightLeg.stl` und `BackLeftLeg.stl`** | Großes Loch für die Servoachse, zwei kleine Löcher und außen ein Gelenkloch |
| Mitte | `CenterLegs.stl` | Beide Beine sind miteinander verbunden |
| Links und rechts | 2 × `LegPushRodFinal.stl` | Gekröpfte Stangen mit je einer Öse an beiden Enden |
| Vorne, optional | `Head.stl` | Vier kleine Augenöffnungen und eine Befestigungslasche |

> **Achtung beim Sortieren der Hinterbeine.** Im zusammengesetzten CAD-Modell liegt `BackRightLeg` hinter `FrontLeftLeg`. Auf der anderen Seite liegt `BackLeftLeg` hinter `FrontRightLeg`. Lege die Teile vor dem Anschrauben spiegelbildlich aus. Die dünnen Beinschäfte sitzen an den Vorderbeinen an der vorderen Kante des Querarms und an den Hinterbeinen an der hinteren Kante.

### Schrauben und Werkzeug bereitlegen

Du brauchst einen kleinen Kreuzschlitzschraubendreher, einen passenden Schlüssel für deine Muttern, eine feine Feile, ein Lineal und möglichst einen Messschieber. Klebeband und ein Stift helfen, die Kabel zu markieren.

| Stelle | Benötigte Befestigung | Materialstärke im Modell vor Scheiben und Mutter |
|---|---|---|
| Zwei Vorderbeinachsen | 2 × M3 mit Mutter und Nylon-Gleitscheibe | 4 + 3,3 mm |
| Vier Enden der Schubstangen | 4 × M3 mit Mutter und Nylon-Gleitscheibe | 4 + 4 mm |
| Vorderer Halter am Chassis | 2 × M3 mit Mutter | 3 + 5 mm |
| Kopf am Chassis, optional | 2 × M3 mit Mutter | 3 + 3 mm |
| Gehäuse der drei SG90 | 4 kleine Befestigungsschrauben hinten, 1 oben am vorderen Halter | Vorhandene Schrauben mit den Vorbohrungen abgleichen |
| Servohörner auf den Wellen | 3 Original-Wellenschrauben | Jeweils die passende Schraube aus dem Servobeutel |
| Beine an den Hörnern | Je 1 passende kleine Schraubverbindung neben der Welle, insgesamt 3 bei einarmigen Hörnern | Abhängig vom Lochbild und der Dicke deiner Hörner |

Für den Aufbau mit Kopf ergeben sich **10 M3-Schrauben und 10 passende Muttern**, davon sechs an beweglichen Gelenken. Für diese sechs Verbindungen empfiehlt die Originalanleitung Nylonschrauben und Nylon-Unterlegscheiben. Lege mindestens eine dünne Scheibe je Gelenk, also sechs Stück, bereit. Bei Bedarf kommt eine weitere unter die Mutter. Wähle eine mit den Schrauben verträgliche Muttersicherung, die das Gelenk beweglich lässt.

**Schraubenlänge bestimmen**

Halte die Teile mit Scheiben und Mutter zusammen. Miss vom Sitz des Schraubenkopfes bis zur Außenseite der Mutter. Die Schraube soll die Mutter vollständig durchgreifen und noch ein bis zwei Gewindegänge zeigen. Prüfe, dass das Ende in keiner Stellung anschlägt. Die Materialstärken oben stammen aus dem Modell. Die Originalanleitung gibt keine verbindlichen Schraubenlängen an.

## 2. Passung prüfen und Servos zentrieren

1. Entferne Stützmaterial und lose Fäden. Prüfe besonders die Schlitze vorn und die Unterseiten der Querstege. Entferne nur störende Grate.
2. Schiebe eine M3-Schraube durch jede Öse und durch die beiden Löcher jedes Vorderbeins. Die Schraube muss ohne Eindrehen durchgleiten. Bearbeite die kleinen Löcher für die Servoschrauben separat. Sie sind absichtlich enger.
3. Probiere die drei **flachen SG90-Positionsservos mit Kunststoffgetriebe** ohne Hebel in ihren Aufnahmen aus. Hinten müssen beide Gehäuse nebeneinander passen. Die Schraublöcher der Laschen müssen über den Vorbohrungen stehen. Geht das nur mit Druck, kontrolliere die Maße deiner Servos.
4. Klebe an die Kabel die Markierungen **L · D9**, **R · D10** und **M · D6**. L und R sind die beiden hinteren Servos. M sitzt vorne und bewegt das mittlere Beinpaar.
5. Verbinde die Servos nach der Verdrahtungsanleitung. Starte den Uno-Sketch in der Neutralstellung mit **1500 µs**. Warte, bis alle drei Wellen stehen. Schalte die Servoversorgung ab und ziehe das USB-Kabel ab. Behalte die Stellung der Wellen bei.

**Kontrolle** · Alle drei Servos bleiben ohne Last ruhig. Wenn ein Servo dauerhaft dreht, kontrolliere seinen Typ. Ein Servo mit Endlosdrehung eignet sich hier nicht.

## 3. Kopf und vorderen Halter montieren

1. Wenn du den Kopf verwendest, lege seine flache Lasche **oben** auf die schmale Zunge des Chassis. Die vier Augenöffnungen zeigen nach vorne. Stecke zwei M3-Schrauben durch die beiden mittigen Bohrungen und befestige die Muttern auf der Unterseite. Die Augenöffnungen sind für IR-Bauteile ausgelegt. Ein HC-SR04 benötigt einen eigenen Halter.
2. Stelle den vorderen Halter auf die erhöhte Fläche direkt hinter dem Kopf. Die zwei weit auseinanderliegenden Laschen liegen unten auf dem Chassis. Der kurze Querbalken mit den zwei eng benachbarten Bohrungen liegt oben und zeigt Richtung Kopf.
3. Richte die beiden unteren Löcher mit den seitlichen Bohrungen im Chassis aus. Verschraube den Halter mit zwei M3-Schrauben und Muttern. Ziehe beide Seiten abwechselnd an, bis der Halter fest sitzt.
4. Setze Servo **M** von der Chassismitte aus in die Aufnahme. Die schmale Gehäuseseite passt zwischen die Wangen. Die Welle zeigt waagerecht nach hinten und liegt in der oberen Hälfte des Servos. Führe die untere Befestigungslasche in den breiten rechteckigen Schlitz im Boden. Lass das Kabel frei.
5. Sichere die obere Lasche mit einer kleinen Servobefestigungsschraube durch die Lasche in die Vorbohrung des Halters. Falls sich der Servo bei bereits montiertem Halter nicht einfädeln lässt, löse dessen zwei M3-Schrauben und setze beides gemeinsam ein.

**Kontrolle** · Die untere Lasche sitzt im Schlitz, das Gehäuse wackelt nicht. Beide Löcher auf dem oberen Querbalken sind frei. Sie nehmen später die Vorderbeine auf.

## 4. Das mittlere Beinpaar anbringen

Das weiße Kunststoffteil mit der verzahnten Aufnahme heißt **Servohorn**. Die kleine mittige Schraube sichert das Horn auf der Welle. Eine weitere, seitlich versetzte Schraube verbindet das Horn mit dem gedruckten Bein. Das große Loch im Druckteil dient als Zugang zur Wellenschraube.

1. Lege das Horn an die Seite von `CenterLegs`, die zum Servo zeigen wird. Seine verzahnte Aufnahme zeigt zum Servo. Richte seine Nabe auf das große Loch aus.
2. Im Referenzmodell zeigt der einzelne Hornarm in Pennys Fahrtrichtung gesehen nach rechts. Die kleinen Löcher im Druckteil liegen je **13 mm** von der Mitte entfernt. Halte das Horn gegen das Licht und prüfe, ob ein Loch fluchtet.
3. Verbinde das Horn mit dem Beinpaar durch das passende kleine Loch. Verwende eine Schraube, die im Horn sicher greift oder sich mit einer passenden Mutter sichern lässt. Prüfe den Freigang zur Servofront. Falls das Lochbild nicht passt, vergleiche zuerst die übrigen Hörner aus dem Servobeutel.
4. Setze das Beinpaar mit dem Horn auf die zentrierte Welle. Die beiden Füße zeigen nach unten und stehen gleich hoch. Drehe die Original-Wellenschraube durch die große Öffnung ein. Wenn der Querarm schief steht, nimm das Horn ab und versetze es auf der Verzahnung um einen Zahn.

**Kontrolle** · Richtig montiert kann das mittlere Beinpaar um eine Achse in Laufrichtung kippen. Die Füße stehen auf gegenüberliegenden Seiten des Chassis. Die Welle soll sich bei der Montage nicht mitdrehen.

## 5. Hintere Servos und Hinterbeine montieren

1. Setze **L** und **R** nebeneinander zwischen die beiden hinteren Querstege. Die Laschen liegen auf den Stegen. Die Wellen zeigen senkrecht nach oben und befinden sich nahe am abgerundeten Heck.
2. Verlege die Kabel, bevor du die Laschen festschraubst. Pro Servo greift eine Befestigungsschraube in den vorderen und eine in den hinteren Steg. Die vier außen in der flachen Bodenplatte liegenden Sechskanttaschen bleiben für den externen Uno frei.
3. Lege die passenden Hinterbeine bereit. Das große Loch jedes Hinterbeins liegt über der Servowelle. Der Hornarm liegt unter dem waagerechten Teil des Beins und weist nach außen.
4. Die beiden kleinen Löcher jedes Hinterbeins liegen **6 und 14 mm** von der Wellenmitte entfernt. Im Referenzmodell fluchtet das Loch bei 14 mm mit dem Horn. Verbinde jedes Bein an einer passenden Stelle fest mit dem Horn. Das äußere Gelenkloch für die Schubstange bleibt frei.
5. Stecke die Hörner auf die zentrierten Wellen. Beide waagerechten Beinarme stehen in der Draufsicht auf einer geraden Linie quer zum Chassis. Sichere die Hörner mit den Original-Wellenschrauben.

**Kontrolle** · Die Hinterbeine zeigen seitlich nach außen. Nichts streift an Gehäuse oder Kabeln. Falls eine Welle beim Anbringen verdreht wurde, nimm das Horn ab und wiederhole die Zentrierung aus Schritt 2.

## 6. Vorderbeine und Schubstangen einsetzen

1. Lege die Vorderbeine auf den oberen Querbalken des vorderen Halters. Das Loch am abgerundeten, inneren Ende kommt auf den Drehpunkt. Das Loch nahe am Knick zum Fuß bleibt für die Schubstange frei.
2. Baue beide Vorderachsen von oben nach unten auf. Die Reihenfolge ist **Schraubenkopf → Vorderbein → dünne Nylonscheibe → Querbalken → gesicherte Mutter**. Ziehe nur so weit an, dass das Gelenk frei schwenkt und kaum wackelt.
3. Lege je eine Schubstange unter die beiden Beinarme derselben Seite. Die Ösen liegen außen. Die langen geraden Mittelstücke sind **zur Körpermitte** versetzt. Die Stangen verlaufen spiegelbildlich und kreuzen sich nicht.
4. Befestige jede Stange zuerst hinten, dann vorne. Die Reihenfolge ist **Schraubenkopf → Beinarm → dünne Nylonscheibe → Stangenöse → gegebenenfalls weitere Scheibe → gesicherte Mutter**. Verwende vorne und hinten gleich dicke Zwischenscheiben.
5. Die beiden Stangen müssen ohne Verbiegen auf die Gelenke passen. Bei Versatz prüfe zuerst die Lage der Hörner und die Zuordnung der Beine. Drücke die Servowellen beim Ausrichten nicht mit der Hand weiter.

**Kontrolle** · Von oben gesehen stehen die waagerechten Teile der Vorder- und Hinterbeine auf jeder Seite parallel. Der Abstand der beiden Drehpunkte einer Schubstange beträgt im Modell rund **87,2 mm**. Die Mittelbeine haben Platz unter den beiden Stangen.

## 7. Vor dem ersten Bodentest

- [ ] Alle drei Hörner sitzen mit ihrer Wellenschraube fest. Zwischen Horn und gedrucktem Bein gibt es kein Spiel.
- [ ] Die zwei Vorderachsen und die vier Stangengelenke sind gesichert und beweglich.
- [ ] Die Leitungen laufen mit etwas Spiel zum externen Uno und zur Servoversorgung. Keine Leitung verläuft zwischen Stange und Bein.
- [ ] Stelle Penny auf einen schmalen, stabilen Sockel unter der Bodenplatte. Alle sechs Füße schweben frei. Halte die Hände aus dem Bewegungsbereich.
- [ ] Schalte ein und prüfe zuerst die Neutralstellung. Teste danach jede Seite einzeln mit kleinem Ausschlag. Links müssen beide linken Beine gemeinsam vor- und zurückschwenken, rechts beide rechten. Der Mittelservo hebt einen Fuß und senkt den anderen.
- [ ] Bei anhaltendem Brummen, einem feststehenden Bein oder einer verbogenen Stange schaltest du sofort die Servoversorgung ab. Löse die betreffende Verbindung und prüfe den Freigang. Erst wenn die Einzeltests gelingen, folgt ein einzelner Schritt auf einer ebenen Fläche.

## Grundlagen der Anleitung

Die Einbaulagen und Maße sind aus den Einzelteilen und der [zusammengesetzten Penny-Baugruppe](https://github.com/ssloy/penny/tree/0526dc4/hardware/body) abgeleitet. Die [Montagefotos von Penny #3](https://github.com/ssloy/penny/tree/0526dc4#the-body) zeigen die Teile und ein Nylongelenk. Die [ursprüngliche Konstruktion von Jeremy Zimmer](https://community.robotshop.com/robots/show/penny) arbeitet mit einer kleinen Platine. Bei dieser Unterrichtsvariante bleibt der Uno extern. Die Reihenfolge und die Befestigungsvorschläge sind am realen Druck und an den tatsächlich verwendeten Servos zu überprüfen.
