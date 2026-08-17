@echo off
title Logix Track - Auto Commit & Push Daemon
cd /d "E:\logistics-delivery-tracking-system"
powershell -NoProfile -ExecutionPolicy Bypass -File "E:\logistics-delivery-tracking-system\scripts\auto_commit.ps1"
pause
