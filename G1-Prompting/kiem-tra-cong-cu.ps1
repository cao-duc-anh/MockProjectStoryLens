# Chạy cục bộ bằng PowerShell 7. Không gửi nội dung tới API bên ngoài.
$ErrorActionPreference='Stop'
$tool=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'cong-cu.json') -Raw | ConvertFrom-Json
if (!$tool.strict -or $tool.parameters.additionalProperties -ne $false){throw 'Cấu hình không nghiêm ngặt'}
$schema=$tool.parameters | ConvertTo-Json -Depth 12
function Invoke-DecisionTool($row,[string]$line){
  $raw=ConvertTo-Json -InputObject $row -Depth 10 -Compress
  if (!(Test-Json -Json $raw -Schema $schema -ErrorAction SilentlyContinue)){return 'lỗi cấu trúc'}
  $ids=$row.nguon
  $words=$line -split '\s+'
  if($row.ma -cne $words[0] -or $ids.Count -gt 2){return 'lỗi nghiệp vụ'}
  if(($row.ketQua -ceq 'chưa rõ' -and $ids.Count -ne 0) -or ($row.ketQua -ceq 'mâu thuẫn' -and $ids.Count -ne 2) -or ($row.ketQua -cin @('có','không') -and $ids.Count -lt 1)){return 'lỗi nghiệp vụ'}
  if(@($ids | Sort-Object -Unique).Count -ne $ids.Count){return 'lỗi nghiệp vụ'}
  foreach($id in $ids){if($id -cnotmatch '^(AC|Q)[0-9]+$' -or $id -cnotin $words){return 'lỗi nghiệp vụ'}}
  return 'đã nhận'
}
foreach($folder in 'P02-v2','P03','Kho-v2'){
  $p=Join-Path $PSScriptRoot "thu-nghiem/$folder"
  $source=((Get-Content "$p/yeu-cau.txt" -Raw) -split '<data>')[1].Split('</data>',[StringSplitOptions]::None)[0] -split '\r?\n'
  $rows=Get-Content "$p/phan-hoi.txt" -Raw | ConvertFrom-Json
  if($rows.Count -ne $source.Count){throw 'Sai số dòng'}
  for($i=0;$i -lt $rows.Count;$i++){
    $result=Invoke-DecisionTool $rows[$i] $source[$i]
    if($result -ne 'đã nhận'){throw "$folder $i $result"}
  }
  "$folder — $($rows.Count) dòng đã qua lược đồ và kiểm tra nguồn."
}
foreach($bad in @(@{ma='X';ketQua='có';nguon=@('AC1');du=1},@{ma='X';ketQua='có';nguon=@('Q8')},@{ma='X';ketQua='chưa rõ';nguon=@('AC1')})){
  $r=Invoke-DecisionTool $bad 'X AC1 Cho phép hủy.'
  if($r -eq 'đã nhận'){throw 'Lọt dữ liệu sai'}
  "Chặn ca âm — $r"
}
