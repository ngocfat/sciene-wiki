import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface GasParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const TOTAL_PARTICLES = 40;
const BOX_W = 560;
const BOX_H = 220;

// Compute log(C(n, k)) accurately using log-gamma / sum of logs
function logBinomial(n: number, k: number): number {
  if (k <= 0 || k >= n) return 0;
  let sum = 0;
  const m = Math.min(k, n - k);
  for (let i = 1; i <= m; i++) {
    sum += Math.log(n - m + i) - Math.log(i);
  }
  return sum;
}

function formatMicrostates(lnW: number): string {
  if (lnW < 0.01) return '1';
  const w = Math.exp(lnW);
  if (w < 1e6) return Math.round(w).toLocaleString('en-US');
  const exp = Math.floor(Math.log10(w));
  const mantissa = (w / Math.pow(10, exp)).toFixed(2);
  return `${mantissa} × 10^${exp}`;
}

function createInitialParticles(): GasParticle[] {
  return Array.from({ length: TOTAL_PARTICLES }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.3 + Math.random() * 1.4;
    return {
      x: 16 + Math.random() * (BOX_W / 2 - 32),
      y: 16 + Math.random() * (BOX_H - 32),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed
    };
  });
}

export function EntropySimulator() {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<GasParticle[]>(createInitialParticles());
  const barrierOpenRef = useRef<boolean>(false);
  const hotModeRef = useRef<boolean>(false);

  const [barrierOpen, setBarrierOpen] = useState(false);
  const [hotMode, setHotMode] = useState(false);
  const [leftCount, setLeftCount] = useState(TOTAL_PARTICLES);

  useEffect(() => {
    barrierOpenRef.current = barrierOpen;
  }, [barrierOpen]);

  useEffect(() => {
    hotModeRef.current = hotMode;
  }, [hotMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let frameTick = 0;

    const step = () => {
      const pts = particlesRef.current;
      const isOpen = barrierOpenRef.current;
      const speedMult = hotModeRef.current ? 1.85 : 1;
      const mid = BOX_W / 2;

      ctx.clearRect(0, 0, BOX_W, BOX_H);

      // Chamber background
      ctx.fillStyle = '#0c0d10';
      ctx.fillRect(0, 0, BOX_W, BOX_H);

      // Center divider
      ctx.beginPath();
      ctx.moveTo(mid, 0);
      ctx.lineTo(mid, BOX_H);
      if (isOpen) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.setLineDash([4, 6]);
        ctx.lineWidth = 1;
      } else {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
        ctx.setLineDash([]);
        ctx.lineWidth = 2;
      }
      ctx.stroke();
      ctx.setLineDash([]);

      let left = 0;

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx * speedMult;
        p.y += p.vy * speedMult;

        // Top & bottom walls
        if (p.y < 6) {
          p.y = 6;
          p.vy *= -1;
        } else if (p.y > BOX_H - 6) {
          p.y = BOX_H - 6;
          p.vy *= -1;
        }

        // Left & right walls
        if (p.x < 6) {
          p.x = 6;
          p.vx *= -1;
        } else if (p.x > BOX_W - 6) {
          p.x = BOX_W - 6;
          p.vx *= -1;
        }

        // Closed barrier collision
        if (!isOpen && p.x > mid - 6 && p.x < mid + 6) {
          if (p.vx > 0 && p.x < mid) {
            p.x = mid - 6;
            p.vx *= -1;
          } else if (p.vx < 0 && p.x >= mid) {
            p.x = mid + 6;
            p.vx *= -1;
          }
        }

        if (p.x < mid) left++;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = p.x < mid ? '#38bdf8' : '#a78bfa';
        ctx.fill();
      }

      frameTick++;
      if (frameTick % 6 === 0) {
        setLeftCount(left);
      }

      animId = window.requestAnimationFrame(step);
    };

    animId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animId);
  }, []);

  const handleReset = () => {
    setBarrierOpen(false);
    particlesRef.current = createInitialParticles();
    setLeftCount(TOTAL_PARTICLES);
  };

  const rightCount = TOTAL_PARTICLES - leftCount;
  const lnW = logBinomial(TOTAL_PARTICLES, leftCount);
  const maxLnW = logBinomial(TOTAL_PARTICLES, TOTAL_PARTICLES / 2);
  const entropyPct = Math.round((lnW / maxLnW) * 100);

  return (
    <div className="article-diagram surface-card">
      <div className="diagram-head">
        <div>
          <span className="caption mono" style={{ color: 'var(--colors-primary-soft)' }}>
            {t('MÔ PHỎNG BOLTZMANN · S = k_B · ln(W)', 'BOLTZMANN SIMULATOR · S = k_B · ln(W)')}
          </span>
          <h3 className="display-sm" style={{ marginTop: '4px' }}>
            {t(
              'Quan sát Entropy tăng tự phát khi mở vách ngăn 40 phân tử khí',
              'Watch Entropy rise spontaneously as 40 gas molecules diffuse'
            )}
          </h3>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button
            type="button"
            className="btn-primary"
            onClick={() => setBarrierOpen((v) => !v)}
          >
            {barrierOpen
              ? t('Đóng vách ngăn', 'Close barrier')
              : t('Mở vách ngăn', 'Open barrier')}
          </button>
          <button
            type="button"
            className={`btn-secondary ${hotMode ? 'active' : ''}`}
            onClick={() => setHotMode((v) => !v)}
          >
            {hotMode ? t('Nhiệt độ: Cao (2×)', 'Temp: High (2×)') : t('Tăng nhiệt độ', 'Heat up')}
          </button>
          <button type="button" className="btn-secondary" onClick={handleReset}>
            {t('Đặt lại (S = 0)', 'Reset (S = 0)')}
          </button>
        </div>
      </div>

      <div className="diagram-canvas" style={{ padding: '8px' }}>
        <canvas
          ref={canvasRef}
          width={BOX_W}
          height={BOX_H}
          style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '4px' }}
        />
      </div>

      <div className="lab-readout-metrics">
        <div>
          <span className="caption">{t('NGĂN TRÁI / PHẢI', 'LEFT / RIGHT')}</span>
          <div className="lab-metric-val mono">
            {leftCount} / {rightCount}
          </div>
        </div>
        <div>
          <span className="caption">{t('SỐ VI TRẠNG THÁI (W)', 'MICROSTATES (W)')}</span>
          <div className="lab-metric-val mono" style={{ color: 'var(--colors-primary)' }}>
            {formatMicrostates(lnW)}
          </div>
        </div>
        <div>
          <span className="caption">S / k_B = ln(W)</span>
          <div className="lab-metric-val mono">{lnW.toFixed(2)}</div>
        </div>
        <div>
          <span className="caption">{t('MỨC CÂN BẰNG', 'EQUILIBRIUM')}</span>
          <div className="lab-metric-val mono">{entropyPct}%</div>
        </div>
      </div>
    </div>
  );
}
