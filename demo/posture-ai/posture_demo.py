import math
import os
from datetime import datetime

import cv2
import mediapipe as mp


mp_pose = mp.solutions.pose
mp_drawing = mp.solutions.drawing_utils


def angle_between_points(a, b, c):
  ab = (a[0] - b[0], a[1] - b[1])
  cb = (c[0] - b[0], c[1] - b[1])

  dot = ab[0] * cb[0] + ab[1] * cb[1]
  mag_ab = math.hypot(ab[0], ab[1])
  mag_cb = math.hypot(cb[0], cb[1])

  if mag_ab == 0 or mag_cb == 0:
    return 0

  cosine = max(-1, min(1, dot / (mag_ab * mag_cb)))
  return math.degrees(math.acos(cosine))


def to_pixel(landmark, width, height):
  return int(landmark.x * width), int(landmark.y * height)


def main():
  os.makedirs("captures", exist_ok=True)

  cap = cv2.VideoCapture(0)
  calibrated_angle = None

  with mp_pose.Pose(
    min_detection_confidence=0.6,
    min_tracking_confidence=0.6,
  ) as pose:
    while cap.isOpened():
      success, frame = cap.read()

      if not success:
        continue

      frame = cv2.flip(frame, 1)
      rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
      results = pose.process(rgb)

      status = "No posture detected"
      color = (148, 163, 184)

      if results.pose_landmarks:
        landmarks = results.pose_landmarks.landmark
        height, width, _ = frame.shape

        left_ear = landmarks[mp_pose.PoseLandmark.LEFT_EAR]
        left_shoulder = landmarks[mp_pose.PoseLandmark.LEFT_SHOULDER]
        left_hip = landmarks[mp_pose.PoseLandmark.LEFT_HIP]

        ear_point = to_pixel(left_ear, width, height)
        shoulder_point = to_pixel(left_shoulder, width, height)
        hip_point = to_pixel(left_hip, width, height)

        posture_angle = angle_between_points(ear_point, shoulder_point, hip_point)
        deviation = 0 if calibrated_angle is None else posture_angle - calibrated_angle

        if calibrated_angle is None:
          status = "Press C to calibrate posture"
          color = (56, 189, 248)
        elif abs(deviation) <= 8:
          status = "Good posture"
          color = (74, 222, 128)
        elif deviation < -8:
          status = "Leaning forward"
          color = (248, 113, 113)
        else:
          status = "Leaning back"
          color = (250, 204, 21)

        mp_drawing.draw_landmarks(
          frame,
          results.pose_landmarks,
          mp_pose.POSE_CONNECTIONS,
          mp_drawing.DrawingSpec(color=(34, 211, 238), thickness=2, circle_radius=2),
          mp_drawing.DrawingSpec(color=(148, 163, 184), thickness=2, circle_radius=1),
        )

        cv2.line(frame, ear_point, shoulder_point, color, 3)
        cv2.line(frame, shoulder_point, hip_point, color, 3)

        cv2.putText(
          frame,
          f"Angle: {posture_angle:.1f}",
          (24, 110),
          cv2.FONT_HERSHEY_SIMPLEX,
          0.8,
          (255, 255, 255),
          2,
        )

        if calibrated_angle is not None:
          cv2.putText(
            frame,
            f"Deviation: {deviation:+.1f}",
            (24, 145),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            (255, 255, 255),
            2,
          )

      cv2.rectangle(frame, (16, 16), (500, 78), (2, 8, 23), -1)
      cv2.putText(
        frame,
        status,
        (24, 50),
        cv2.FONT_HERSHEY_SIMPLEX,
        1,
        color,
        3,
      )
      cv2.putText(
        frame,
        "C = calibrate | S = save screenshot | Q = quit",
        (24, frame.shape[0] - 24),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.65,
        (226, 232, 240),
        2,
      )

      cv2.imshow("Posture AI Demo", frame)
      key = cv2.waitKey(1) & 0xFF

      if key == ord("c") and results.pose_landmarks:
        calibrated_angle = posture_angle
      elif key == ord("s"):
        filename = datetime.now().strftime("captures/posture-demo-%Y%m%d-%H%M%S.jpg")
        cv2.imwrite(filename, frame)
      elif key == ord("q"):
        break

  cap.release()
  cv2.destroyAllWindows()


if __name__ == "__main__":
  main()
