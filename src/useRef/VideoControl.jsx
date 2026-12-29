import React, { useRef } from 'react';

// 5. DOM element ko direct control karna (video, audio, scroll)
function VideoControl() {
  const videoRef = useRef(null);

  function playVideo() {
    videoRef.current.play();
  }

  function pauseVideo() {
    videoRef.current.pause();
  }

  return (
    <>
      {/* Apni video ke liye: public/video.mp4 rakho aur src="/video.mp4" karo */}
      <video
        ref={videoRef}
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        width="320"
        muted
      />
      <br />
      <button onClick={playVideo}>Play</button>
      <button onClick={pauseVideo}>Pause</button>
    </>
  );
}

export default VideoControl;
