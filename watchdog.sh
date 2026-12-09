#!/bin/bash
# makhraj-web watchdog — keeps the Makhraj v3 site running across VM replacements.
# Installs the systemd unit from ~/workspace (persistent) if missing, restores
# the multi-file v3 web root if missing, then starts the service.
# Mirrors ~/workspace/bmn-dashboard/watchdog.sh (BMN/landing-os pattern).
# Note: the tunnel is SHARED with landing-os (landing-os-tunnel routes
# makhraj.akalimitasi.my.id); no separate tunnel unit is needed.
# v3 deployed 8 Des 2026 (go Iwan): source of truth is the v3 set in
# ~/workspace/makhraj-web/ (index.html, css/, js/, assets/, audio/).
# Rollback ke v2: ~/workspace/makhraj-web/archive/v2-rollback-20261208/ (bukan
# tugas watchdog — hanya manual, lihat README di folder itu).
set -u
UNIT_FILE="/home/hatch/workspace/makhraj-web/deploy/makhraj-web.service"
WEB_ROOT="/opt/makhraj-web"
SRC="/home/hatch/workspace/makhraj-web"
CHANGED=0
if [ ! -f "/etc/systemd/system/makhraj-web.service" ]; then
  cp "${UNIT_FILE}" /etc/systemd/system/makhraj-web.service
  CHANGED=1
fi
if [ "$CHANGED" = "1" ]; then
  systemctl daemon-reload
fi
# Web root is wiped on VM replacement too — restore the v3 set if any part missing.
if [ ! -f "${WEB_ROOT}/index.html" ] || [ ! -f "${WEB_ROOT}/css/style.css" ] || \
   [ ! -f "${WEB_ROOT}/js/app.js" ] || [ ! -f "${WEB_ROOT}/assets/mouth.svg" ]; then
  mkdir -p "${WEB_ROOT}"
  rsync -a --delete "${SRC}/index.html" "${WEB_ROOT}/"
  rsync -a --delete "${SRC}/css/" "${WEB_ROOT}/css/"
  rsync -a --delete "${SRC}/js/" "${WEB_ROOT}/js/"
  rsync -a --delete "${SRC}/assets/" "${WEB_ROOT}/assets/"
  rsync -a --delete "${SRC}/audio/" "${WEB_ROOT}/audio/"
  chmod -R a+rX "${WEB_ROOT}"
fi
if ! systemctl is-active --quiet makhraj-web; then
  systemctl enable --now makhraj-web >/dev/null 2>&1
fi
# Report status (one line, for cron logs)
A=$(systemctl is-active makhraj-web 2>/dev/null)
echo "makhraj-web=$A $(date '+%F %T')"
