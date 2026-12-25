import { useEffect, useRef, useState } from 'react';
import './video-player.css';
import '../mobile/video-player.mobile.css';

function formatTime(time) {
  if (!Number.isFinite(time)) {
    return '0:00';
  }

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
}

export default function VideoPlayer({ movie }) {
  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const requestRef = useRef(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadVideo();

    return () => {
      if (requestRef.current) {
        requestRef.current.abort();
        requestRef.current = null;
      }
    };
  }, [movie.archiveId]);

  async function loadVideo() {
    if (requestRef.current) {
      requestRef.current.abort();
    }

    const controller = new AbortController();
    requestRef.current = controller;
    setIsLoading(true);
    setMessage('');
    setVideoUrl('');
    setCurrentTime(0);
    setDuration(0);

    try {
      const response = await fetch(
        `https://archive.org/metadata/${encodeURIComponent(movie.archiveId)}`,
        { signal: controller.signal },
      );
      if (!response.ok) {
        throw new Error('Could not load the movie information.');
      }

      const data = await response.json();
      const files = data.files;
      if (!Array.isArray(files)) {
        throw new Error('The movie has no file information.');
      }

      const mp4File = files.find((file) => (
        file.name?.toLowerCase().endsWith('.mp4') && file.format === 'h.264'
      )) || files.find((file) => file.name?.toLowerCase().endsWith('.mp4'));

      if (!mp4File) {
        throw new Error('No MP4 video is available for this movie.');
      }

      const fileName = encodeURIComponent(mp4File.name);
      setVideoUrl(`https://archive.org/download/${movie.archiveId}/${fileName}`);
    } catch (error) {
      if (error?.name !== 'AbortError') {
        setMessage(error.message || 'Could not load this movie.');
      }
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
        setIsLoading(false);
      }
    }
  }

  async function togglePlay() {
    if (!videoRef.current) {
      return;
    }

    if (videoRef.current.paused) {
      try {
        await videoRef.current.play();
      } catch {
        setMessage('The video could not be played.');
      }
    } else {
      videoRef.current.pause();
    }
  }

  function changeTime(event) {
    const newTime = Number(event.target.value);
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  }

  function changeVolume(event) {
    const newVolume = Number(event.target.value);
    videoRef.current.volume = newVolume;
    videoRef.current.muted = newVolume === 0;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  }

  function toggleMute() {
    const newMutedState = !isMuted;
    videoRef.current.muted = newMutedState;
    setIsMuted(newMutedState);
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await playerRef.current.requestFullscreen();
      }
    } catch {
      setMessage('Fullscreen is not available in this browser.');
    }
  }

  return (
    <div className="custom-video-player" ref={playerRef}>
      <div className="custom-video-screen-container">
        <video
          className="custom-video-screen"
          src={videoUrl || undefined}
          poster={`https://archive.org/services/img/${encodeURIComponent(movie.archiveId)}`}
          ref={videoRef}
          preload="metadata"
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={() => setCurrentTime(videoRef.current.currentTime)}
          onLoadedMetadata={() => setDuration(videoRef.current.duration)}
          onError={() => {
            setVideoUrl('');
            setMessage('The video could not be loaded.');
          }}
          aria-label={movie.title}
        />
        {!videoUrl && (
          <div className="custom-video-loading">
            {isLoading ? (
              'Loading video...'
            ) : (
              <>
                <span>{message || 'Video is not available.'}</span>
                <button className="custom-video-retry" type="button" onClick={loadVideo}>
                  Try again
                </button>
              </>
            )}
          </div>
        )}
      </div>
      {videoUrl && (
          <div className="custom-video-controls">
            <button type="button" onClick={togglePlay}>
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <span className="custom-video-time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
            <input
              className="custom-video-progress"
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={currentTime}
              onChange={changeTime}
              aria-label="Video progress"
            />
            <button type="button" onClick={toggleMute}>
              {isMuted ? 'Unmute' : 'Mute'}
            </button>
            <input
              className="custom-video-volume"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={changeVolume}
              aria-label="Volume"
            />
            <button type="button" onClick={toggleFullscreen}>
              Fullscreen
            </button>
          </div>
      )}
      {message && videoUrl && <p className="custom-video-message" role="alert">{message}</p>}
    </div>
  );
}
