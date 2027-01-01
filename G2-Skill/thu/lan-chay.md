# Lần gọi trực tiếp của Agent Codex · $storylens-phan-tich-us

Đường dẫn trong lệnh đã đổi thành tương đối. Agent đọc SKILL.md, quy ước và dùng hàm doc để lấy nguyên văn. Chuỗi chữ số trong log là nhãn Agent đã chọn cho lần này, không phải bộ phân loại dùng cho dữ liệu mới.

# Kết quả kiểm tra

Bỏ tạm US-16/Q2 trong bộ nhớ rồi khôi phục dòng này.

- du-lieu (12 dòng), mã thoát 1 — {"hopLe":false,"loi":["Sai số nguồn, cần 13"]}
- du-lieu (13 dòng), mã thoát 0 — {"hopLe":true,"loi":[]}
- kho (6 dòng), mã thoát 0 — {"hopLe":true,"loi":[]}

## Lệnh đã chạy

~~~powershell
Set-Location 'G2-Skill/storylens-phan-tich-us'
@'
import {doc} from './scripts/kiem-tra.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
let log='# Kết quả kiểm tra\n\nBỏ tạm US-16/Q2 trong bộ nhớ rồi khôi phục dòng này.\n'
for(const [input,out,labels] of [['du-lieu','co-skill','0010223010110'],['kho','co-skill-kho','301133']]){
const vanBan=readFileSync('../thu/'+input+'.txt','utf8')
const rows=doc(vanBan).map((x,i)=>({...x,trangThai:['hiệu lực','đã thay','mâu thuẫn','chưa rõ'][labels[i]]}))
for(const dong of input==='kho'?[rows]:[rows.slice(0,-1),rows]){
 const r=spawnSync('node',['scripts/kiem-tra.mjs'],{input:JSON.stringify({vanBan,dong}),encoding:'utf8'})
 const line=input+' ('+dong.length+' dòng), mã thoát '+r.status+' — '+(r.stdout+r.stderr).trim()
 console.log(line)
 log+='\n- '+line
 if(r.status!==(dong===rows?0:1))throw Error(line)
}
writeFileSync('../thu/'+out+'.json',JSON.stringify(rows,null,2)+'\n')
}
writeFileSync('../thu/lan-chay.md',log+'\n\n## Lệnh đã chạy\n\n~~~powershell\n'+process.env.TEST_COMMAND+'\n~~~\n')
'@ | node --input-type=module
~~~

