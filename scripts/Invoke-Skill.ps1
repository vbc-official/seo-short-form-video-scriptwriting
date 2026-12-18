<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-short-form-video-scriptwriting.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-short-form-video-scriptwriting'
)

$ErrorActionPreference = 'Stop'
$SkillId = '317'
$SkillSlug = 'seo-short-form-video-scriptwriting'
$RepoUrl = 'https://github.com/vbc-official/seo-short-form-video-scriptwriting.git'

$RequiredInputs = @(
    @{ Field = 'Single Core Takeaway'; Detail = 'The one specific tip, myth-bust, mini-story, or product workflow the video will deliver.' },
    @{ Field = 'Target Viewer & Platform'; Detail = 'Audience persona and primary platform emphasis (TikTok, Reels, YouTube Shorts, or LinkedIn vertical).' },
    @{ Field = 'Recording Format'; Detail = 'Talking head, screen-share + facecam, over-the-shoulder B-roll, or whiteboard/prop demo.' },
    @{ Field = 'Desired CTA'; Detail = 'Comment keyword, follow, link-in-bio resource, or zero-CTA pure awareness.' }
)
$Checklist = @(
    '3 alternative 3-second hook variations (spoken + visual + on-screen text).',
    'Two-column production script with timecodes, visual cues, and spoken lines.',
    'Read-aloud word-count and duration verification.',
    'Post caption and cover-frame text.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Scripting 30-60s Vertical Videos with Strong Visual Hooks'
            Category = 'SEO, Content & Copywriting'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
