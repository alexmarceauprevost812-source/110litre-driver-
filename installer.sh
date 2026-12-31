#!/usr/bin/env bash
# Voyage de bois : installe le jeu pis met un raccourci sur le bureau (Linux).
# Relance la même commande pour mettre le jeu à jour.
set -euo pipefail
main() {
  local url='https://github.com/alexmarceauprevost812-source/110litre-driver-/archive/refs/heads/main.tar.gz'
  local dir="${XDG_DATA_HOME:-$HOME/.local/share}/voyage-de-bois" tmp bureau apps f
  tmp="$(mktemp -d)"; trap "rm -rf '$tmp'" EXIT
  echo 'Je télécharge Voyage de bois...'
  if command -v curl >/dev/null; then curl -fsSL "$url" -o "$tmp/jeu.tgz"; else wget -qO "$tmp/jeu.tgz" "$url"; fi
  mkdir -p "$tmp/jeu" "$dir"
  tar -xzf "$tmp/jeu.tgz" -C "$tmp/jeu" --strip-components=1
  [ -f "$tmp/jeu/index.html" ] || { echo "Le téléchargement est pas complet."; exit 1; }
  cp -r "$tmp/jeu/." "$dir/"
  cat > "$dir/jouer.sh" <<'J'
#!/usr/bin/env bash
page="$(cd "$(dirname "$0")" && pwd)/index.html"
for n in google-chrome google-chrome-stable chromium chromium-browser brave-browser microsoft-edge; do
  command -v "$n" >/dev/null && exec "$n" --start-maximized --app="file://${page// /%20}"
done
exec xdg-open "$page"
J
  chmod +x "$dir/jouer.sh"
  bureau="$(xdg-user-dir DESKTOP 2>/dev/null || true)"; [ -n "$bureau" ] && [ "$bureau" != "$HOME" ] || bureau="$HOME/Desktop"
  apps="${XDG_DATA_HOME:-$HOME/.local/share}/applications"; mkdir -p "$bureau" "$apps"
  for f in "$bureau/voyage-de-bois.desktop" "$apps/voyage-de-bois.desktop"; do
    printf '[Desktop Entry]\nType=Application\nName=Voyage de bois\nComment=Jeu de camion de bois\nExec="%s"\nIcon=%s\nTerminal=false\nCategories=Game;Simulation;\n' "$dir/jouer.sh" "$dir/icone.png" > "$f"
    chmod +x "$f"
  done
  f="$bureau/voyage-de-bois-maj.desktop"
  printf '[Desktop Entry]\nType=Application\nName=Mettre à jour Voyage de bois\nExec=bash "%s"\nIcon=%s\nTerminal=true\nCategories=Game;\n' "$dir/maj.sh" "$dir/icone.png" > "$f"; chmod +x "$f"
  printf '#!/usr/bin/env bash\ncurl -fsSL https://raw.githubusercontent.com/alexmarceauprevost812-source/110litre-driver-/main/installer.sh | bash\nsleep 4\n' > "$dir/maj.sh"
  command -v gio >/dev/null && gio set "$f" metadata::trusted true 2>/dev/null || true
  command -v gio >/dev/null && gio set "$bureau/voyage-de-bois.desktop" metadata::trusted true 2>/dev/null || true
  echo "C'est fait ! Voyage de bois est sur ton bureau. Bonne route !"
}
main "$@"
