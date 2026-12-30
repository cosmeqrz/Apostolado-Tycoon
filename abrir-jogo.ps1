# Abre Terra de Fe em http://localhost:8080 sem instalar nada.
param([int]$Porta = 8080, [switch]$SemNavegador)
$raiz = [IO.Path]::GetFullPath($PSScriptRoot)
$url = "http://localhost:$Porta/"
$tipos = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.json'='application/json'; '.png'='image/png'; '.jpg'='image/jpeg'; '.txt'='text/plain; charset=utf-8' }
$servidor = New-Object System.Net.HttpListener
$servidor.Prefixes.Add($url)
try { $servidor.Start() } catch {
  $jogo = $false
  try { $jogo = (Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 4).Content -match 'Terra de F' } catch {}
  if ($jogo) { Write-Host 'O jogo ja estava aberto.'; if (-not $SemNavegador) { Start-Process $url }; exit 0 }
  Write-Host "Outro programa esta usando a porta $Porta. Feche esse programa e tente de novo."
  Write-Host $_.Exception.Message
  exit 1
}
Write-Host "Terra de Fe aberto em $url"
Write-Host 'Deixe esta janela aberta enquanto joga. Para parar, feche a janela.'
if (-not $SemNavegador) { Start-Process $url }
# Guarda na pasta "reportes" o que for enviado pelo botao Reportar do proprio jogo.
function Guarda-Reporte($pedido) {
  if ($pedido.Url.AbsolutePath -ne '/reporte') { return 404 }
  if ($pedido.Headers['Origin'] -ne $url.TrimEnd('/')) { return 403 }
  if ($pedido.ContentLength64 -le 0) { return 400 }
  if ($pedido.ContentLength64 -gt 600000) { return 413 }
  $pasta = [IO.Path]::Combine($raiz, 'reportes')
  [void][IO.Directory]::CreateDirectory($pasta)
  if ([IO.Directory]::GetFiles($pasta, '*.json').Length -ge 300) { return 507 }
  $leitor = New-Object System.IO.StreamReader($pedido.InputStream, [Text.Encoding]::UTF8)
  $texto = $leitor.ReadToEnd()
  $arquivo = 'reporte-' + (Get-Date).ToString('yyyyMMdd-HHmmss-fff') + '.json'
  [IO.File]::WriteAllText([IO.Path]::Combine($pasta, $arquivo), $texto)
  return 200
}
while ($servidor.IsListening) {
  $c = $servidor.GetContext()
  try {
    $nome = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart('/')
    if ($nome -eq '') { $nome = 'index.html' }
    $arq = [IO.Path]::GetFullPath([IO.Path]::Combine($raiz, $nome))
    $dentro = $arq.StartsWith($raiz + [IO.Path]::DirectorySeparatorChar)
    if ($c.Request.HttpMethod -eq 'POST') {
      $estado = 500
      try { $estado = Guarda-Reporte $c.Request } catch {}
      $c.Response.StatusCode = $estado
    } elseif ($dentro -and [IO.File]::Exists($arq)) {
      $b = [IO.File]::ReadAllBytes($arq)
      $t = $tipos[[IO.Path]::GetExtension($arq).ToLower()]
      if (-not $t) { $t = 'application/octet-stream' }
      $c.Response.ContentType = $t
      $c.Response.AddHeader('Cache-Control', 'no-cache')
      $c.Response.ContentLength64 = $b.Length
      if ($c.Request.HttpMethod -ne 'HEAD') { $c.Response.OutputStream.Write($b, 0, $b.Length) }
    } else { $c.Response.StatusCode = 404 }
  } catch {} finally { try { $c.Response.Close() } catch {} }
}
