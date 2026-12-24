import { useEffect, useRef } from 'react';

function createFlake(width = 1280, height = 720, index = 0, total = 1, startAtTop = false) {
  const safeWidth = Math.max(Number(width) || 320, 1);
  const safeHeight = Math.max(Number(height) || 320, 1);
  const safeIndex = Math.max(Number(index) || 0, 0);
  const safeTotal = Math.max(Number(total) || 1, 1);

  const isCrystal = safeIndex % 3 === 0;
  const bandWidth = safeWidth / safeTotal;
  const evenX = startAtTop
    ? Math.random() * safeWidth
    : (safeIndex % safeTotal) * bandWidth + Math.random() * bandWidth;

  return {
    isCrystal,
    x: Math.min(Math.max(evenX, 4), Math.max(safeWidth - 4, 4)),
    y: startAtTop ? -(8 + Math.random() * 24) : Math.random() * safeHeight,
    size: isCrystal ? 4.5 + Math.random() * 4.2 : 1.5 + Math.random() * 2.1,
    speedY: isCrystal ? 0.22 + Math.random() * 0.2 : 0.16 + Math.random() * 0.22,
    swayAmp: 0.12 + Math.random() * 0.18,
    swayFreq: 0.00045 + Math.random() * 0.00055,
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() > 0.5 ? 1 : -1) * (0.0018 + Math.random() * 0.003),
    opacity: isCrystal ? 0.48 + Math.random() * 0.34 : 0.42 + Math.random() * 0.4,
  };
}

function drawCrystalFlake(ctx, flake) {
  if (!ctx || !flake) return;
  const { x, y, size, rotation, opacity } = flake;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
  ctx.lineWidth = 1.05;
  ctx.lineCap = 'round';

  const branchOffset = size * 0.62;
  const branchLen = size * 0.28;

  for (let arm = 0; arm < 6; arm += 1) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -size);
    ctx.moveTo(0, -branchOffset);
    ctx.lineTo(-branchLen, -branchOffset - branchLen * 0.72);
    ctx.moveTo(0, -branchOffset);
    ctx.lineTo(branchLen, -branchOffset - branchLen * 0.72);
    ctx.stroke();
  }

  ctx.restore();
}

function drawSoftParticle(ctx, flake) {
  if (!ctx || !flake) return;
  const { x, y, size, opacity } = flake;
  const glowRadius = Math.max(size * 1.9, 1);
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, glowRadius);
  gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
  gradient.addColorStop(0.55, `rgba(255, 255, 255, ${(opacity * 0.45).toFixed(3)})`);
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.beginPath();
  ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
  ctx.fillStyle = gradient;
  ctx.fill();
}

function getFlakeCount(viewportWidth = 1280) {
  return viewportWidth < 768 ? 28 : 48;
}

export function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return undefined;
    }

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    if (motionQuery?.matches) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = Math.max(window.innerWidth || 0, 1);
    let height = Math.max(window.innerHeight || 0, 1);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = 0;
    let lastTime = performance.now();

    const initialCount = getFlakeCount(width);
    let flakes = Array.from({ length: initialCount }, (_, index) =>
      createFlake(width, height, index, initialCount, false)
    );

    const resize = () => {
      width = Math.max(window.innerWidth || 0, 1);
      height = Math.max(window.innerHeight || 0, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount(width);
      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, flakes.length, targetCount, false));
        }
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    resize();

    const renderFrame = (now) => {
      if (document.hidden) {
        lastTime = now;
        animationId = window.requestAnimationFrame(renderFrame);
        return;
      }

      const dtFactor = Math.min(Math.max(now - lastTime, 0), 50) / 16.667;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const flake = flakes[i];
        if (!flake) continue;

        flake.y += flake.speedY * dtFactor;
        flake.x += Math.sin(now * flake.swayFreq + flake.phase) * flake.swayAmp * dtFactor;
        if (flake.isCrystal) {
          flake.rotation += flake.rotationSpeed * dtFactor;
        }

        if (flake.y - flake.size * 2 > height) {
          flakes[i] = createFlake(width, height, i, flakes.length, true);
          continue;
        }
        if (flake.x < -12) flake.x = width + 12;
        if (flake.x > width + 12) flake.x = -12;

        if (flake.isCrystal) {
          drawCrystalFlake(ctx, flake);
        } else {
          drawSoftParticle(ctx, flake);
        }
      }

      animationId = window.requestAnimationFrame(renderFrame);
    };

    const onVisibilityChange = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };

    const onMotionChange = (event) => {
      if (event?.matches) {
        window.cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, width, height);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (motionQuery) {
      if (typeof motionQuery.addEventListener === 'function') {
        motionQuery.addEventListener('change', onMotionChange);
      } else if (typeof motionQuery.addListener === 'function') {
        motionQuery.addListener(onMotionChange);
      }
    }

    animationId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (motionQuery) {
        if (typeof motionQuery.removeEventListener === 'function') {
          motionQuery.removeEventListener('change', onMotionChange);
        } else if (typeof motionQuery.removeListener === 'function') {
          motionQuery.removeListener(onMotionChange);
        }
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
}
