/*
  Penny #3 | ELEGOO Uno R3 | drei SG90-Positionsservos
  D9 links, D10 rechts, D6 Mitte (in Laufrichtung).
  Externe, geregelte 5 V fuer die Servos. GND mit Uno-GND verbinden.
  Das externe Plus bleibt getrennt vom Uno. Der Uno bekommt USB-Strom.

  Serieller Monitor mit 115200 Baud. Ein Zeichen pro Befehl, ? zeigt Hilfe.
  s haelt die aktuelle Position. Bei Blockade Servoversorgung abschalten!
  Ablauf nach der Gangbeschreibung von Dmitry Sokolov (ssloy)
  https://github.com/ssloy/penny#gait-sequences
*/
#include <Arduino.h>
#include <Servo.h>

// Reihenfolge bei allen Dreiergruppen: links, rechts, Mitte.
// Nach der Justage koennen hier die ermittelten Werte eingetragen werden.
const byte PIN_NR[3] = {9, 10, 6};
int TRIMM_US[3]       = {0, 0, 0};  // Korrektur von -100 bis +100 Mikrosekunden
int RICHTUNG[3]       = {1, 1, 1};  // 1 oder -1
const int HUB_US[3]   = {120, 120, 90};  // kleine Ausschlaege zum Ausprobieren

const int MITTE_US = 1500;
const int TEST_US = 60;
const unsigned long PHASE_MS = 700;
const byte RUHE = 0, TEST = 1, LAUF = 2, ZURUECK = 3, HALT = 4;
Servo antrieb[3];
byte modus = RUHE;
byte auswahl = 0, phase = 0, rest = 0;

// Alle Positionen sind Impulslaengen in Mikrosekunden.
int ist[3], von[3], ziel[3];
unsigned long startMs, dauerMs;

int neutral(byte i) {
  return MITTE_US + TRIMM_US[i];
}

void werte() {
  Serial.print(F("Auswahl "));
  Serial.print(auswahl + 1);
  Serial.print(F(" | TRIMM_US = {"));
  for (byte i = 0; i < 3; i++) {
    if (i) Serial.print(F(", "));
    Serial.print(TRIMM_US[i]);
  }
  Serial.print(F("} | RICHTUNG = {"));
  for (byte i = 0; i < 3; i++) {
    if (i) Serial.print(F(", "));
    Serial.print(RICHTUNG[i]);
  }
  Serial.println(F("}"));
}

void hilfe() {
  Serial.println(F("1 links | 2 rechts | 3 Mitte | t einzeln testen"));
  Serial.println(F("+ / - trimmen | u Richtung umkehren | ? Werte und Hilfe"));
  Serial.println(F("e ein Zyklus | g vier Zyklen | s halten | n neutral"));
  werte();
}

// Die Seiten schwenken abwechselnd. Dazwischen kippt das mittlere Beinpaar.
// Phase 0 und 5 bis 6 erleichtern den Einstieg und Ausstieg aus dem Gang.
void planePhase() {
  int seite = 0, mitte = 0;
  dauerMs = PHASE_MS;
  if (modus == LAUF) {
    if (phase == 1 || phase == 2) seite = -1;
    if (phase == 3 || phase == 4) seite = 1;
    if (phase < 6) mitte = (phase == 2 || phase == 3) ? -1 : 1;
    if (phase == 0 || phase == 5 || phase == 6 || (phase == 1 && ist[0] == neutral(0))) {
      dauerMs = PHASE_MS / 2;
    }
  }

  for (byte i = 0; i < 3; i++) {
    von[i] = ist[i];
    int versatz = 0;
    if (modus == TEST && i == auswahl) {
      if (phase == 0) versatz = TEST_US;
      if (phase == 1) versatz = -TEST_US;
    } else if (modus == LAUF) {
      int hub = constrain(HUB_US[i], 0, 180);
      versatz = (i == 2 ? mitte : seite) * hub;
    }
    ziel[i] = neutral(i) + RICHTUNG[i] * versatz;
  }
  startMs = millis();
}

void startBewegung(byte art, byte zyklen) {
  modus = art;
  phase = 0;
  rest = zyklen;
  planePhase();
}

void weiter() {
  if (modus == LAUF && phase == 4 && --rest > 0) {
    phase = 1;
  } else {
    ++phase;
  }
  if (modus == ZURUECK || (modus == TEST && phase == 3) || (modus == LAUF && phase == 7)) {
    modus = RUHE;
    Serial.println(F("Neutral. Bereit."));
  } else {
    planePhase();
  }
}

void bewegen() {
  if (modus == RUHE || modus == HALT) return;
  unsigned long zeit = millis() - startMs;
  if (zeit > dauerMs) zeit = dauerMs;
  for (byte i = 0; i < 3; i++) {
    long weg = ziel[i] - von[i];
    ist[i] = von[i] + weg * (long)zeit / (long)dauerMs;
    antrieb[i].writeMicroseconds(ist[i]);
  }
  if (zeit == dauerMs) weiter();
}

void befehl(char c) {
  if (c == '\n' || c == '\r' || c == ' ') return;
  if (c == 's') {
    modus = HALT;
    Serial.println(F("Halt. Servos halten. n = zurueck zur Mitte."));
    return;
  }
  if (c == 'n') {
    startBewegung(ZURUECK, 0);
    return;
  }
  if (c == '?') {
    hilfe();
    return;
  }
  if (modus != RUHE) {
    Serial.println(F("Erst n senden oder Ende abwarten."));
    return;
  }
  if (c >= '1' && c <= '3') {
    auswahl = c - '1';
    werte();
  } else if (c == '+' || c == '-') {
    int t = TRIMM_US[auswahl] + (c == '+' ? 10 : -10);
    TRIMM_US[auswahl] = constrain(t, -100, 100);
    ist[auswahl] = neutral(auswahl);
    antrieb[auswahl].writeMicroseconds(ist[auswahl]);
    werte();
  } else if (c == 'u') {
    RICHTUNG[auswahl] *= -1;
    werte();
  } else if (c == 't') {
    startBewegung(TEST, 0);
  } else if (c == 'e' || c == 'g') {
    startBewegung(LAUF, c == 'e' ? 1 : 4);
  } else {
    Serial.println(F("? zeigt die Befehle."));
  }
}

void setup() {
  Serial.begin(115200);
  for (byte i = 0; i < 3; i++) {
    TRIMM_US[i] = constrain(TRIMM_US[i], -100, 100);
    RICHTUNG[i] = RICHTUNG[i] < 0 ? -1 : 1;
    ist[i] = neutral(i);
    antrieb[i].attach(PIN_NR[i]);
    antrieb[i].writeMicroseconds(ist[i]);
  }
  Serial.println(F("Penny | Neutral. Bereit."));
  hilfe();
}

void loop() {
  if (Serial.available()) befehl(Serial.read());
  bewegen();
}
