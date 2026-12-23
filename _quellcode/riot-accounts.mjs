// Eine gespeicherte Änderung (auch eine leere ID) hat Vorrang vor den Vorgaben.
export function mainAccounts(saved, defaults) {
  return { ...defaults, ...saved };
}
