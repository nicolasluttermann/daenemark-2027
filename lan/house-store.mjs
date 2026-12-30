import {summary,validate} from './house-math.mjs?v=95'

export const ledgerID='houseCosts'
// Die Rollen steuern die Anzeige in der App. Die Datenbank hat einen gemeinsamen Gruppenzugang.
export function readLedger(record){
  return validate(JSON.parse(record.ledger))
}
export async function saveLedger(store,source,data,isAdmin){
  if(!isAdmin())throw Error('Nur im Admin-Modus möglich.')
  validate(data)
  // Erst bei Freigabe eine Ansicht ohne Buchungsliste oder Notizen bereitstellen.
  const overview=data.shared?JSON.stringify(summary(data)):null
  const rev=(source?.rev||0)+1
  const ledger=JSON.stringify(data)
  if(new TextEncoder().encode(ledger+(overview||'')).length>940000)
    throw Error('Zu viele Einträge. Bitte zuerst die Excel-Datei sichern.')
  const record={rev,ledger,overview}
  const ok=await store.tx('meta',ledgerID,current=>
    isAdmin() && (current?.rev??null)===(source?.rev??null) &&
    current?.ledger===source?.ledger ? record : null)
  if(!ok)throw Error('Die Abrechnung wurde anderswo geändert. Bitte neu öffnen und prüfen.')
  return record
}
