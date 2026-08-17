<#
.SYNOPSIS
    Automated Git Commit and Push Daemon for Logistics & Delivery Tracking System
.DESCRIPTION
    Watches the repository for changes and automatically commits & pushes to GitHub.
.PARAMETER IntervalSeconds
    Polling interval in seconds (default: 15 seconds)
.PARAMETER Once
    Run a single commit-and-push pass and exit
#>
param (
    [int]$IntervalSeconds = 15,
    [switch]$Once
)

$repoPath = "E:\logistics-delivery-tracking-system"
Set-Location $repoPath

$env:Path = "C:\Program Files\Git\cmd;E:\Program Files;" + $env:Path

function Invoke-AutoCommitAndPush {
    # Check if git has changes (unstaged or staged or untracked)
    $status = git status --porcelain
    if (-not [string]::IsNullOrWhiteSpace($status)) {
        $timestamp = (Get-Date).ToString("yyyy-MM-dd HH:mm:ss")
        $branch = (git branch --show-current).Trim()
        if ([string]::IsNullOrWhiteSpace($branch)) { $branch = "main" }

        Write-Host "[$timestamp] Detected changes on branch '$branch'. Staging files..." -ForegroundColor Cyan
        git add -A

        $commitMsg = "auto: update repository state at $timestamp"
        git commit -m "$commitMsg"

        Write-Host "[$timestamp] Pushing to GitHub (origin/$branch)..." -ForegroundColor Green
        git push origin $branch

        Write-Host "[$timestamp] Successfully auto-committed and pushed!" -ForegroundColor Green
    }
}

Write-Host "=========================================================" -ForegroundColor Yellow
Write-Host "   LOGIX TRACK - Automated Git Commit & Push Service    " -ForegroundColor Yellow
Write-Host "   Repository: $repoPath                                " -ForegroundColor Yellow
Write-Host "   Interval:   Every $IntervalSeconds seconds           " -ForegroundColor Yellow
Write-Host "=========================================================" -ForegroundColor Yellow

if ($Once) {
    Invoke-AutoCommitAndPush
    exit 0
}

Write-Host "Service is active. Press Ctrl+C to stop.`n" -ForegroundColor Gray

while ($true) {
    try {
        Invoke-AutoCommitAndPush
    } catch {
        Write-Warning "Auto-commit error: $_"
    }
    Start-Sleep -Seconds $IntervalSeconds
}
