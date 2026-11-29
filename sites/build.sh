#!/bin/sh
# Wrap each site's game.html (the published page body) into a full index.html that opens on its own,
# and copy it into the class app's public folder (/sites/<name>/) and into docs/ for GitHub Pages.
cd "$(dirname "$0")"
for dir in */; do
  name="${dir%/}"
  [ -f "$name/game.html" ] || continue
  {
    printf '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>\n<body style="margin:0">\n'
    cat "$name/game.html"
    printf '\n</body>\n</html>\n'
  } > "$name/index.html"
  mkdir -p "../nextjs/public/sites/$name"
  cp "$name/index.html" "../nextjs/public/sites/$name/index.html"
  mkdir -p "../docs/$name"
  cp "$name/index.html" "../docs/$name/index.html"
  echo "built $name"
done
