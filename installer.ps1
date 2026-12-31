# Voyage de bois : installe le jeu pis met un raccourci sur le bureau.
# Pas besoin d'etre administrateur. Relance la meme commande pour mettre le jeu a jour.
& {
  $ErrorActionPreference = 'Stop'
  $ProgressPreference = 'SilentlyContinue'
  try {
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
    $zipUrl = 'https://github.com/alexmarceauprevost812-source/110litre-driver-/archive/refs/heads/main.zip'
    $dir = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'VoyageDeBois'
    $tmp = Join-Path ([IO.Path]::GetTempPath()) ('voyage-de-bois-' + [Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $tmp -Force | Out-Null

    Write-Host 'Je telecharge Voyage de bois...' -ForegroundColor Yellow
    $zip = Join-Path $tmp 'jeu.zip'
    Invoke-WebRequest -Uri $zipUrl -OutFile $zip -UseBasicParsing
    Expand-Archive -Path $zip -DestinationPath $tmp -Force
    $src = Get-ChildItem -Path $tmp -Directory | Select-Object -First 1
    if (-not $src -or -not (Test-Path (Join-Path $src.FullName 'index.html'))) { throw 'Le telechargement est pas complet.' }

    New-Item -ItemType Directory -Path $dir -Force | Out-Null
    Copy-Item -Path (Join-Path $src.FullName '*') -Destination $dir -Recurse -Force
    Remove-Item -Path $tmp -Recurse -Force -ErrorAction SilentlyContinue

    # Edge ou Chrome, dans sa propre fenetre. Sinon, le navigateur par defaut.
    $page = Join-Path $dir 'index.html'
    $nav = @(
      "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
      "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
      "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
      "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
      "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
    ) | Where-Object { Test-Path $_ } | Select-Object -First 1

    $shell = New-Object -ComObject WScript.Shell
    foreach ($place in 'Desktop', 'Programs') {
      $ou = [Environment]::GetFolderPath($place)
      if (-not $ou) { continue }
      $lnk = $shell.CreateShortcut((Join-Path $ou 'Voyage de bois.lnk'))
      if ($nav) {
        $lnk.TargetPath = $nav
        $lnk.Arguments = '--start-maximized --app="' + ([Uri]$page).AbsoluteUri + '"'
      } else {
        $lnk.TargetPath = $page
      }
      $lnk.WorkingDirectory = $dir
      $lnk.IconLocation = (Join-Path $dir 'icone.ico') + ',0'
      $lnk.Description = 'Voyage de bois'
      $lnk.Save()
    }
    # Deuxieme raccourci : un double-clic pour ramasser les mises a jour.
    $bureau = [Environment]::GetFolderPath('Desktop')
    if ($bureau) {
      $maj = $shell.CreateShortcut((Join-Path $bureau 'Mettre a jour Voyage de bois.lnk'))
      $maj.TargetPath = 'powershell.exe'
      $maj.Arguments = '-NoProfile -Command "irm https://raw.githubusercontent.com/alexmarceauprevost812-source/110litre-driver-/main/installer.ps1 | iex; Start-Sleep 4"'
      $maj.WorkingDirectory = $dir
      $maj.IconLocation = (Join-Path $dir 'icone.ico') + ',0'
      $maj.Description = 'Mettre a jour Voyage de bois'
      $maj.Save()
    }
    Write-Host "C'est fait ! Clique sur Voyage de bois, sur ton bureau. Bonne route !" -ForegroundColor Green
  } catch {
    Write-Host ("Ca a pas marche : " + $_.Exception.Message) -ForegroundColor Red
    Write-Host 'Verifie ton Internet, pis recommence.' -ForegroundColor Red
  }
}
