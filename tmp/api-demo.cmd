@echo off
set DATABASE_URL=postgres://varchasv_app:varchasv_app_dev@localhost:5434/varchasv_walk
set DATABASE_OWNER_URL=postgres://varchasv_owner:varchasv_owner_dev@localhost:5434/varchasv_walk
set API_PORT=4100
cd /d E:/varchasverp
npm run dev -w @varchasv/api
