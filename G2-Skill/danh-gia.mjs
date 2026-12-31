import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8').trim()
const json=p=>JSON.parse(read('thu/'+p+'.json'))
const dir='storylens-phan-tich-us'
const src=read(dir+'/SKILL.md')
const [,meta,body]=src.split(/^---\s*$/m)
const name=meta.match(/name: (.+)/)[1],desc=meta.match(/description: (.+)/)[1]
assert(name===dir&&/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)&&name.length<=64&&desc.length<=1024&&desc.length>0)
const prompts=json('yeu-cau'),labels=json('nhan'),picks=json('chon')
assert(prompts.length===24&&labels.length===24&&picks.length===24)
let tp=0,fp=0,fn=0,tn=0
let tab='| Mã | Câu hỏi | Cần gọi | Agent chọn |\n|---|---|---|---|\n'
const yn=b=>b?'Có':'Không'
for(const [i,q] of prompts.entries()){
 const a=labels[i],b=picks[i]
 assert.equal(typeof b,'boolean')
 if(a)b?tp++:fn++;else b?fp++:tn++
 tab+='| '+q.id+' | '+q.yeuCau+' | '+yn(a)+' | '+yn(b)+' |\n'
}
const log=['# Nhật ký phát lại quyết định gọi Skill và kiểm tra đầu ra','', 'Đầu vào là lựa chọn và kết quả đã lưu từ bài thử Codex. Lệnh này không gọi lại LLM.','',
'1. Đọc tên và mô tả của '+name+' ('+desc.length+' ký tự mô tả).',
'2. Ca 14 — '+prompts[13].yeuCau+' Phân loại của Agent: '+yn(picks[13])+'. Nạp thân SKILL.md ('+src.split(/\r?\n/).length+' dòng cả metadata).']
assert(picks[13]&&body.includes('references/quy-uoc.md'))
const ref=read(dir+'/references/quy-uoc.md')
assert(ref.includes('C0'))
log.push('3. Nạp references/quy-uoc.md để xử lý quyết định BA. Gọi scripts/kiem-tra.mjs qua stdin.','')
let table='| Bộ | Không Skill | Có Skill |\n|---|---|---|\n'
for(const suffix of ['','-kho']){
 const vanBan=read('thu/'+(suffix?'kho':'du-lieu')+'.txt')
 const gold=json('dap-an'+suffix).flat()
 const scores=[]
 for(const mode of ['khong-skill','co-skill']){
  const dong=json(mode+suffix)
  const run=rows=>spawnSync(process.execPath,[dir+'/scripts/kiem-tra.mjs'],{encoding:'utf8',input:JSON.stringify({vanBan,dong:rows})})
  if(!suffix&&mode==='co-skill'){
    const bad=run(dong.slice(0,-1));assert.equal(bad.status,1);log.push('- Bỏ dòng cuối có chủ đích → '+bad.stdout.trim())
    for(const tamper of [{nguon:'AC999'},{noiDung:'Bổ sung giả'},{trangThai:'khác'},{extra:1}]){
     const fake=structuredClone(dong); Object.assign(fake[0],tamper);assert.equal(run(fake).status,1)
    }
  }
  const r=run(dong);assert.equal(r.status,0,r.stderr)
  assert.equal(gold.length,dong.length)
  const n=dong.filter((x,i)=>x.trangThai===gold[i]).length
  scores.push(n+'/'+gold.length)
  log.push('- '+mode+suffix+' → '+r.stdout.trim()+' · đúng nhãn '+n+'/'+gold.length)
 }
 table+='| '+(suffix?'Mã kho':'Cơ bản')+' | '+scores.join(' | ')+' |\n'
}
const report=['# Đánh giá phiên bản 1.0.0','',table,'','Mỗi dòng chỉ được tính sau khi qua kiểm tra nguồn. Dòng đúng khi nhãn khớp đáp án.','',
'TP '+tp+', FP '+fp+', FN '+fn+', TN '+tn+'. Precision '+(100*tp/(tp+fp)).toFixed(1)+'%, recall '+(100*tp/(tp+fn)).toFixed(1)+'%.','',
'Đây là lựa chọn theo metadata của một Agent trong một lô, không phải 24 lượt kích hoạt tự động trong IDE. Dùng node danh-gia.mjs để chấm lại dữ liệu đã lưu.','',tab]
fs.writeFileSync('ket-qua.md',report.join('\n'))
fs.writeFileSync('trace.md',log.join('\n')+'\n')
console.log(report.slice(0,8).join('\n'),log.join('\n'))
