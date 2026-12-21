// Uno R3 per USB, genau ein loser SG90 ohne Hebel oder Last.
// Vor dem Umstecken USB abziehen. Alle anderen Servos abstecken.
// Orange an D9, Rot an 5V, Braun an GND. Niemals 9 V an den Servo.
// Bei Zittern, Blockade oder lautem Brummen sofort USB abziehen.

#include <Arduino.h>
#include <Servo.h>

const int SERVO_PIN = 9;
Servo servo;

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
  digitalWrite(LED_BUILTIN, LOW);

  servo.attach(SERVO_PIN, 1000, 2000);  // 90° entspricht 1500 µs.
  servo.write(90);                     // Zuerst zur Mitte.
  delay(500);
  servo.write(85);
  delay(300);
  servo.write(95);
  delay(300);
  servo.write(90);                     // Zurück zur Mitte.
  delay(400);

  servo.detach();                      // Stoppt nur die Steuersignale.
  digitalWrite(SERVO_PIN, LOW);
  digitalWrite(LED_BUILTIN, HIGH);     // LED L leuchtet. Jetzt USB abziehen.
}

void loop() {
  // Der Test läuft einmal pro Start oder Reset.
}
