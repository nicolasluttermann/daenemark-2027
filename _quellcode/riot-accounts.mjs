// Eine gespeicherte Änderung (auch eine leere ID) hat Vorrang vor den Vorgaben.
export function mainAccounts(saved) {
  return { Sammy: 'Proteintoaster#EUW', Jannes: 'JumpFroggi#EUW', ...saved };
}
