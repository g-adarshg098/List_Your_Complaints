Get-ChildItem -Path 'c:\Users\adars\OneDrive\ADARSHG\SIH2026\src\routes' -Recurse -Filter '*.tsx' | ForEach-Object {
  $content = [System.IO.File]::ReadAllText($_.FullName)
  
  # Remove dark card backgrounds
  $content = $content -replace 'rounded-3xl border border-white/10 bg-\[#0B1120\]/75 backdrop-blur-xl', 'rounded-2xl ss-card'
  $content = $content -replace 'rounded-3xl border border-white/10 bg-\[#0B1120\]/70 backdrop-blur-xl', 'rounded-2xl ss-card'
  $content = $content -replace 'rounded-3xl border border-white/10 bg-\[#0B1120\]/60', 'rounded-2xl ss-card'
  $content = $content -replace 'rounded-3xl border border-white/15 bg-\[#0B1120\]/80 backdrop-blur-2xl', 'rounded-2xl ss-card'
  $content = $content -replace 'rounded-3xl border border-white/10', 'rounded-2xl ss-card'
  
  # Fix hover border
  $content = $content -replace 'hover:border-\[#cf55fe\]/40', 'hover:border-[#4A6741]/40'
  
  # Fix shadows  
  $content = $content -replace 'shadow-\[0_10px_30px_rgba\(0,0,0,0\.4\)\]', 'shadow-[0_2px_12px_rgba(45,74,45,0.08)]'
  $content = $content -replace 'shadow-\[0_15px_30px_rgba\(0,0,0,0\.5\)\]', 'shadow-[0_2px_12px_rgba(45,74,45,0.08)]'
  $content = $content -replace 'shadow-\[0_15px_35px_rgba\(0,0,0,0\.5\)\]', 'shadow-[0_2px_12px_rgba(45,74,45,0.08)]'
  $content = $content -replace 'shadow-\[0_25px_60px_rgba\(0,0,0,0\.8\),0_0_40px_rgba\(207,85,254,0\.15\)\]', 'shadow-[0_4px_20px_rgba(45,74,45,0.1)]'
  
  # Fix divider
  $content = $content -replace 'divide-white/5', 'divide-[#EDE9E3]'
  $content = $content -replace 'border-white/10', 'border-[rgba(58,92,53,0.15)]'
  $content = $content -replace 'border-white/5', 'border-[rgba(58,92,53,0.1)]'
  $content = $content -replace 'text-slate-400', 'text-[#6B7B5E]'
  $content = $content -replace 'text-slate-300', 'text-[#2C3B28]'
  $content = $content -replace 'text-slate-200', 'text-[#1A2614]'
  $content = $content -replace 'text-slate-500', 'text-[#6B7B5E]'
  
  [System.IO.File]::WriteAllText($_.FullName, $content)
}
Write-Host 'Batch replace complete'
