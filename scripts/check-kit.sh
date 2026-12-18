#!/usr/bin/env bash
# Validates the development kit: skill and agent front matter, and an obvious-secrets scan.
set -euo pipefail
fail=0

for f in .claude/skills/*/SKILL.md .claude/agents/*.md; do
  [ -e "$f" ] || continue
  head -1 "$f" | grep -qx -- '---' || { echo "::error file=$f::missing front matter"; fail=1; continue; }
  for key in name description; do
    sed -n '2,/^---$/p' "$f" | grep -q "^$key: ." || { echo "::error file=$f::front matter needs '$key'"; fail=1; }
  done
done

# Obvious secret patterns (private keys, common API key prefixes).
if git grep -nE -- '-----BEGIN [A-Z ]*PRIVATE KEY-----|sk-ant-[A-Za-z0-9_-]{20,}|sk-[A-Za-z0-9]{32,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{36}' -- ':!scripts/check-kit.sh'; then
  echo "::error::possible secret committed (see lines above)"; fail=1
fi

exit $fail
