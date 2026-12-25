@echo off
chcp 65001 >nul
title Quito: mundo abierto
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Falta Node.js para abrir el juego. Instalalo desde https://nodejs.org y vuelve a abrir este archivo.
  pause
  exit /b 1
)
node jugar.mjs
if errorlevel 1 pause
