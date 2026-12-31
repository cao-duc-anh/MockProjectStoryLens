import fs from 'node:fs'
import {isDeepStrictEqual as eq} from 'node:util'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')
const json=p=>JSON.parse(read(p))
const sha=s=>createHash('sha256').update(s).digest('hex')
const save=(p,x)=>fs.writeFileSync(p,typeof x==='string'?x:JSON.stringify(x,null,2)+'\n')
const str={type:'string',minLength:1}
const obj=properties=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false})
const list=items=>({type:'array',items})
const story=obj({ma:str,tieuDe:str,tomTat:str,tieuChi:list(obj({ma:str,noiDung:str})),hoiDap:list(obj({ma:str,hoi:str,dap:str}))})
const classify=obj({ma:str,ketQua:{...str,enum:['có','không','chưa rõ','mâu thuẫn']},nguon:list(str)})
save('P01/schema.json',story);save('schema-phan-loai.json',classify)
// Chỉ hỗ trợ các từ khóa của hai lược đồ đóng ở trên.
function valid(v,s){
 if(s.type==='array')return Array.isArray(v)&&v.every(x=>valid(x,s.items))
 if(s.type==='string')return typeof v==='string'&&v.trim().length>=s.minLength&&(!s.enum||s.enum.includes(v))
 return s.type==='object'&&v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===s.required.length&&s.required.every(k=>Object.hasOwn(v,k)&&valid(v[k],s.properties[k]))
}
function business(x,g,us,line){
 if(x.ma!==g.ma)return false
 if(us)return x.tomTat.trim().split(/\s+/).length<=80&&[x.tieuChi,x.hoiDap].every(a=>new Set(a.map(r=>r.ma)).size===a.length)
 let n=x.nguon.length
 return n===new Set(x.nguon).size&&x.nguon.every(k=>line.split(/\s+/).includes(k))&&(x.ketQua==='chưa rõ'?n===0:x.ketQua==='mâu thuẫn'?n>=2:n>=1)
}
const seed={ma:'T1',ketQua:'có',nguon:['AC1']}
const cases=[null,{},[],{...seed,debug:1},{...seed,ketQua:'có thể'},{...seed,nguon:'AC1'},{...seed,nguon:[null]},{...seed,ma:''}]
if(!valid(seed,classify)||cases.some(x=>valid(x,classify))||business({...seed,nguon:['Q9']},seed,false,'T1 AC1')||business({...seed,ketQua:'chưa rõ'},seed,false,'T1 AC1'))throw Error('Kiểm thử âm thất bại')
let report='# Kết quả kiểm tra G1\n\n8 ca sai cấu trúc và 2 ca sai quy tắc đều bị chặn.\n\n| Phiên | Đúng cấu trúc | Qua quy tắc | Khớp toàn bộ trường đối chiếu | Chưa rõ |\n|---|---|---|---|---|\n'
let details='',hold,log=[]
fs.mkdirSync('P01/outputs',{recursive:true})
for(const j of json('ke-hoach.json')){
 const p='thu-nghiem/'+j.id+'/',us=j.id==='P01',s=us?story:classify
 const g=json(p+'dap-an.json'),req=read(p+'yeu-cau.txt'),raw=read(p+'phan-hoi.txt')
 if(sha(req)!==j.requestHash||sha(read(p+'mau.md'))!==j.templateHash||sha(JSON.stringify(g))!==j.goldHash)throw Error('Dữ liệu thay đổi '+j.id)
 if(j.id==='P02-v1'||j.id==='Kho-v1')hold=req.split('<data>')[1]
 if((j.id==='P02-v2'||j.id==='Kho-v2'||j.id.startsWith('G09'))&&hold!==req.split('<data>')[1])throw Error('Thay đổi tập đánh giá')
 let a;try{a=JSON.parse(raw)}catch{throw Error('JSON lỗi, dừng '+j.id)}
 if(!Array.isArray(a)||a.length!==g.length)throw Error('Sai số bản ghi '+j.id)
 let schema=0,rules=0,score=0,abstain=0
 details+='\n## '+j.id+'\n\n| Mã | Mong đợi | Thực tế | Kiểm tra |\n|---|---|---|---|\n'
 for(const [i,x] of a.entries()){
 let y=g[i],ok=valid(x,s),pass=ok&&business(x,y,us,req.split('<data>')[1].split('</data>')[0].split('\n').find(l=>l.startsWith(y.ma+' '))||'')
 schema+=+ok;rules+=+pass
 let copy=pass?{...x}:null
 if(us&&pass){delete copy.tomTat;save('P01/outputs/'+y.ma+'.json',x)}
 if(!us&&pass&&x.ketQua==='chưa rõ')abstain++
 let match=pass&&eq(copy,y);score+=+match
 let show=o=>us?o.tieuChi.length+' AC, '+o.hoiDap.length+' Q':o.ketQua+' '+o.nguon.join(',')
 details+='| '+y.ma+' | '+show(y)+' | '+(pass?show(x):'bị chặn')+' | '+(match?'khớp':!ok?'sai schema':!pass?'sai quy tắc':'lệch đáp án')+' |\n'
 }
 const f=n=>n+'/'+g.length+' ('+(100*n/g.length).toFixed(1)+'%)'
 report+='| '+j.id+' | '+[f(schema),f(rules),f(score),us?'—':f(abstain)].join(' | ')+' |\n'
 log.push({...j,...json(p+'phien.json'),responseHash:sha(raw),schema,rules,score,abstain,total:g.length})
}
save('nhat-ky.json',log);save('ket-qua.md',report+'\nP01 so nguyên văn các trường trừ tóm tắt. Tóm tắt chỉ kiểm tra không rỗng và tối đa 80 từ, cần người đọc xét nghĩa. Các phiên khác so cả nhãn và nguồn.\n'+details);console.log(report)


