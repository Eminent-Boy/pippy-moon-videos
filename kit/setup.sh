#!/bin/bash
# Installs the voice engine. Safe to run again.
set -e; cd "$(dirname "$0")"; mkdir -p models
[ -d venv ] || python3 -m venv venv
venv/bin/pip -q install kokoro-onnx==$(cat kokoro.version) soundfile numpy
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s models/k.onnx ] || { curl -fsSL -o models/k.tmp $B/kokoro-v1.0.int8.onnx; mv models/k.tmp models/k.onnx; }
[ -s models/voices.bin ] || { curl -fsSL -o models/v.tmp $B/voices-v1.0.bin; mv models/v.tmp models/voices.bin; }
echo setup ok
