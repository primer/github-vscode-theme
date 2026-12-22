#!/usr/bin/env bash
# Shell script
set -euo pipefail

readonly VERSION="1.0.0"
NAME=${1:-world}
COUNT=$((2 + 3 * 4))
FILES=(*.txt "file with spaces.md")
declare -A COLORS=([red]="#ff0000" [green]='#00ff00')

greet() {
  local name="$1"
  echo "Hello, ${name^^}! You have ${#FILES[@]} files and $COUNT points."
}

if [[ -n "$NAME" && "$NAME" =~ ^[a-z]+$ ]]; then
  greet "$NAME"
elif [ -f "/etc/hosts" ]; then
  echo 'Single quoted: $NAME stays literal'
else
  printf '%s\t%d\n' "$NAME" "$COUNT" >&2
fi

for file in "${FILES[@]}"; do
  [[ -e "$file" ]] || continue
  wc -l < "$file" | tr -d ' '
done

while read -r line; do
  case "$line" in
    \#*) continue ;;
    *=*) export "${line%%=*}=${line#*=}" ;;
    *) echo "Unknown: $line" ;;
  esac
done <<EOF
# comment line
KEY=value
EOF

today=$(date +%Y-%m-%d)
branch=`git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "none"`
trap 'echo "Exiting with $?"' EXIT

curl -fsSL "https://example.com/api?date=$today" \
  -H "Accept: application/json" | grep -E '"name": "[^"]+"' && echo "$branch ${COLORS[red]}"
