@echo off
setlocal
title Terra de Fe - salvar no GitHub
cd /d "%~dp0"
if not exist "index.html" goto semjogo

rem Procura o git: primeiro o do Windows, depois o que vem dentro do GitHub Desktop.
set "GIT="
for /f "delims=" %%G in ('where git 2^>nul') do if not defined GIT set "GIT=%%G"
if not defined GIT for /d %%D in ("%LOCALAPPDATA%\GitHubDesktop\app-*") do if exist "%%D\resources\app\git\cmd\git.exe" set "GIT=%%D\resources\app\git\cmd\git.exe"
if not defined GIT goto semgit

if not exist ".git" "%GIT%" init -b main
if errorlevel 1 goto erro

rem Se o git ainda nao tem nome, usa o do GitHub, so nesta pasta.
"%GIT%" config user.name >nul 2>nul
if errorlevel 1 "%GIT%" config user.name "cosmeqrz"
"%GIT%" config user.email >nul 2>nul
if errorlevel 1 "%GIT%" config user.email "cosmeqrz@users.noreply.github.com"
"%GIT%" config core.autocrlf false
"%GIT%" config core.safecrlf false

echo Guardando os arquivos do jogo...
"%GIT%" add -A
if errorlevel 1 goto erro
"%GIT%" diff --cached --quiet
if not errorlevel 1 goto abre
"%GIT%" commit -q -m "Terra de Fe 0.485 %date%"
if errorlevel 1 goto erro
echo.
echo Commit feito!

:abre
echo.
echo Abrindo o GitHub Desktop. La, clique em "Publish repository" ou "Push origin".
if exist "%LOCALAPPDATA%\GitHubDesktop\bin\github.bat" call "%LOCALAPPDATA%\GitHubDesktop\bin\github.bat" "%cd%"
echo.
pause
exit /b 0

:semgit
echo Nao achei o git. Instale o GitHub Desktop e tente de novo.
pause
exit /b 1
:semjogo
echo Este arquivo precisa ficar na pasta do jogo.
pause
exit /b 1
:erro
echo.
echo Algo deu errado. Tire uma foto desta tela e mande para o Claude.
pause
exit /b 1
