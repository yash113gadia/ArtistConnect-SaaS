import { useRef, useEffect, useCallback } from 'react';
import { useEditorStore } from '../../store/editorStore';

export default function EditorCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRefs = useRef<Map<string, HTMLVideoElement>>(new Map());
  const animationRef = useRef<number>(0);

  const { clips, currentTime, isPlaying, resolution } = useEditorStore();

  const videoClips = clips.filter((c) => c.type === 'video' || c.type === 'image');
  const captionClips = clips.filter((c) => c.type === 'caption');

  const getActiveClips = useCallback((time: number) => {
    return videoClips.filter(
      (clip) => time >= clip.startTime && time < clip.startTime + clip.duration
    );
  }, [videoClips]);

  const getActiveCaptions = useCallback((time: number) => {
    return captionClips.filter(
      (clip) => time >= clip.startTime && time < clip.startTime + clip.duration
    );
  }, [captionClips]);

  // Create/manage video elements
  useEffect(() => {
    videoClips.forEach((clip) => {
      if (clip.type === 'video' && !videoRefs.current.has(clip.id)) {
        const video = document.createElement('video');
        video.src = clip.assetUrl;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'auto';
        videoRefs.current.set(clip.id, video);
      }
    });
  }, [videoClips]);

  // Render loop
  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const time = useEditorStore.getState().currentTime;

    // Clear canvas
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Scale factor for display
    const scaleX = canvas.width / resolution.width;
    const scaleY = canvas.height / resolution.height;

    // Draw active video/image clips
    const active = getActiveClips(time);
    active.forEach((clip) => {
      if (clip.type === 'video') {
        const video = videoRefs.current.get(clip.id);
        if (video && video.readyState >= 2) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        }
      } else if (clip.type === 'image') {
        // For images, we'd need to load them - simplified here
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    });

    // Draw captions
    const activeCaptions = getActiveCaptions(time);
    activeCaptions.forEach((clip) => {
      if (!clip.text || !clip.style) return;

      const x = clip.position.x * scaleX;
      const y = clip.position.y * scaleY;
      const fontSize = clip.style.fontSize * scaleX;

      // Background
      if (clip.style.backgroundColor) {
        ctx.fillStyle = clip.style.backgroundColor;
        const metrics = ctx.measureText(clip.text);
        const padding = 12 * scaleX;
        ctx.fillRect(
          x - metrics.width / 2 - padding,
          y - fontSize / 2 - padding,
          metrics.width + padding * 2,
          fontSize + padding * 2
        );
      }

      // Text
      ctx.fillStyle = clip.style.color;
      ctx.font = `${clip.style.bold ? 'bold' : ''} ${fontSize}px ${clip.style.fontFamily}`;
      ctx.textAlign = clip.style.textAlign;
      ctx.textBaseline = 'middle';
      ctx.fillText(clip.text, x, y);
    });

    if (isPlaying) {
      animationRef.current = requestAnimationFrame(renderFrame);
    }
  }, [isPlaying, resolution, getActiveClips, getActiveCaptions]);

  // Start/stop render loop
  useEffect(() => {
    if (isPlaying) {
      animationRef.current = requestAnimationFrame(renderFrame);

      // Sync video elements
      videoClips.forEach((clip) => {
        const video = videoRefs.current.get(clip.id);
        if (video) {
          const clipOffset = currentTime - clip.startTime;
          if (clipOffset >= 0 && clipOffset < clip.duration) {
            video.currentTime = clipOffset;
            video.play();
          }
        }
      });
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      videoClips.forEach((clip) => {
        const video = videoRefs.current.get(clip.id);
        if (video) video.pause();
      });
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, renderFrame]);

  // Render on time change (when not playing)
  useEffect(() => {
    if (!isPlaying) {
      renderFrame();
    }
  }, [currentTime, isPlaying, renderFrame]);

  return (
    <div className="flex items-center justify-center bg-black rounded-xl overflow-hidden">
      <canvas
        ref={canvasRef}
        width={360}
        height={640}
        className="max-h-[60vh] border border-border-light rounded-lg"
        style={{ aspectRatio: '9/16' }}
      />
    </div>
  );
}
