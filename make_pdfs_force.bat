@echo off
cd /d "%~dp0"
C:\xampp\php\php.exe export_pdfs.php --force
echo.
pause
