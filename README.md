# TALENT ZA ROHOM

Aplikácia TALENT ZA ROHOM pomáha talentovaným ľuďom nájsť ďalších ľudí s podobnými záujmami v ich okolí a vytvárať s nimi skupiny.

## Čo aplikácia ponúka

- **Profil talentu** – používateľ si vytvorí profil, uvedie svoje záujmy, skúsenosti a odkazy na externé stránky. Môže zadať aj svoju polohu, aby aplikácia vedela vyhľadávať ľudí v okolí.
- **Vyhľadávanie talentov** – používatelia môžu objavovať ľudí podľa ich záujmov a blízkosti.
- **Skupiny** – ľudia si môžu zakladať skupiny alebo sa k nim pridať. V skupine môže administrátor spravovať členov a určovať, kto môže upravovať jej obsah.
- **Kalendár skupiny** – členovia si môžu plánovať stretnutia a skúšky. Pri udalostiach uvedú čas, miesto, názov a informáciu, či je možné ich zrušiť.
- **Príspevky** – používatelia môžu zverejňovať obsah samostatne alebo v mene skupiny so súhlasom jej administrátora.
- **Členstvo a hľadanie skupiny** – na profile možno uviesť, do ktorej skupiny používateľ patrí, alebo že hľadá skupinu.

## Backend

Aplikácia používa Firebase Authentication na registráciu a prihlasovanie a Firebase Realtime Database na používateľské profily.

### Konfigurácia

Hodnoty Firebase nastav v súbore `TALENT_ZA_ROHOM/.env` podľa šablóny `TALENT_ZA_ROHOM/.env.example`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_FIREBASE_DB_URL=https://<projekt>-default-rtdb.<region>.firebasedatabase.app
```

Súbor `.env` je v `.gitignore`; neposielaj ho do GitHubu. Premenné s prefixom `EXPO_PUBLIC_` sú súčasťou klientskej aplikácie, preto do nich neukladaj tajné serverové kľúče.

### Štruktúra Realtime Database

Profil každého používateľa je uložený pod jeho UID z Firebase Authentication:

```text
users/
  <uid>/
    meno: "..."
    email: "..."
    adresa: "..."
    zaujem: "..."
    vytvorene: "..."
```

Klient číta a zapisuje profil na `/users/{uid}.json?auth={idToken}`. Heslo sa ukladá iba vo Firebase Authentication, nikdy do databázy. Ďalšie súkromné položky možno ukladať analogicky pod `/ulohy/{uid}`.

### Realtime Database Rules

Nastav v Firebase Console → Realtime Database → Rules. Tieto pravidlá povoľujú prihlásenému používateľovi čítať a meniť iba dáta uložené pod vlastným UID:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    },
    "ulohy": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
```

Po uložení pravidiel skontroluj v konzole, že sú nasadené v správnej Realtime Database. Prístup do `/users/{cudzie-uid}` musí byť zamietnutý.

## Screenshoty aplikácie
![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150349](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150349.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150427](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150427.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150453](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150453.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150516](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150516.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150523](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150523.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150529](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150529.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150534](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150534.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150543](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150543.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150607](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150607.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150630](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150630.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 150707](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 150707.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 151411](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 151411.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 151548](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 151548.png>)

![Screenshot aplikácie: Snímka obrazovky 2026-10-07 151602](<TALENT_ZA_ROHOM/assets/screen/Snímka obrazovky 2026-10-07 151602.png>)

