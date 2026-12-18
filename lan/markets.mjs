export function starters(names, fullHistory=false) {
  const opening=Date.parse('2027-02-27T15:00:00+01:00')
  const rows=[
    ['solo','Live-Prognose · Wer gewinnt die SoloQ-Challenge?', [...names,'Geteilter Sieg','Niemand qualifiziert'],'Eingefrorene SoloQ-Endtabelle','Höchster offizieller Score unter Qualifizierten. Bereits gespielte Partien zählen mit.'],
    ['serie','Live-Prognose · Wer hat die längste SoloQ-Siegesserie?', [...names,'Gleichstand','Niemand qualifiziert'],'Vollständiger SoloQ-Spielverlauf','Längste ununterbrochene Siegesserie qualifizierter Spieler in der Challenge.'],
    ['penta','Schafft jemand während der LAN einen Pentakill?', ['Ja','Nein'],'Bestätigter Matchverlauf oder Clip','Nur abgeschlossene Solo/Duo-, Flex- oder interne 5v5-Spiele der LAN. Bei unklarer Datenlage stornieren.'],
    ['dauer','Wie lange dauert das erste interne 5v5?', ['Unter 25:00','25:00 bis 34:59','Ab 35:00'],'Bestätigter Endbildschirm','Erste abgeschlossene interne Partie, Spielzeit ohne Lobby. Bei Ausfall Erstattung.'],
    ['anzahl','Wie viele gültige interne 5v5 spielen wir insgesamt?', ['0–4','5–9','10–14','15 oder mehr'],'Bestätigte Runden','Nur dokumentierte, abgeschlossene interne 5v5. Keine Remakes.']
  ]
  return Object.fromEntries(rows.filter(([k])=>k!=='serie'||fullHistory).map(([k,q,a,src,rule])=>{
    const ranked=['solo','serie'].includes(k)
    return ['dk27_'+k,{q,src,rule,cat:ranked?'Challenge':'LAN',status:'draft',open:opening,
      close:Date.parse(ranked?'2027-03-15T15:00:00+01:00':'2027-03-29T14:00:00+02:00'),
      decide:Date.parse(ranked?'2027-03-29T12:00:00+02:00':'2027-04-05T12:00:00+02:00'),
      tie:ranked?'Bei Gleichstand die gemeinsame Option werten.':'Bei fehlendem Nachweis erstatten.',
      opts:a.map((t,i)=>({t,id:'o'+i}))}]
  }))
}
export function addDrafts(bank, drafts, now, by){
  const existing=bank?.mk||{}, mk={}
  for(const [id,m] of Object.entries(drafts)){
    const norm=q=>String(q).split('·').pop().trim().toLowerCase()
    if(existing[id]||bank?.imported?.[id]||m.close<=now||Object.values(existing).some(x=>x&&norm(x.q)===norm(m.q)))continue
    mk[id]={...m,createdAt:now,by,status:'draft'}
  }
  return Object.keys(mk).length?{mk, imported:Object.fromEntries(Object.keys(mk).map(k=>[k,true]))}:null
}
