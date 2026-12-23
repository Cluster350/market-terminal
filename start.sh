#!/usr/bin/env bash
# Startet das Market Terminal lokal: http://127.0.0.1:8000
# Voraussetzungen: Python 3.11+, Node.js 18+
set -euo pipefail
cd "$(dirname "$0")"

if ! python3 -c 'import sys; sys.exit(0 if sys.version_info >= (3, 11) else 1)' 2>/dev/null; then
  echo "✗ Python 3.11 oder neuer wird benötigt (gefunden: $(python3 --version 2>&1))." >&2
  exit 1
fi
if [ ! -d backend/.venv ]; then
  echo "› Python-Umgebung anlegen"
  python3 -m venv backend/.venv
fi
# Nach einem Update fehlende Pakete nachinstallieren
if ! cmp -s backend/requirements.txt backend/.venv/requirements.installed; then
  echo "› Python-Pakete installieren"
  backend/.venv/bin/pip install -q -r backend/requirements.txt
  cp backend/requirements.txt backend/.venv/requirements.installed
fi

# Oberfläche bauen, wenn sie fehlt oder von einer älteren Version stammt
if [ ! -f frontend/dist/index.html ] || ! cmp -s frontend/public/BUILD-VERSION frontend/dist/BUILD-VERSION || [ "${REBUILD:-0}" = "1" ]; then
  echo "› Frontend bauen"
  (cd frontend && npm ci --no-audit --no-fund && npm run build)  # genau die geprüften Versionen aus package-lock.json
fi

# Wie unter Windows: beim ersten Start .env aus der Vorlage anlegen (ohne Schlüssel = Demo-Modus)
if [ ! -f .env ] && [ -f .env.example ]; then
  install -m 600 .env.example .env  # nur für den eigenen Benutzer lesbar (Schlüssel)
  echo "› .env aus .env.example angelegt – Demo-Modus, bis EODHD_API_KEY eingetragen ist."
fi

echo "› Terminal läuft auf http://127.0.0.1:${PORT:-8000}"
cd backend && exec .venv/bin/uvicorn app.main:app --host 127.0.0.1 --port "${PORT:-8000}"
