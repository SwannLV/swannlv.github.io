#!/bin/zsh
# Cherche des noms confidentiels dans tous les fichiers suivis et dans le texte des PDF.
# La liste (un nom par ligne) reste hors du dépôt : NOMS_INTERDITS=/chemin/liste.txt zsh _build/confidentiel.sh
set -e
cd "${0:h}/.."
[[ -s "$NOMS_INTERDITS" ]] || { echo "Liste absente ou vide : le contrôle ne prouve rien."; exit 2; }
fichiers=("${(@f)$(git ls-files)}")
trouves=0
for f in $fichiers; do
  if grep -qiaFf "$NOMS_INTERDITS" -- "$f"; then echo "TROUVÉ dans $f"; trouves=1; fi
  if [[ $f == *.pdf ]]; then
    texte=$(pdftotext "$f" -)
    [[ -n "$texte" ]] || { echo "PDF illisible : $f"; exit 2; }
    if grep -qiFf "$NOMS_INTERDITS" <<< "$texte"; then echo "TROUVÉ dans le texte de $f"; trouves=1; fi
  fi
done
echo "${#fichiers} fichiers lus, $(wc -l < "$NOMS_INTERDITS" | tr -d ' ') noms cherchés, résultat : $([[ $trouves == 0 ]] && echo 'aucun trouvé' || echo 'à corriger')"
exit $trouves
