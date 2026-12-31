import {readFileSync} from 'node:fs'
export function doc(vanBan){
 const rows=[];let ma
 for(const l of vanBan.split(/\r?\n/)){
   const h=l.match(/^(US-\d+)\s*\|/)
   if(h){ma=h[1];continue}
   const m=l.match(/^((?:AC|Q)\d+)\s*\|\s*(.+)$/)
   if(m&&ma)rows.push({ma,nguon:m[1],noiDung:m[2].trim()})
 }
 return rows
}
export function kiem(vanBan,dong){
 const expected=doc(vanBan),keys=new Set()
 if(!expected.length||!Array.isArray(dong)||dong.length!==expected.length)return ['Sai số nguồn, cần '+expected.length]
 const errors=[]
 expected.forEach((e,i)=>{
   const x=dong[i], k=e.ma+'/'+e.nguon
   if(keys.has(k))errors.push(k+' trùng mã nguồn')
   keys.add(k)
   if(!x||Object.keys(x).sort().join()!=='ma,nguon,noiDung,trangThai'||Object.keys(e).some(a=>x[a]!==e[a])) errors.push(k+' sai khóa, thứ tự hoặc trích dẫn')
   else if(!['hiệu lực','đã thay','mâu thuẫn','chưa rõ'].includes(x.trangThai))errors.push(k+' nhãn không hợp lệ')
 })
 return errors
}
if(process.argv[1]?.endsWith('kiem-tra.mjs')){
 try{
   const {vanBan,dong}=JSON.parse(readFileSync(0,'utf8'))
   const loi=kiem(vanBan,dong)
   console.log(JSON.stringify({hopLe:!loi.length,loi}))
   if(loi.length)process.exitCode=1
 }catch{console.error('Đầu vào JSON sai hoặc thiếu vanBan');process.exitCode=2}
}
