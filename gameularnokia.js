// Improved Snake Game Nokia Style (OOP + Better Visuals + FIXED PAUSE)

class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.grid = 25;
    this.speed = 120;

    this.snake = new Snake(this.grid);
    this.food = new Food(this.grid, canvas.width, canvas.height);
    this.paused = false;

    this.score = 0;
    this.high = Number(localStorage.getItem('highscore_nokia')) || 0;

    this.listenControls();
    this.loop = null;
    this.start();
  }

  start() {
    if (this.loop) clearInterval(this.loop);
    this.loop = setInterval(() => this.update(), this.speed);
  }

  update() {
    if (this.paused) return;

    this.snake.move();

    if (this.snake.eats(this.food)) {
      this.food.respawn();
      this.snake.grow();
      this.score++;
      document.getElementById("score").textContent = this.score;

      if (this.score > this.high) {
        this.high = this.score;
        localStorage.setItem('highscore_nokia', this.high);
        document.getElementById("high").textContent = this.high;
      }
    }

    if (this.snake.hitsWall(this.canvas) || this.snake.hitsSelf()) {
      alert("Game Over Silahkan Main Lagi");
      this.reset();
      return;
    }

    this.draw();
  }

  drawBackground() {
    const ctx = this.ctx;
    ctx.fillStyle = "#0b210f";
    ctx.fillRect(0,0,this.canvas.width,this.canvas.height);

    ctx.strokeStyle = "#13361f";
    for (let x=0; x<this.canvas.width; x+=this.grid) {
      for (let y=0; y<this.canvas.height; y+=this.grid) {
        ctx.strokeRect(x,y,this.grid,this.grid);
      }
    }
  }

  draw() {
    this.drawBackground();
    this.food.draw(this.ctx);
    this.snake.draw(this.ctx);
  }

  listenControls() {
    document.addEventListener("keydown", (e) => {
      if (e.key === "p" || e.key === "P" || e.key === " ") {
        this.paused = !this.paused;
        return;
      }

      const d = this.snake.dir;
      if (e.key === "ArrowUp" && d.y === 0) this.snake.setDir(0,-1);
      if (e.key === "ArrowDown" && d.y === 0) this.snake.setDir(0,1);
      if (e.key === "ArrowLeft" && d.x === 0) this.snake.setDir(-1,0);
      if (e.key === "ArrowRight" && d.x === 0) this.snake.setDir(1,0);
    });

    document.getElementById("restart").onclick = () => this.reset();
    document.getElementById("speedRange").oninput = (e) => {
      this.speed = 200 - e.target.value * 15;
      this.start();
    };
  }

  reset() {
    this.score = 0;
    document.getElementById("score").textContent = 0;

    this.snake = new Snake(this.grid);
    this.food.respawn();
  }
}

class Snake {
  constructor(grid) {
    this.grid = grid;
    this.body = [{ x: 10, y: 10 }];
    this.dir = { x: 1, y: 0 };
    this.growing = false;
  }

  setDir(x, y) {
    this.dir = { x, y };
  }

  move() {
    const head = {
      x: this.body[0].x + this.dir.x,
      y: this.body[0].y + this.dir.y
    };

    this.body.unshift(head);
    if (!this.growing) this.body.pop();
    this.growing = false;
  }

  grow() {
    this.growing = true;
  }

  eats(food) {
    return this.body[0].x === food.x && this.body[0].y === food.y;
  }

  hitsWall(canvas) {
    const h = this.body[0];
    return (
      h.x < 0 ||
      h.y < 0 ||
      h.x >= canvas.width / this.grid ||
      h.y >= canvas.height / this.grid
    );
  }

  hitsSelf() {
    const [head, ...tail] = this.body;
    return tail.some((p) => p.x === head.x && p.y === head.y);
  }

  draw(ctx) {
    this.body.forEach((p, i) => {
      ctx.fillStyle = i === 0 ? "#9bff8a" : "#56d44c";
      ctx.fillRect(p.x * this.grid, p.y * this.grid, this.grid - 1, this.grid - 1);
    });
  }
}

class Food {
  constructor(grid, w, h) {
    this.grid = grid;
    this.w = w;
    this.h = h;
    this.respawn();
  }

  respawn() {
    this.x = Math.floor(Math.random() * (this.w / this.grid));
    this.y = Math.floor(Math.random() * (this.h / this.grid));
  }

  draw(ctx) {
    ctx.fillStyle = "#ff4d4d";
    ctx.beginPath();
    ctx.arc(
      this.x * this.grid + this.grid / 2,
      this.y * this.grid + this.grid / 2,
      this.grid / 2.5,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
}

const canvas = document.getElementById("game");
new Game(canvas);