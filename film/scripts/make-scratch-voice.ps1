# A stand-in voice-over from Windows' own speech engine (free, offline), only to time the cut and the
# ducking until Antonio's ElevenLabs takes arrive. Never in a release. Output: public/voice/scratch/line-<n>.wav
# Run from film/: powershell -ExecutionPolicy Bypass -File scripts/make-scratch-voice.ps1
Add-Type -AssemblyName System.Speech
$lines = @(
  "Sofia is turning fifteen.",
  "Her mother, Ana, has two hundred and fifty guests, a budget, a phone full of quotes, and nobody to call.",
  "So her agent hands it all to Bash.",
  "Bash plans it, finds a venue with the date free, and books every supplier it needs: fourteen of them.",
  "Ana walks through her party in 3D before she pays a thing.",
  "On Bash, every venue and supplier is verified in person, and rated only after paid, completed events.",
  "And every event, at every size, has a Guardian: someone with a name, who picks up when it matters.",
  "A hundred and ten thousand events a year. Every one answered for."
)
$dir = Join-Path $PSScriptRoot "..\public\voice\scratch"
New-Item -ItemType Directory -Force $dir | Out-Null
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
$s.Rate = 2
for ($i = 0; $i -lt $lines.Count; $i++) {
  $s.SetOutputToWaveFile((Join-Path $dir ("line-" + ($i + 1) + ".wav")))
  $s.Speak($lines[$i])
}
$s.Dispose()
