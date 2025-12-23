import cv2
import mediapipe as mp
from mediapipe.tasks import python
from mediapipe.tasks.python import vision
from precision import check_alignment

# -----------------------------
# MediaPipe Face Landmarker setup
# -----------------------------

BaseOptions = python.BaseOptions
FaceLandmarker = vision.FaceLandmarker
FaceLandmarkerOptions = vision.FaceLandmarkerOptions
VisionRunningMode = vision.RunningMode

# Path to face landmark model (you must download this once)
MODEL_PATH = "face_landmarker.task"

options = FaceLandmarkerOptions(
    base_options=BaseOptions(model_asset_path=MODEL_PATH),
    running_mode=VisionRunningMode.IMAGE,
    output_face_blendshapes=False,
    output_facial_transformation_matrixes=False,
    num_faces=1
)

landmarker = FaceLandmarker.create_from_options(options)

# -----------------------------
# Mouse position (dropper tip)
# -----------------------------

mouse_x, mouse_y = None, None

def update_mouse_position(x, y):
    global mouse_x, mouse_y
    mouse_x, mouse_y = x, y


# -----------------------------
# Detection + display
# -----------------------------

def detect_and_display(frame):
    h, w, _ = frame.shape

    # Convert OpenCV image to MediaPipe image
    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)

    result = landmarker.detect(mp_image)

    eye_center = None

    if result.face_landmarks:
        face = result.face_landmarks[0]

        # Left eye landmark indices (same semantic points as before)
        eye_points = [33, 133, 159, 145]
        xs, ys = [], []

        for idx in eye_points:
            x = int(face[idx].x * w)
            y = int(face[idx].y * h)
            xs.append(x)
            ys.append(y)
            cv2.circle(frame, (x, y), 2, (255, 0, 0), -1)

        eye_center = (sum(xs) // len(xs), sum(ys) // len(ys))
        cv2.circle(frame, eye_center, 5, (0, 255, 255), -1)

    # -----------------------------
    # Dropper alignment logic
    # -----------------------------

    if mouse_x is not None and mouse_y is not None:
        dropper = (int(mouse_x * w), int(mouse_y * h))
        cv2.circle(frame, dropper, 7, (0, 0, 255), -1)

        if eye_center and check_alignment(eye_center, dropper):
            cv2.putText(
                frame,
                "Aligned ✅",
                (eye_center[0], eye_center[1] - 20),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.7,
                (0, 255, 0),
                2
            )
            return frame, "success"

        elif eye_center:
            cv2.putText(
                frame,
                "Not Aligned ❌",
                (eye_center[0], eye_center[1] - 20),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.7,
                (0, 0, 255),
                2
            )
            return frame, "fail"

    return frame, None
