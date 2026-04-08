"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FilesetResolver, PoseLandmarker } from "@mediapipe/tasks-vision";

const LEFT_EAR = 7;
const LEFT_SHOULDER = 11;
const LEFT_HIP = 23;

function angleBetweenPoints(a, b, c) {
  const ab = { x: a.x - b.x, y: a.y - b.y };
  const cb = { x: c.x - b.x, y: c.y - b.y };
  const dot = ab.x * cb.x + ab.y * cb.y;
  const magAb = Math.hypot(ab.x, ab.y);
  const magCb = Math.hypot(cb.x, cb.y);

  if (!magAb || !magCb) {
    return 0;
  }

  const cosine = Math.max(-1, Math.min(1, dot / (magAb * magCb)));
  return (Math.acos(cosine) * 180) / Math.PI;
}

function toPixelPoint(landmark, width, height) {
  return {
    x: landmark.x * width,
    y: landmark.y * height,
  };
}

export default function PostureLiveDemoPage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const poseLandmarkerRef = useRef(null);
  const streamRef = useRef(null);
  const frameRef = useRef(null);
  const calibratedAngleRef = useRef(null);
  const lastTimestampRef = useRef(0);

  const [status, setStatus] = useState("Loading pose detector...");
  const [isReady, setIsReady] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [angle, setAngle] = useState(null);
  const [deviation, setDeviation] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    const originalConsoleError = console.error;

    console.error = (...args) => {
      const firstArg = args[0];
      if (
        typeof firstArg === "string" &&
        firstArg.includes("Created TensorFlow Lite XNNPACK delegate for CPU.")
      ) {
        return;
      }
      originalConsoleError(...args);
    };

    async function setupDetector() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );
        const poseLandmarker = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/latest/pose_landmarker_full.task",
          },
          runningMode: "VIDEO",
          numPoses: 1,
          minPoseDetectionConfidence: 0.35,
          minPosePresenceConfidence: 0.35,
          minTrackingConfidence: 0.35,
        });

        if (!isMounted) {
          poseLandmarker.close();
          return;
        }

        poseLandmarkerRef.current = poseLandmarker;
        setIsReady(true);
        setStatus("Ready. Start the camera to begin.");
      } catch (setupError) {
        setError("Could not load the browser pose model.");
        setStatus("Model failed to load.");
      }
    }

    setupDetector();

    return () => {
      isMounted = false;
      console.error = originalConsoleError;
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (poseLandmarkerRef.current) {
        poseLandmarkerRef.current.close();
      }
    };
  }, []);

  function drawScene(landmarks) {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) {
      return;
    }

    const width = video.videoWidth;
    const height = video.videoHeight;
    const context = canvas.getContext("2d");

    canvas.width = width;
    canvas.height = height;
    context.clearRect(0, 0, width, height);

    if (!landmarks?.length) {
      return;
    }

    const ear = toPixelPoint(landmarks[LEFT_EAR], width, height);
    const shoulder = toPixelPoint(landmarks[LEFT_SHOULDER], width, height);
    const hip = toPixelPoint(landmarks[LEFT_HIP], width, height);

    context.strokeStyle = "#22d3ee";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(ear.x, ear.y);
    context.lineTo(shoulder.x, shoulder.y);
    context.lineTo(hip.x, hip.y);
    context.stroke();

    [ear, shoulder, hip].forEach((point) => {
      context.fillStyle = "#f8fafc";
      context.beginPath();
      context.arc(point.x, point.y, 6, 0, Math.PI * 2);
      context.fill();
    });
  }

  function detectFrame(timestamp) {
    const video = videoRef.current;
    const poseLandmarker = poseLandmarkerRef.current;

    if (!video || !poseLandmarker || video.readyState < 2) {
      frameRef.current = requestAnimationFrame(detectFrame);
      return;
    }

    const safeTimestamp =
      timestamp > lastTimestampRef.current
        ? timestamp
        : lastTimestampRef.current + 0.01;

    lastTimestampRef.current = safeTimestamp;

    const results = poseLandmarker.detectForVideo(video, safeTimestamp);
    const landmarks = results.landmarks?.[0];

    drawScene(landmarks);

    if (landmarks) {
      const width = video.videoWidth;
      const height = video.videoHeight;
      const ear = toPixelPoint(landmarks[LEFT_EAR], width, height);
      const shoulder = toPixelPoint(landmarks[LEFT_SHOULDER], width, height);
      const hip = toPixelPoint(landmarks[LEFT_HIP], width, height);

      const currentAngle = angleBetweenPoints(ear, shoulder, hip);
      const baseline = calibratedAngleRef.current;

      setAngle(currentAngle);

      if (baseline == null) {
        setDeviation(null);
        setStatus("Pose detected. Calibrate to set your neutral posture.");
      } else {
        const currentDeviation = currentAngle - baseline;
        setDeviation(currentDeviation);

        if (Math.abs(currentDeviation) <= 8) {
          setStatus("Good posture");
        } else if (currentDeviation < -8) {
          setStatus("Leaning forward");
        } else {
          setStatus("Leaning back");
        }
      }
    } else {
      setAngle(null);
      setDeviation(null);
      setStatus("No pose detected. Sit in frame and face the camera.");
      drawScene(null);
    }

    frameRef.current = requestAnimationFrame(detectFrame);
  }

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user",
        },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setIsCameraOn(true);
      setError("");
      setStatus("Camera started. Make sure your upper body is visible.");
      lastTimestampRef.current = 0;

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = requestAnimationFrame(detectFrame);
    } catch (cameraError) {
      setError("Camera access was denied or unavailable.");
      setStatus("Unable to start camera.");
    }
  }

  function stopCamera() {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setIsCameraOn(false);
    setAngle(null);
    setDeviation(null);
    calibratedAngleRef.current = null;
    lastTimestampRef.current = 0;
    setStatus("Camera stopped.");
  }

  function calibrate() {
    if (angle == null) {
      setStatus("No pose detected yet. Sit in frame first.");
      return;
    }

    calibratedAngleRef.current = angle;
    setDeviation(0);
    setStatus("Calibration saved. Hold posture or lean to test feedback.");
  }

  return (
    <main className="px-6 py-6 text-white md:px-10 md:py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <section className="glass-panel rounded-[2rem] px-6 py-10 md:px-10 md:py-12">
          <div className="flex flex-col gap-5">
            <Link
              href="/projects/posture-ai"
              className="w-fit rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
            >
              Back to Posture Project
            </Link>

            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
              Browser Demo
            </p>
            <h1 className="section-heading max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
              Try the posture webcam demo live in the browser.
            </h1>
            <p className="section-copy max-w-3xl text-lg leading-8 text-slate-300">
              This is a lightweight web version of the posture project built for
              your portfolio. Start the camera, calibrate while sitting upright,
              and then lean to see the feedback update live.
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="glass-panel rounded-[2rem] p-5">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70">
              <video
                ref={videoRef}
                className="h-full min-h-[22rem] w-full object-cover"
                muted
                playsInline
              />
              <canvas
                ref={canvasRef}
                className="pointer-events-none absolute inset-0 h-full w-full"
              />
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
              Controls
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={startCamera}
                disabled={!isReady || isCameraOn}
                className="rounded-full bg-amber-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Start Camera
              </button>
              <button
                type="button"
                onClick={calibrate}
                disabled={!isCameraOn}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Calibrate
              </button>
              <button
                type="button"
                onClick={stopCamera}
                disabled={!isCameraOn}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Stop Camera
              </button>
            </div>

            <div className="mt-8 grid gap-4">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm text-slate-400">Status</p>
                <p className="mt-2 text-lg font-semibold text-white">{status}</p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm text-slate-400">Angle</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {angle == null ? "--" : `${angle.toFixed(1)} deg`}
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm text-slate-400">Deviation</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {deviation == null ? "--" : `${deviation.toFixed(1)} deg`}
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-[1.5rem] border border-amber-300/20 bg-amber-400/8 p-5">
              <p className="text-base leading-7 text-slate-200">
                Best results: sit so your upper body is clearly visible, press
                <span className="font-semibold text-white"> Start Camera</span>,
                then <span className="font-semibold text-white">Calibrate</span>
                while sitting upright. If detection fails, move farther back so
                your head, shoulder, and torso are all in frame.
              </p>
            </div>

            {error ? (
              <p className="mt-4 text-sm font-medium text-red-300">{error}</p>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}

