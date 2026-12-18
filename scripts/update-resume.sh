#!/usr/bin/env bash
# Rebuild the public resume in the resume repo and copy it into the site.
# Uses only the "website" build (no phone number, max 2 pages). Never the application resumes.
set -euo pipefail

RESUME_REPO="${RESUME_REPO:-$HOME/Workspace/resume}"
SITE_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$SITE_ROOT/public/David_Chen_Resume.pdf"

(cd "$RESUME_REPO" && ./resume build website)
cp "$RESUME_REPO/build/website.pdf" "$DEST"
echo "Updated $DEST. Review it, then commit."
