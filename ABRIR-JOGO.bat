@echo off
title Terra de Fe
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0abrir-jogo.ps1"
if errorlevel 1 pause
