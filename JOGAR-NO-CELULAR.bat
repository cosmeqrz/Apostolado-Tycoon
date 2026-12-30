@echo off
title Terra de Fe no celular
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0jogar-no-celular.ps1"
if errorlevel 1 pause
