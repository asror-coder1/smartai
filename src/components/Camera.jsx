import { useEffect, useRef, useState } from "react";

function Camera() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);

  const [isBlocked, setIsBlocked] = useState(false);
  const [notFocusedCount, setNotFocusedCount] = useState(0);

  // 🎥 start everything
  useEffect(() => {
    startCamera();
    startCapturing();

    // 🧹 cleanup (VERY IMPORTANT)
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  // 📸 CAMERA
  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
    }
  }

  // 🔁 interval start
  function startCapturing() {
    if (intervalRef.current) return; // prevent duplicate intervals

    intervalRef.current = setInterval(() => {
      captureFrame();
    }, 3000);
  }

  // 🧠 fake AI logic
  function handleFocus(focused) {
    if (!focused) {
      setNotFocusedCount((prev) => {
        const newCount = prev + 1;

        console.log("❌ Distracted:", newCount);

        if (newCount >= 3) {
          setIsBlocked(true);
        }

        return newCount;
      });
    } else {
      console.log("✅ Focused");

      setNotFocusedCount(0);
      setIsBlocked(false);
    }
  }

  // 📸 FRAME CAPTURE
  function captureFrame() {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;
    if (!video.videoWidth) return;

    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.drawImage(video, 0, 0);

    const image = canvas.toDataURL("image/png");

    // 🔥 FAKE AI (50% focused)
    const isFocused = Math.random() > 0.5;
    console.log("RAW AI VALUE:", isFocused ? "TRUE" : "FALSE");

    handleFocus(isFocused);
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🧠 Focus Mode AI</h2>

      {/* 🎥 CAMERA */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        width="420"
        style={{ borderRadius: "10px" }}
      />

      <canvas ref={canvasRef} style={{ display: "none" }} />

      {/* 🚫 BLOCK SCREEN */}
      {isBlocked && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "black",
            color: "white",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "32px",
            zIndex: 9999,
          }}
        >
          🚫 DIQQATNI JAMLA!
          <p style={{ fontSize: "18px", marginTop: "10px" }}>
            3 marta chalg‘inding 😤
          </p>
        </div>
      )}
    </div>
  );
}

export default Camera;
