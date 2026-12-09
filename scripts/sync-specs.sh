#!/usr/bin/env bash
# Sync specs from the spec repo into the website content directory.
# Called by CI or manually before build.
set -euo pipefail

# The spec repo is private. Set SPEC_REPO_TOKEN (a token with read access to
# it) to sync; without one, or if the clone fails, the committed copies under
# src/content/docs/specs are used as-is.
SPEC_REPO="https://github.com/property-data-standards-co/spec.git"
if [ -n "${SPEC_REPO_TOKEN:-}" ]; then
  SPEC_REPO="https://x-access-token:${SPEC_REPO_TOKEN}@github.com/property-data-standards-co/spec.git"
fi
SPEC_DIR="$(mktemp -d)"
CONTENT_DIR="$(dirname "$0")/../src/content/docs/specs"

echo "📥 Cloning spec repo..."
if ! GIT_TERMINAL_PROMPT=0 git clone --quiet --depth 1 "$SPEC_REPO" "$SPEC_DIR" 2>/dev/null; then
  echo "⚠️  Could not clone spec repo (private, no SPEC_REPO_TOKEN?). Using committed spec copies."
  rm -rf "$SPEC_DIR"
  exit 0
fi

# Function to add frontmatter to a spec file
add_frontmatter() {
  local src="$1"
  local dest="$2"
  local filename
  filename="$(basename "$src" .md)"

  # If the source already has frontmatter (starts with ---), use it as-is
  if head -1 "$src" | grep -q '^---$'; then
    cp "$src" "$dest"
    return
  fi

  # Extract the first heading for the title
  local heading
  heading=$(grep -m1 '^# ' "$src" | sed 's/^# //')

  # Extract description from first paragraph after the metadata block
  local description="PDTF 2.0 specification document."

  # Write frontmatter + original content (excluding the first H1 heading)
  {
    echo "---"
    echo "title: \"${heading}\""
    echo "description: \"${description}\""
    echo "---"
    echo ""
    # Remove the first occurrence of an H1
    awk '
      BEGIN { h1_removed = 0 }
      /^# / {
        if (!h1_removed) {
          h1_removed = 1
          next
        }
      }
      { print }
    ' "$src"
  } > "$dest"
}

# Sync protocol specs
echo "📄 Syncing protocol specs..."
for spec in "$SPEC_DIR"/*.md; do
  filename="$(basename "$spec")"
  # Skip README, LICENSE and agent instruction files, which are not specs
  [[ "$filename" == "README.md" || "$filename" == "LICENSE" || "$filename" == "CLAUDE.md" || "$filename" == "AGENTS.md" ]] && continue
  add_frontmatter "$spec" "$CONTENT_DIR/$filename"
  python3 "$(dirname "$0")/fix-links.py" "$CONTENT_DIR/$filename"
  echo "  ✓ $filename"
done

# NOTE: impl specs are deliberately excluded from the published site.
# They are internal implementation docs, not for public consumption.

# Sync diagrams — published to /public so they're served as static assets,
# not just stored alongside the markdown source where Astro won't serve them.
if [ -d "$SPEC_DIR/diagrams" ]; then
  echo "📊 Syncing diagrams..."
  PUBLIC_DIAGRAMS="$(dirname "$0")/../public/diagrams"
  mkdir -p "$PUBLIC_DIAGRAMS"
  cp -r "$SPEC_DIR/diagrams/"* "$PUBLIC_DIAGRAMS/" 2>/dev/null || true
fi

# Regenerate llms-full.txt
echo "📝 Regenerating llms-full.txt..."
LLMS_FULL="$(dirname "$0")/../public/llms-full.txt"
{
  cat "$(dirname "$0")/../public/llms.txt"
  echo ""
  echo "---"
  echo ""
  echo "# Full Specification Text"
  echo ""
  for spec in "$SPEC_DIR"/00-*.md "$SPEC_DIR"/01-*.md "$SPEC_DIR"/02-*.md "$SPEC_DIR"/03-*.md "$SPEC_DIR"/04-*.md "$SPEC_DIR"/06-*.md "$SPEC_DIR"/07-*.md "$SPEC_DIR"/13-*.md "$SPEC_DIR"/14-*.md "$SPEC_DIR"/15-*.md "$SPEC_DIR"/16-*.md "$SPEC_DIR"/17-*.md; do
    [ -f "$spec" ] || continue
    echo "---"
    echo ""
    sed "s@](/web/@](/@g" "$spec"
    echo ""
  done
  # NOTE: impl specs excluded from public llms-full.txt (internal only)
} > "$LLMS_FULL"
echo "  ✓ llms-full.txt ($(wc -c < "$LLMS_FULL") bytes)"

# Cleanup
rm -rf "$SPEC_DIR"

echo "✅ Spec sync complete."
