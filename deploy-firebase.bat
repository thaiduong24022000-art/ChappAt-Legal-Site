@echo off
cd /d "%~dp0"
where firebase >nul 2>nul || (echo === Cai Firebase CLI === & call npm install -g firebase-tools)
echo === Dang nhap Firebase (neu chua dang nhap) ===
call firebase login
if not exist .firebaserc (echo === Chon project Firebase cua SaiGon Match === & call firebase use --add)
echo === Deploy len Firebase Hosting ===
call firebase deploy --only hosting
pause
