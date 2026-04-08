# Posture AI Demo

This is a cleaner local demo version of the posture project for recordings and portfolio screenshots.

## What it does

- Opens your webcam
- Detects pose landmarks with Mediapipe
- Lets you calibrate a neutral posture with `C`
- Shows posture status on screen
- Saves screenshots with `S`
- Quits with `Q`

## Install

```powershell
pip install opencv-python mediapipe
```

## Run

```powershell
cd "C:\Users\ayoub\OneDrive\Desktop\Ayoub-portfolio\demo\posture-ai"
python posture_demo.py
```

## Demo recording idea

1. Start the app.
2. Press `C` while sitting upright.
3. Lean forward slightly to show the warning state.
4. Return to neutral posture.
5. Press `S` to save one screenshot for the portfolio.
