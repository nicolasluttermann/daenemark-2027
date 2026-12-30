// Kleine lokale XLSX-Datei ohne CDN. Texte (auch Notizen) sind nie Formeln.
const utf = new TextEncoder()
const xml = s => String(s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]))
const table = Array.from({length:256},(_,c)=>{
  for (let i=0;i<8;i++) c=(c>>>1)^((c&1)?0xedb88320:0)
  return c
})
function crc32(bytes) {
  let c=-1
  for(const b of bytes)c=(c>>>8)^table[(c^b)&255]
  return (c^-1)>>>0
}
function zip(files) {
  const local=[], central=[]
  let pos=0, size=0
  const u16 = n => new Uint8Array([n,n>>>8])
  const u32 = n => new Uint8Array([n,n>>>8,n>>>16,n>>>24])
  for(const [name,text] of Object.entries(files)){
    const path=utf.encode(name), data=utf.encode(text)
    // ZIP STORE, UTF-8, fester DOS-Zeitstempel
    const common=[u16(20),u16(2048),u16(0),u16(0),u16(33),u32(crc32(data)),u32(data.length),u32(data.length),u16(path.length),u16(0)]
    local.push(u32(0x04034b50),...common,path,data)
    central.push(u32(0x02014b50),u16(20),...common,u16(0),u16(0),u16(0),u32(0),u32(pos),path)
    pos+=30+path.length+data.length
    size+=46+path.length
  }
  const n=Object.keys(files).length
  return new Blob([...local,...central,u32(0x06054b50),u32(0),u16(n),u16(n),u32(size),u32(pos),u16(0)],
    {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})
}
const rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main'
const mime='application/vnd.openxmlformats-officedocument.spreadsheetml.'
const relationships=entries=>`<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${entries.map(([type,target],i)=>`<Relationship Id="rId${i+1}" Type="${rel}/${type}" Target="${target}"/>`).join('')}</Relationships>`
const styles=`<styleSheet xmlns="${ns}">
<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00 &quot;€&quot;;[Red]-#,##0.00 &quot;€&quot;;0.00 &quot;€&quot;"/></numFmts>
<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF125565"/></patternFill></fill></fills>
<borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
function sheet({rows,widths,currency}) {
  const col=i=>String.fromCharCode(65+i)
  const data=rows.map((row,r)=>`<row r="${r+1}"${r?'':' ht="24" customHeight="1"'}>${row.map((v,c)=>{
    const address=col(c)+(r+1)
    if(typeof v==='number'){
      const money=currency.includes(c)
      return `<c r="${address}" s="${money?2:0}"><v>${money?(v/100).toFixed(2):v}</v></c>`
    }
    return `<c r="${address}" t="inlineStr" s="${r?0:1}"><is><t xml:space="preserve">${xml(v)}</t></is></c>`
  }).join('')}</row>`).join('')
  return `<worksheet xmlns="${ns}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${data}</sheetData><autoFilter ref="A1:${col(widths.length-1)}${rows.length}"/></worksheet>`
}
export function workbook(sheets) {
  const paths=sheets.map((_,i)=>'worksheets/sheet'+(i+1)+'.xml')
  const files={
    '[Content_Types].xml':`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${mime}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${mime}styles+xml"/>${paths.map(p=>`<Override PartName="/xl/${p}" ContentType="${mime}worksheet+xml"/>`).join('')}</Types>`,
    '_rels/.rels':relationships([['officeDocument','xl/workbook.xml']]),
    'xl/workbook.xml':`<workbook xmlns="${ns}" xmlns:r="${rel}"><sheets>${sheets.map((s,i)=>`<sheet name="${xml(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`,
    'xl/_rels/workbook.xml.rels':relationships([...paths.map(p=>['worksheet',p]),['styles','styles.xml']]),
    'xl/styles.xml':styles
  }
  sheets.forEach((s,i)=>{files['xl/'+paths[i]]=sheet(s)})
  return zip(files)
}
