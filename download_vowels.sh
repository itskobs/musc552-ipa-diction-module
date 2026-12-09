#!/bin/bash
# Downloads all 7 open-source Italian pure vowel MP3s (Denelson83 / Wikimedia Commons, CC BY-SA 3.0)
# directly into assets/audio/ with the exact filenames expected by app.js.
set -e
mkdir -p assets/audio

echo "Downloading 7 IPA pure vowel MP3 clips into assets/audio/..."
curl -fL -A "MUSC552-IPA-Module/1.0" "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/91/Close_front_unrounded_vowel.ogg/Close_front_unrounded_vowel.ogg.mp3" -o assets/audio/vowel-i.mp3
curl -fL -A "MUSC552-IPA-Module/1.0" "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/6c/Close-mid_front_unrounded_vowel.ogg/Close-mid_front_unrounded_vowel.ogg.mp3" -o assets/audio/vowel-e.mp3
curl -fL -A "MUSC552-IPA-Module/1.0" "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/71/Open-mid_front_unrounded_vowel.ogg/Open-mid_front_unrounded_vowel.ogg.mp3" -o assets/audio/vowel-epsilon.mp3
curl -fL -A "MUSC552-IPA-Module/1.0" "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/65/Open_front_unrounded_vowel.ogg/Open_front_unrounded_vowel.ogg.mp3" -o assets/audio/vowel-a.mp3
curl -fL -A "MUSC552-IPA-Module/1.0" "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/02/Open-mid_back_rounded_vowel.ogg/Open-mid_back_rounded_vowel.ogg.mp3" -o assets/audio/vowel-open-o.mp3
curl -fL -A "MUSC552-IPA-Module/1.0" "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/84/Close-mid_back_rounded_vowel.ogg/Close-mid_back_rounded_vowel.ogg.mp3" -o assets/audio/vowel-o.mp3
curl -fL -A "MUSC552-IPA-Module/1.0" "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5d/Close_back_rounded_vowel.ogg/Close_back_rounded_vowel.ogg.mp3" -o assets/audio/vowel-u.mp3

echo "Done! All 7 vowel MP3s are saved in assets/audio/."
ls -lh assets/audio/vowel-*.mp3
