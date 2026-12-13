const ERROR_MESSAGES = {
  EMAIL_EXISTS: 'Tento e-mail už je zaregistrovaný.',
  INVALID_EMAIL: 'E-mail nemá správny tvar.',
  INVALID_LOGIN_CREDENTIALS: 'Nesprávny e-mail alebo heslo.',
  MISSING_PASSWORD: 'Zadaj heslo.',
  PROFIL_NENACITANY:
    'Profil sa nepodarilo načítať. Skontroluj pripojenie a pravidlá databázy.',
  PROFIL_NEULOZENY:
    'Účet vznikol, ale profil sa nepodarilo uložiť. Skontroluj pravidlá databázy a prihlás sa znova.',
  TOO_MANY_ATTEMPTS_TRY_LATER: 'Veľa pokusov. Skús to o chvíľu.',
};

export function prelozChybu(kod = '') {
  if (kod.startsWith('WEAK_PASSWORD')) {
    return 'Heslo musí mať aspoň 6 znakov.';
  }
  return ERROR_MESSAGES[kod] ?? 'Niečo sa pokazilo. Skús to znova.';
}
