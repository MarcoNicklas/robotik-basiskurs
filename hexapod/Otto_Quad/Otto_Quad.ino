/*
  OTTO QUAD Bigger Design | Uno R3 | acht Positionsservos
  Reihenfolge D2 bis D9, jeweils Huefte und Fuss:
  vorne rechts, hinten rechts, hinten links, vorne links.
  Die Richtungen gelten aus Sicht des Roboters.
  Anschluss und Diagonalgang orientieren sich an
  https://github.com/jarsoftelectrical/OTTOquad/tree/master/firmwareVER_9

  USB versorgt den Uno, separate geregelte 5 V versorgen die Servos.
  GND verbinden. Das Plus des Servonetzteils bleibt getrennt vom Uno.
  Serieller Monitor 115200 Baud, ein Zeichen pro Befehl, ? zeigt Hilfe.
  Optional: HC-SR04 an TRIG D12 / ECHO D11, passiver Summer an D13.
  s stoppt die Bewegung, die Servos halten aber weiter unter Strom.
  Bei einer Blockade sofort die Servoversorgung abschalten.
*/
#include <Arduino.h>
#include <Servo.h>

// Alle Tabellen sind von D2 bis D9 geordnet. Nach dem Justieren die
// Gruppen aus der Ausgabe von ? genau in dieser Reihenfolge eintragen.
//                  VR       HR       HL       VL
//                  D2  D3   D4  D5   D6  D7   D8  D9
int TRIMM_US[8]   = {0,  0,   0,  0,   0,  0,   0,  0};
int RICHTUNG[8]   = {1,  1,   1, -1,  -1,  1,  -1, -1};
// Positive Bewegung bedeutet Huefte nach vorn oder Fuss anheben.

const int MITTE_US = 1500;
const int TEST_US = 65;
const int STAND_US = 175;  // vorn nach vorn, hinten nach hinten
const int SCHRITT_US = 85;
const int HEBEN_US = 100;
const unsigned long PHASE_MS = 430;
const byte TRIG_PIN = 12, ECHO_PIN = 11, SUMMER_PIN = 13;

const byte MITTE = 0, TEST = 1, AUFSTELLEN = 2, STAND = 3;
const byte GANG = 4, ZENTRIEREN = 5, HALT = 6;
Servo servo[8];
byte modus = MITTE, auswahl = 0, phase = 0, zyklen = 0;
int soll[8], von[8], ziel[8];
unsigned long startMs, dauerMs;

int nullpunkt(byte i) {
  return MITTE_US + TRIMM_US[i];
}

void werte() {
  Serial.print(F("Auswahl D"));
  Serial.print(auswahl + 2);
  Serial.print(F(" | TRIMM_US = {"));
  for (byte i = 0; i < 8; ++i) {
    if (i) Serial.print(F(", "));
    Serial.print(TRIMM_US[i]);
  }
  Serial.print(F("} | RICHTUNG = {"));
  for (byte i = 0; i < 8; ++i) {
    if (i) Serial.print(F(", "));
    Serial.print(RICHTUNG[i]);
  }
  Serial.println(F("}"));
}

void hilfe() {
  Serial.println(F("n Mitte | s anhalten | ? Hilfe und Werte"));
  Serial.println(F("In Mitte: 2 bis 9 Pin waehlen, t Test, + oder - Trimm, u Richtung, h Stand"));
  Serial.println(F("Im Stand: e ein Zyklus, g vier Zyklen"));
  Serial.println(F("In Mitte oder Stand: m Abstand einmal messen, p kurzer Testton"));
  werte();
}

// Ein einzelner Messimpuls. Ohne Sensor endet der Versuch nach ca. 25 ms.
void abstandMessen() {
  static unsigned long letzteMessung = 0;
  static bool schonGemessen = false;
  if (schonGemessen && millis() - letzteMessung < 65UL) {
    Serial.println(F("Kurz warten und m erneut senden."));
    return;
  }
  letzteMessung = millis();
  schonGemessen = true;
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(3);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  unsigned long echoUs = pulseIn(ECHO_PIN, HIGH, 25000UL);
  if (echoUs < 116UL || echoUs > 23200UL) {
    Serial.println(F("Kein gueltiges Echo."));
    return;
  }
  Serial.print(F("Abstand ca. "));
  Serial.print((echoUs + 29UL) / 58UL);
  Serial.println(F(" cm"));
}

