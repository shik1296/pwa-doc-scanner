import React, { useRef, useState } from 'react';

export default function App() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [image, setImage] = useState(null);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    videoRef.current.srcObject = stream;
  };

  const capture = () => {
    const context = canvasRef.current.getContext('2d');
    context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
    setImage(canvasRef.current.toDataURL('image/png'));
  };

  React.useEffect(() => {
    startCamera();
  }, []);

  return (
    <div className="app">
      {!image ? (
        <div>
          <video ref={videoRef} autoPlay playsInline width="100%" height="auto"></video>
          <button className="capture-btn" onClick={capture}>Capture</button>
        </div>
      ) : (
        <div>
          <img src={image} alt="Captured document" />
          <button onClick={() => setImage(null)}>Retake</button>
          <button onClick={() => alert('PDF Saved!')}>Save as PDF</button>
          <button onClick={() => alert('Share feature coming soon!')}>Share</button>
        </div>
      )}
      <canvas ref={canvasRef} style={{ display: 'none' }} width="640" height="480"></canvas>
    </div>
  );
}
