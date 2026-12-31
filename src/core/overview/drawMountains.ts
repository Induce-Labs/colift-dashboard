export function drawMountains(canvas: HTMLCanvasElement, dark: boolean) {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(320, Math.round(rect.width || 960));
  const height = Math.max(168, Math.round(rect.height || 180));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const isNarrow = width < 520;
  const wash = ctx.createLinearGradient(width * (isNarrow ? 0.35 : 0.25), 0, width, height);
  wash.addColorStop(0, dark ? 'rgba(15, 15, 17, 0)' : 'rgba(255, 255, 255, 0)');
  wash.addColorStop(0.6, dark ? 'rgba(62, 96, 128, 0.16)' : 'rgba(226, 238, 248, 0.26)');
  wash.addColorStop(1, dark ? 'rgba(62, 96, 128, 0.3)' : 'rgba(198, 220, 237, 0.46)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, width, height);

  const startX = Math.floor(width * (isNarrow ? 0.42 : 0.32));
  const peaks = isNarrow
    ? [
        { x: width * 0.78, y: height * 0.44, spread: width * 0.24, topColor: '#7ea9cc', midColor: 'rgba(142, 182, 212, 0.28)' },
        { x: width * 0.94, y: height * 0.36, spread: width * 0.18, topColor: '#5e91ba', midColor: 'rgba(142, 182, 212, 0.24)' },
      ]
    : [
        { x: width * 0.64, y: height * 0.68, spread: width * 0.19, topColor: '#5e91ba', midColor: 'rgba(126, 169, 204, 0.36)' },
        { x: width * 0.85, y: height * 0.54, spread: width * 0.15, topColor: '#4b7fa9', midColor: 'rgba(142, 182, 212, 0.32)' },
      ];

  peaks.forEach((peak, ridge) => {
    for (let x = startX; x <= width; x += 3) {
      const distance = Math.abs(x - peak.x) / peak.spread;
      const rise = peak.y * Math.exp(-Math.pow(distance, 1.38));
      const fadeIn = Math.min(1, Math.max(0, (x - startX) / (width * 0.22)));
      const top = height - 8 - rise + 3.5 * Math.sin(x / 24 + ridge);
      const gradient = ctx.createLinearGradient(x, top, x, height);
      gradient.addColorStop(0, peak.topColor);
      gradient.addColorStop(0.32, peak.midColor);
      gradient.addColorStop(1, 'rgba(198, 220, 237, 0)');
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = Math.min(isNarrow ? 0.6 : 0.85, (rise / (height * 0.52)) * fadeIn);
      ctx.beginPath();
      ctx.moveTo(x, top);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
  });
  ctx.globalAlpha = 1;
}

