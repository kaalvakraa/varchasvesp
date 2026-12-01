@echo off
set DATABASE_URL=postgres://varchasv_app:varchasv_app_dev@localhost:5434/varchasv
set DATABASE_OWNER_URL=postgres://varchasv_owner:varchasv_owner_dev@localhost:5434/varchasv
set API_PORT=4195
set WEB_ORIGIN=http://localhost:3190
cd /d E:/varchasverp/apps/api
npx tsx --env-file=../../.env src/server.ts
