import { CONFIG } from './config.js';
import { createInput } from './input.js';
import { createFighter } from './fighter.js';
import { createRenderer } from './render.js';

const canvas = document.getElementById('game');
const input = createInput();
const render = createRenderer(canvas);

let p1 = createFighter(200, true, CONFIG.p1Color);
let p2 = createFighter(700, false, CONFIG.p2Color);
let timer = CONFIG.roundTime;
let gameState = 'play';
let koWinner = '';

function resetGame() {
  p1 = createFighter(200, true, CONFIG.p1Color);
  p2 = createFighter(700, false, CONFIG.p2Color);
  timer = CONFIG.roundTime;
  gameState = 'play';
  koWinner = '';
}

function checkAttack(attacker, defender) {
  if (attacker.isAttacking) {
    const hitboxX = attacker.facing > 0 ? attacker.x + attacker.width : attacker.x - 30;
    const hitboxY = attacker.y + 30;
    if (
      hitboxX + 30 > defender.x &&
      hitboxX < defender.x + defender.width &&
      hitboxY + 20 > defender.y &&
      hitboxY < defender.y + defender.height
    ) {
      defender.health -= 1.5;
      defender.hitstun = 10;
    }
  }
}

function loop() {
  if (gameState === 'play') {
    timer -= 1 / 60;
    if (timer <= 0) {
      timer = 0;
      gameState = 'over';
      koWinner = p1.health > p2.health ? 'PLAYER 1 (BLUE)' : p2.health > p1.health ? 'PLAYER 2 (YELLOW)' : '';
    }

    p1.update(p2, input, 'KeyA', 'KeyD', 'KeyW', 'KeyS');
    p2.update(p1, input, 'KeyArrowLeft', 'KeyArrowRight', 'KeyArrowUp', 'KeyArrowDown');

    checkAttack(p1, p2);
    checkAttack(p2, p1);

    if (p1.health <= 0) {
      p1.health = 0;
      gameState = 'over';
      koWinner = 'PLAYER 2 (YELLOW)';
    } else if (p2.health <= 0) {
      p2.health = 0;
      gameState = 'over';
      koWinner = 'PLAYER 1 (BLUE)';
    }
  } else {
    if (input.isDown('KeyR')) {
      resetGame();
    }
  }

  render(p1, p2, timer, gameState, koWinner);
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
