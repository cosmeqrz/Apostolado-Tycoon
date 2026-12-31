# Terra de Fe no celular, pela rede Wi-Fi da casa. Entrega os arquivos do jogo so para aparelhos da mesma rede.
# So grava o texto do botao Reportar, na pasta "reportes", e os momentos enviados pelo aplicativo, na pasta "momentos".
param([int]$Porta = 8090, [switch]$SemNavegador)
$codigo = @'
using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Text;
using System.Threading;
public static class ServidorTerraDeFe {
  static string raiz;
  static readonly Encoding Latim = Encoding.GetEncoding(28591); // cada byte vira uma letra, sem perda
  static readonly Dictionary<string, string> tipos = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase) {
    {".html","text/html; charset=utf-8"},{".js","text/javascript; charset=utf-8"},{".css","text/css; charset=utf-8"},{".json","application/json"},{".zip","application/zip"},
    {".png","image/png"},{".jpg","image/jpeg"},{".jpeg","image/jpeg"},{".webp","image/webp"},{".svg","image/svg+xml"},{".woff2","font/woff2"},{".woff","font/woff"},{".ttf","font/ttf"},{".mp3","audio/mpeg"},{".ogg","audio/ogg"}
  };
  public static string[] Enderecos() {
    List<string> l = new List<string>();
    foreach (NetworkInterface n in NetworkInterface.GetAllNetworkInterfaces()) {
      if (n.OperationalStatus != OperationalStatus.Up || n.NetworkInterfaceType == NetworkInterfaceType.Loopback) continue;
      IPInterfaceProperties p = n.GetIPProperties();
      bool saida = false;
      foreach (GatewayIPAddressInformation g in p.GatewayAddresses) if (g.Address.AddressFamily == AddressFamily.InterNetwork && !g.Address.Equals(IPAddress.Any)) saida = true;
      if (!saida) continue;
      foreach (UnicastIPAddressInformation u in p.UnicastAddresses) if (u.Address.AddressFamily == AddressFamily.InterNetwork && DaCasa(u.Address)) {
        if (n.NetworkInterfaceType == NetworkInterfaceType.Wireless80211) l.Insert(0, u.Address.ToString()); else l.Add(u.Address.ToString());
      }
    }
    return l.ToArray();
  }
  static bool DaCasa(IPAddress a) {
    if (IPAddress.IsLoopback(a)) return true;
    byte[] b = a.GetAddressBytes();
    if (b.Length != 4) return false;
    return b[0] == 10 || (b[0] == 172 && b[1] >= 16 && b[1] <= 31) || (b[0] == 192 && b[1] == 168);
  }
  public static void Abre(string pasta, int porta) {
    raiz = Path.GetFullPath(pasta).TrimEnd(Path.DirectorySeparatorChar) + Path.DirectorySeparatorChar;
    TcpListener t = new TcpListener(IPAddress.Any, porta);
    t.Start(64);
    Thread f = new Thread(delegate() {
      while (true) {
        TcpClient c;
        try { c = t.AcceptTcpClient(); } catch { return; }
        Thread h = new Thread(delegate() { try { Atende(c); } catch { } finally { try { c.Close(); } catch { } } });
        h.IsBackground = true; h.Start();
      }
    });
    f.IsBackground = true; f.Start();
    Thread q = new Thread(delegate() { try { Escuta(porta); } catch { } });
    q.IsBackground = true; q.Start();
  }
  // O aplicativo pergunta na rede quem e o computador. A resposta so vai para aparelhos da casa.
  static void Escuta(int porta) {
    using (UdpClient u = new UdpClient(porta)) while (true) {
      IPEndPoint de = new IPEndPoint(IPAddress.Any, 0);
      try {
        byte[] b = u.Receive(ref de);
        if (!DaCasa(de.Address) || Encoding.ASCII.GetString(b) != "TERRA-DE-FE?") continue;
        byte[] r = Encoding.ASCII.GetBytes("TERRA-DE-FE " + porta);
        u.Send(r, r.Length, de);
      } catch (SocketException) { }
    }
  }
  static void Atende(TcpClient c) {
    if (!DaCasa(((IPEndPoint)c.Client.RemoteEndPoint).Address)) return;
    c.NoDelay = true; c.ReceiveTimeout = 15000; c.SendTimeout = 30000;
    using (NetworkStream s = c.GetStream()) {
      StringBuilder cab = new StringBuilder(); byte[] um = new byte[4096]; int n;
      while ((n = s.Read(um, 0, um.Length)) > 0) {
        cab.Append(Latim.GetString(um, 0, n));
        if (cab.Length > 32768) return;
        int fim;
        while ((fim = cab.ToString().IndexOf("\r\n\r\n")) >= 0) {
          string pedido = cab.ToString(0, fim); cab.Remove(0, fim + 4);
          int corpo = TamanhoDoCorpo(pedido);
          if (pedido.StartsWith("POST /momentos ")) {
            Manda(s, Momentos(s, pedido, Latim.GetBytes(cab.ToString()), corpo), "text/plain", new byte[0], "", false); return;
          }
          if (corpo < 0 || corpo > 600000) { Manda(s, "413 Payload Too Large", "text/plain", new byte[0], "", false); return; }
          while (cab.Length < corpo && (n = s.Read(um, 0, um.Length)) > 0) cab.Append(Latim.GetString(um, 0, n));
          if (cab.Length < corpo) return;
          string texto = cab.ToString(0, corpo); cab.Remove(0, corpo);
          if (pedido.StartsWith("POST /reporte ")) { Manda(s, Guarda(pedido, texto), "text/plain", new byte[0], "", false); continue; }
          if (!Responde(s, pedido)) return;
        }
      }
    }
  }
  static string Campo(string pedido, string nome) {
    foreach (string l in pedido.Split(new string[] { "\r\n" }, StringSplitOptions.None))
      if (l.StartsWith(nome + ":", StringComparison.OrdinalIgnoreCase)) return l.Substring(nome.Length + 1).Trim();
    return "";
  }
  static int TamanhoDoCorpo(string pedido) {
    string v = Campo(pedido, "Content-Length"); int n;
    if (v == "") return 0;
    return int.TryParse(v, out n) ? n : -1;
  }
  // So aceita reportes enviados pela propria pagina do jogo. O nome do arquivo e sempre escolhido aqui.
  static string Guarda(string pedido, string texto) {
    if (Campo(pedido, "Origin") != "http://" + Campo(pedido, "Host")) return "403 Forbidden";
    if (texto.Length == 0 || texto[0] != '{') return "400 Bad Request";
    string pasta = Path.Combine(raiz, "reportes");
    lock (tipos) {
      Directory.CreateDirectory(pasta);
      if (Directory.GetFiles(pasta, "*.json").Length >= 300) return "507 Insufficient Storage";
      File.WriteAllText(Path.Combine(pasta, "reporte-" + DateTime.Now.ToString("yyyyMMdd-HHmmss-fff") + "-c.json"), texto);
    }
    return "200 OK";
  }
  // Arquivo do aplicativo de testes. Paginas da internet nao conseguem mandar este cabecalho. O nome e sempre escolhido aqui.
  static string Momentos(NetworkStream s, string pedido, byte[] ja, int corpo) {
    if (Campo(pedido, "X-Terra-De-Fe") != "1" || Campo(pedido, "Origin") != "") return "403 Forbidden";
    if (corpo < 22 || corpo > 200000000) return "413 Payload Too Large";
    string pasta = Path.Combine(raiz, "momentos"), nome = "momentos-" + DateTime.Now.ToString("yyyyMMdd-HHmmss-fff"), novo = Path.Combine(pasta, nome + ".tmp");
    Directory.CreateDirectory(pasta);
    if (Directory.GetFiles(pasta).Length >= 200) return "507 Insufficient Storage";
    int falta = corpo; bool zip = true;
    try {
      using (FileStream f = File.Create(novo)) {
        int n = Math.Min(ja.Length, falta); f.Write(ja, 0, n); falta -= n;
        byte[] b = new byte[65536];
        while (falta > 0 && (n = s.Read(b, 0, Math.Min(b.Length, falta))) > 0) { f.Write(b, 0, n); falta -= n; }
      }
      using (FileStream f = File.OpenRead(novo)) zip = f.ReadByte() == 'P' && f.ReadByte() == 'K';
      if (falta > 0 || !zip) return "400 Bad Request";
      File.Move(novo, Path.Combine(pasta, nome + ".zip"));
    } finally { if (File.Exists(novo)) File.Delete(novo); }
    Console.WriteLine("  Momentos recebidos: " + nome + ".zip (" + (corpo / 1024) + " KB). Avise o Claude na conversa.");
    return "200 OK";
  }
  static bool Responde(NetworkStream s, string pedido) {
    string[] linhas = pedido.Split(new string[] { "\r\n" }, StringSplitOptions.None), p = linhas[0].Split(' ');
    if (p.Length < 3 || (p[0] != "GET" && p[0] != "HEAD")) { Manda(s, "405 Method Not Allowed", "text/plain", new byte[0], "", false); return false; }
    string marcaVelha = ""; bool fecha = false;
    foreach (string l in linhas) {
      if (l.StartsWith("If-None-Match:", StringComparison.OrdinalIgnoreCase)) marcaVelha = l.Substring(14).Trim();
      if (l.StartsWith("Connection:", StringComparison.OrdinalIgnoreCase) && l.IndexOf("close", StringComparison.OrdinalIgnoreCase) > 0) fecha = true;
    }
    string nome = Uri.UnescapeDataString(p[1].Split('?', '#')[0]).TrimStart('/');
    if (nome == "") nome = "index.html";
    string arq = null, tipo = null;
    try { arq = Path.GetFullPath(Path.Combine(raiz, nome)); } catch { }
    if (arq == null || !arq.StartsWith(raiz, StringComparison.OrdinalIgnoreCase) || !tipos.TryGetValue(Path.GetExtension(arq), out tipo) || arq.StartsWith(raiz + "reportes", StringComparison.OrdinalIgnoreCase) || (tipo == "application/zip" && !arq.Equals(raiz + "atualizacao" + Path.DirectorySeparatorChar + "pacote.zip", StringComparison.OrdinalIgnoreCase)) || !File.Exists(arq)) {
      Manda(s, "404 Not Found", "text/plain", Encoding.ASCII.GetBytes("nao encontrado"), "", p[0] == "HEAD"); return !fecha;
    }
    FileInfo i = new FileInfo(arq);
    string marca = "\"" + i.LastWriteTimeUtc.Ticks.ToString("x") + "-" + i.Length.ToString("x") + "\"";
    if (marcaVelha == marca) Manda(s, "304 Not Modified", tipo, new byte[0], marca, true);
    else Manda(s, "200 OK", tipo, File.ReadAllBytes(arq), marca, p[0] == "HEAD");
    return !fecha;
  }
  static void Manda(NetworkStream s, string estado, string tipo, byte[] corpo, string marca, bool semCorpo) {
    string c = "HTTP/1.1 " + estado + "\r\nContent-Type: " + tipo + "\r\nCache-Control: no-cache\r\nX-Content-Type-Options: nosniff\r\n" + (marca == "" ? "" : "ETag: " + marca + "\r\n");
    if (!estado.StartsWith("304")) c += "Content-Length: " + corpo.Length + "\r\n";
    byte[] b = Encoding.ASCII.GetBytes(c + "\r\n");
    s.Write(b, 0, b.Length);
    if (!semCorpo && corpo.Length > 0) s.Write(corpo, 0, corpo.Length);
    s.Flush();
  }
}
'@
Add-Type -TypeDefinition $codigo -Language CSharp
$ips = @([ServidorTerraDeFe]::Enderecos())
if (-not $ips) { Write-Host 'Este computador nao esta em uma rede Wi-Fi ou de cabo da casa. Ligue a rede e abra de novo.'; exit 1 }
try { [ServidorTerraDeFe]::Abre($PSScriptRoot, $Porta) } catch {
  Write-Host "A porta $Porta ja esta em uso. Se esta janela ja estava aberta antes, use a outra."
  Write-Host $_.Exception.Message
  exit 1
}
Write-Host ''
Write-Host '  TERRA DE FE NO CELULAR'
Write-Host ''
Write-Host '  1. Ligue o celular no mesmo Wi-Fi deste computador.'
Write-Host '  2. No navegador do celular, digite:'
Write-Host ''
foreach ($ip in $ips) { Write-Host "       http://${ip}:$Porta/" -ForegroundColor Yellow }
Write-Host ''
Write-Host '  Modo de teste, com tudo liberado:'
Write-Host "       http://$($ips[0]):$Porta/?teste=tudo" -ForegroundColor Yellow
Write-Host ''
Write-Host '  No aplicativo: abra Momentos guardados e toque em Enviar ao computador.'
Write-Host "  Se ele pedir o numero: $($ips[0])" -ForegroundColor Yellow
Write-Host ''
Write-Host '  Se o Windows perguntar sobre o firewall, marque Redes privadas e permita.'
Write-Host '  Deixe esta janela aberta enquanto joga. Para parar, feche a janela.'
if (-not $SemNavegador) { Start-Process ("http://localhost:$Porta/celular.html#" + (($ips | ForEach-Object { "${_}:$Porta" }) -join ',')) }
while ($true) { Start-Sleep -Seconds 3600 }
