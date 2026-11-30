import { CONFIG } from './config.js';

export function createFighter(x, facingRight, color) {
  return {
    x,
    y: CONFIG.groundY - 90,
    vx: 0,
    vy: 0,
    width: 50,
    height: 90,
    health: 100,
    facing: facingRight ? 1 : -1,
    color,
    isAttacking: false,
    attackTimer: 0,
    hitstun: 0,
    score: 0,
    update(opponent, input, leftKey, rightKey, jumpKey, attackKey) {
      if (this.hitstun > 0) {
        this.hitstun--;
        this.vx = 0;
      } else {
        let moveDir = 0;
        if (input.isDown(leftKey)) moveDir = -1;
        if (input.isDown(rightKey)) moveDir = 1;
        this.vx = moveDir * 5;

        if (input.isDown(jumpKey) && this.y >= CONFIG.groundY - 90) {
          this.vy = -16;
        }

        if (input.isDown(attackKey) && !this.isAttacking) {
          this.isAttacking = true;
          this.attackTimer = 15;
        }
      }

      this.vy += CONFIG.gravity;
      this.x += this.vx;
      this.y += this.vy;

      if (this.y > CONFIG.groundY - 90) {
        this.y = CONFIG.groundY - 90;
        this.vy = 0;
      }

      if (this.x < 20) this.x = 20;
      if (this.x > CONFIG.width - 70) this.x = CONFIG.width - 70;

      if (this.isAttacking) {
        this.attackTimer--;
        if (this.attackTimer <= 0) {
          this.isAttacking = false;
        }
      }

      this.facing = opponent.x > this.x ? 1 : -1;
    }
  };
}
