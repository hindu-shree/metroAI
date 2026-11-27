@echo off
echo ========================================================
echo         MetroAI - Share with Anyone Anywhere
echo ========================================================
echo.
echo Starting secure public Cloudflare tunnel...
echo (No passwords, no IP verification, works on phone or PC!)
echo.
call npx --yes cloudflared tunnel --url http://127.0.0.1:5173
pause
