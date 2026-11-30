import { CONFIG } from './config.js';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');

  return function render(p1, p2, timer, state, koWinner) {
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);

    // Ground
    ctx.fillStyle = '#374151';
    ctx.fillRect(0, CONFIG.groundY, CONFIG.width, CONFIG.height - CONFIG.groundY);

    // Fighter 1
    ctx.fillStyle = p1.color;
    ctx.fillRect(p1.x, p1.y, p1.width, p1.height);
    if (p1.isAttacking) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(p1.x + (p1.facing > 0 ? p1.width : -30), p1.y + 30, 30, 20);
    }

    // Fighter 2
    ctx.fillStyle = p2.color;
    ctx.fillRect(p2.x, p2.y, p2.width, p2.height);
    if (p2.isAttacking) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(p2.x + (p2.facing > 0 ? p2.width : -30), p2.y + 30, 30, 20);
    }

    // HUD: Health bars & Timer
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(50, 30, 350, 24);
    ctx.fillRect(CONFIG.width - 400, 30, 350, 24);

    ctx.fillStyle = p1.color;
    ctx.fillRect(52, 32, (p1.health / 100) * 346, 20);

    ctx.fillStyle = p2.color;
    ctx.fillRect(CONFIG.width - 398, 32, (p2.health / 100) * 346, 20);

    ctx.fillStyle = '#f3f4f6';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(Math.ceil(timer), CONFIG.width / 2, 50);

    if (state === 'over') {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(0, 0, CONFIG.width, CONFIG.height);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 48px sans-serif';
      ctx.fillText(koWinner ? `${koWinner} WINS` : 'DRAW', CONFIG.width / 2, CONFIG.height / 2 - 20);
      ctx.font = '24px sans-serif';
      ctx.fillText('Press R to Restart', CONFIG.width / 2, CONFIG.height / 2 + 30);
    }
  };
}
