[CmdletBinding()]
param(
    [switch] $SkipRestore
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$solution = Join-Path $root 'Lexxy.Blazor.slnx'

Push-Location $root
try {
    if (-not $SkipRestore) {
        dotnet restore $solution
        if ($LASTEXITCODE -ne 0) { throw 'dotnet restore failed.' }
    }

    dotnet build $solution --no-restore
    if ($LASTEXITCODE -ne 0) { throw 'dotnet build failed.' }

    dotnet test $solution --no-build
    if ($LASTEXITCODE -ne 0) { throw 'dotnet test failed.' }
}
finally {
    Pop-Location
}
