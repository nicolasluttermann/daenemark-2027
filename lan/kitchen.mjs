// Planwerte für die Einkaufsliste, kein Live-Preisvergleich.
export const foods=[
 ['Nudeln','g',2.4],['Spaghetti','g',2.4],['Reis','g',3],['Kartoffeln','kg',1.8],['Mehl','g',1],['Zucker','g',1.5],['Haferflocken','g',2],
 ['Rinderhack','g',13],['Hackfleisch','g',10],['Hähnchenbrust','g',11],['Hähnchen','g',10],['Speck','g',14],['Salami','g',16],['Tofu','g',8],
 ['Tomaten','g',3.5],['Paprika','Stück',1],['Gurke','Stück',1],['Zwiebeln','Stück',.25],['Knoblauch','Zehen',.1],['Brokkoli','g',3.5],['Zucchini','Stück',1],
 ['Milch','l',1.2],['Sahne','ml',5],['Joghurt','g',2.5],['Butter','g',10],['Käse','g',10],['Gouda','g',9],['Parmesan','g',22],['Mozzarella','Packungen',1.1],
 ['Eier','Stück',.32],['Brötchen','Stück',.45],['Brot','Stück',2.8],['Toast','Packungen',1.8],['Öl','ml',3],['Olivenöl','ml',10],['Tomatenmark','g',6],
 ['Gehackte Tomaten','Dosen',1],['Kidneybohnen','Dosen',1],['Mais','Dosen',1],['Passierte Tomaten','ml',2],['Pizza','Stück',3],['Tortillas','Packungen',2.5],
 ['Salz','g',1],['Pfeffer','g',24],['Ketchup','ml',4],['Wasser','l',.5],['Cola','l',1.5],['Kaffee','g',18]
]
export const units=['g','kg','ml','l','Stück','Packungen','Dosen','Flaschen','Zehen','Bund','EL','TL']
const norm=s=>s.trim().toLowerCase().replace(/\s+/g,' ')
const base=u=>({kg:'g',l:'ml'}[u]||u)
const factor=u=>['kg','l'].includes(u)?1000:1
export const lookup=name=>foods.find(([n])=>norm(n)===norm(name))
export function estimate(name,qty,unit){
 const entry=lookup(name)
 if(!entry||base(entry[1])!==base(unit))return null
 return Math.round(entry[2]*qty*factor(unit)*100/(['g','ml'].includes(base(unit))?1000:1))
}
export function groceries(meals){
 const groups=new Map()
 for(const m of meals)for(const item of m.ingredients||[]){
  if(!item?.name||!units.includes(item.unit)||!(item.qty>0))continue
  const u=base(item.unit),id='food_'+encodeURIComponent(norm(item.name)+'|'+u).replaceAll('.','%2E')
  const g=groups.get(id)||{id,name:item.name,qty:0,unit:u,cents:0,unknown:false,dishes:new Set()}
  g.qty+=item.qty*factor(item.unit)
  if(item.cost==null)g.unknown=true
  else g.cents+=item.cost
  g.dishes.add(m.dish)
  groups.set(id,g)
 }
 return Array.from(groups.values(),g=>{
  const amount=Math.round(g.qty*1000)/1000
  const large=['g','ml'].includes(g.unit)&&amount>=1000
  return {...g,amount,qty:large?amount/1000:amount,unit:large?(g.unit==='g'?'kg':'l'):g.unit,dishes:[...g.dishes]}
 }).sort((a,b)=>a.name.localeCompare(b.name,'de'))
}