// Ein Zyklus hat sechs Phasen. Zuerst hebt Otto vorne rechts und hinten
// links an. Erst nach dem Absetzen wechselt er auf die andere Diagonale.
int versatz(byte i) {
  if (modus == TEST) return (i == auswahl && phase == 0) ? TEST_US : 0;
  if (modus != AUFSTELLEN && modus != GANG) return 0;

  bool huefte = (i % 2 == 0);
  bool vorn = (i < 2 || i >= 6);
  bool diagonalA = (i < 2 || (i >= 4 && i < 6));
  if (huefte) {
    int winkel = vorn ? STAND_US : -STAND_US;
    if (modus == GANG && phase >= 1 && phase <= 3) {
      winkel += diagonalA ? SCHRITT_US : -SCHRITT_US;
    }
    return winkel;
  }
  if (modus != GANG) return 0;
  bool heben = diagonalA ? (phase <= 1) : (phase == 3 || phase == 4);
  return heben ? HEBEN_US : 0;
}

void planePhase() {
  dauerMs = (modus == GANG || modus == TEST) ? PHASE_MS : 1200UL;
  for (byte i = 0; i < 8; ++i) {
    von[i] = soll[i];
    int puls = nullpunkt(i) + RICHTUNG[i] * versatz(i);
    ziel[i] = constrain(puls, 1120, 1880);
  }
  startMs = millis();
}

void starten(byte art, byte anzahl) {
  modus = art;
  phase = 0;
  zyklen = anzahl;
  planePhase();
}

void naechstePhase() {
  ++phase;
  if (modus == GANG && phase == 6) {
    --zyklen;
    if (zyklen > 0) phase = 0;
  }
  if ((modus == GANG && zyklen > 0) || (modus == TEST && phase == 1)) {
    planePhase();
  } else if (modus == GANG || modus == AUFSTELLEN) {
    modus = STAND;
    Serial.println(F("Stand. e oder g zum Gehen, n zur Mitte."));
  } else {
    modus = MITTE;
    Serial.println(F("Mitte. Bereit."));
  }
}

// Keine Wartepausen mit delay(). Dadurch bleiben s und n jederzeit aktiv.
void bewegen() {
  if (modus == MITTE || modus == STAND || modus == HALT) return;
  unsigned long zeit = millis() - startMs;
  if (zeit > dauerMs) zeit = dauerMs;
  for (byte i = 0; i < 8; ++i) {
    long weg = ziel[i] - von[i];
    soll[i] = von[i] + weg * (long)zeit / (long)dauerMs;
    servo[i].writeMicroseconds(soll[i]);
  }
  if (zeit == dauerMs) naechstePhase();
}

void befehl(char c) {
  if (c == '\n' || c == '\r' || c == ' ') return;
  if (c == 's') {
    modus = HALT;
    Serial.println(F("Halt. Servos halten. n zur Mitte."));
    return;
  }
  if (c == 'n') {
    starten(ZENTRIEREN, 0);
    return;
  }
  if (c == '?') {
    hilfe();
    return;
  }
  if ((modus == MITTE || modus == STAND) && (c == 'm' || c == 'p')) {
    if (c == 'm') {
      abstandMessen();
    } else {
      tone(SUMMER_PIN, 1200, 120);
      Serial.println(F("Testton an D13."));
    }
    return;
  }
  if (modus == STAND && (c == 'e' || c == 'g')) {
    starten(GANG, c == 'e' ? 1 : 4);
    return;
  }
  if (modus != MITTE) {
    Serial.println(F("Erst n senden oder Bewegungsende abwarten."));
    return;
  }
  if (c >= '2' && c <= '9') {
    auswahl = c - '2';
    werte();
  } else if (c == '+' || c == '-') {
    int t = TRIMM_US[auswahl] + (c == '+' ? 10 : -10);
    TRIMM_US[auswahl] = constrain(t, -100, 100);
    soll[auswahl] = nullpunkt(auswahl);
    servo[auswahl].writeMicroseconds(soll[auswahl]);
    werte();
  } else if (c == 'u') {
    RICHTUNG[auswahl] *= -1;
    werte();
  } else if (c == 't') {
    starten(TEST, 0);
  } else if (c == 'h') {
    starten(AUFSTELLEN, 0);
  } else if (c == 'e' || c == 'g') {
    Serial.println(F("Zuerst h fuer den Stand senden."));
  } else {
    Serial.println(F("? zeigt die Befehle."));
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(TRIG_PIN, OUTPUT);
  digitalWrite(TRIG_PIN, LOW);
  pinMode(ECHO_PIN, INPUT_PULLUP);  // definierter Pegel auch ohne Sensor
  for (byte i = 0; i < 8; ++i) {
    TRIMM_US[i] = constrain(TRIMM_US[i], -100, 100);
    RICHTUNG[i] = RICHTUNG[i] < 0 ? -1 : 1;
    soll[i] = nullpunkt(i);
    servo[i].attach(i + 2);
    servo[i].writeMicroseconds(soll[i]);
  }
  Serial.println(F("Otto Quad | Mitte. Bereit."));
  hilfe();
}

void loop() {
  if (Serial.available()) befehl(Serial.read());
  bewegen();
}
