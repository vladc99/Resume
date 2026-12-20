<template>
  <main class="page container">
    <router-link to="/projects" class="back-link">
      <i class="pi pi-arrow-left" aria-hidden="true"></i>
      All projects
    </router-link>

    <header class="page-head">
      <p class="eyebrow">Game</p>
      <h1 class="page-title">Minesweeper</h1>
      <p class="lede">Clear every safe square without hitting a mine. Right-click a square to flag it.</p>
    </header>

    <section class="game panel" aria-label="Minesweeper">
      <div class="toolbar">
        <div class="difficulty" role="group" aria-label="Difficulty">
          <button
            v-for="diff in difficulties"
            :key="diff.name"
            class="diff-btn"
            :class="{ active: currentDifficulty === diff.name.toLowerCase() }"
            :aria-pressed="currentDifficulty === diff.name.toLowerCase()"
            @click="setDifficulty(diff)"
          >
            {{ diff.name }}
          </button>
        </div>

        <div class="readouts">
          <span class="readout" title="Mines left">
            <i class="pi pi-flag-fill" aria-hidden="true"></i>
            {{ minesRemaining }}
          </span>
          <span class="readout" title="Time">
            <i class="pi pi-clock" aria-hidden="true"></i>
            {{ formattedTime }}
          </span>
          <button class="reset-btn" :class="gameStatus" @click="resetGame" aria-label="New game" title="New game">
            <i class="pi" :class="gameStatus === 'won' ? 'pi-check' : gameStatus === 'lost' ? 'pi-times' : 'pi-refresh'"></i>
          </button>
        </div>
      </div>

      <p v-if="gameStatus === 'won' || gameStatus === 'lost'" class="status" :class="gameStatus" role="status">
        {{ gameStatus === 'won' ? 'Congratulations! You won!' : 'Game Over! Try again.' }}
      </p>

      <div class="board-container">
        <div class="board" :style="{ '--cols': cols }">
          <div
            v-for="(cell, index) in cells"
            :key="index"
            class="cell"
            :class="{
              'revealed': cell.revealed,
              'flagged': cell.flagged,
              'mine': cell.revealed && cell.isMine,
              'exploded': cell.exploded,
              [`adjacent-${cell.adjacentMines}`]: cell.revealed && !cell.isMine && cell.adjacentMines > 0
            }"
            @click="handleCellClick(index)"
            @contextmenu.prevent="handleRightClick(index)"
          >
            <span v-if="cell.revealed && !cell.isMine && cell.adjacentMines > 0" class="number">
              {{ cell.adjacentMines }}
            </span>
            <i v-if="cell.flagged" class="pi pi-flag-fill flag-icon"></i>
            <i v-if="cell.revealed && cell.isMine" class="pi pi-sun mine-icon"></i>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
const DIFFICULTIES = {
  easy: { rows: 9, cols: 9, mines: 10 },
  medium: { rows: 16, cols: 16, mines: 40 },
  hard: { rows: 16, cols: 30, mines: 99 }
};

export default {
  name: "Minesweeper-Page",
  data() {
    return {
      rows: 9,
      cols: 9,
      mines: 10,
      cells: [],
      gameStatus: 'playing', // 'playing', 'won', 'lost'
      firstClick: true,
      timer: 0,
      timerInterval: null,
      currentDifficulty: 'easy',
      difficulties: [
        { name: 'Easy', ...DIFFICULTIES.easy },
        { name: 'Medium', ...DIFFICULTIES.medium },
        { name: 'Hard', ...DIFFICULTIES.hard }
      ]
    };
  },
  computed: {
    minesRemaining() {
      const flaggedCount = this.cells.filter(c => c.flagged).length;
      return Math.max(0, this.mines - flaggedCount);
    },
    formattedTime() {
      const minutes = Math.floor(this.timer / 60);
      const seconds = this.timer % 60;
      return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
  },
  mounted() {
    this.resetGame();
  },
  beforeUnmount() {
    this.stopTimer();
  },
  methods: {
    resetGame() {
      this.stopTimer();
      this.gameStatus = 'playing';
      this.firstClick = true;
      this.timer = 0;
      this.cells = Array(this.rows * this.cols).fill(null).map(() => ({
        isMine: false,
        revealed: false,
        flagged: false,
        adjacentMines: 0,
        exploded: false
      }));
    },
    setDifficulty(diff) {
      this.currentDifficulty = diff.name.toLowerCase();
      this.rows = diff.rows;
      this.cols = diff.cols;
      this.mines = diff.mines;
      this.resetGame();
    },
    startTimer() {
      if (this.timerInterval) return;
      this.timerInterval = setInterval(() => {
        this.timer++;
      }, 1000);
    },
    stopTimer() {
      if (this.timerInterval) {
        clearInterval(this.timerInterval);
        this.timerInterval = null;
      }
    },
    placeMines(excludeIndex) {
      let placed = 0;
      while (placed < this.mines) {
        const index = Math.floor(Math.random() * this.cells.length);
        if (index !== excludeIndex && !this.cells[index].isMine) {
          this.cells[index].isMine = true;
          placed++;
        }
      }
      this.calculateAdjacentMines();
    },
    calculateAdjacentMines() {
      for (let i = 0; i < this.cells.length; i++) {
        if (this.cells[i].isMine) continue;
        let count = 0;
        const neighbors = this.getNeighbors(i);
        neighbors.forEach(nIdx => {
          if (this.cells[nIdx].isMine) count++;
        });
        this.cells[i].adjacentMines = count;
      }
    },
    getNeighbors(index) {
      const row = Math.floor(index / this.cols);
      const col = index % this.cols;
      const neighbors = [];
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = row + dr;
          const nc = col + dc;
          if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
            neighbors.push(nr * this.cols + nc);
          }
        }
      }
      return neighbors;
    },
    handleCellClick(index) {
      if (this.gameStatus !== 'playing') return;
      const cell = this.cells[index];
      if (cell.flagged || cell.revealed) return;

      if (this.firstClick) {
        this.placeMines(index);
        this.firstClick = false;
        this.startTimer();
      }

      if (cell.isMine) {
        cell.exploded = true;
        this.revealAllMines();
        this.gameStatus = 'lost';
        this.stopTimer();
        return;
      }

      this.revealCell(index);
      this.checkWin();
    },
    revealCell(index) {
      const cell = this.cells[index];
      if (cell.revealed || cell.flagged) return;
      
      cell.revealed = true;

      if (cell.adjacentMines === 0) {
        const neighbors = this.getNeighbors(index);
        neighbors.forEach(nIdx => {
          if (!this.cells[nIdx].revealed && !this.cells[nIdx].flagged) {
            this.revealCell(nIdx);
          }
        });
      }
    },
    handleRightClick(index) {
      if (this.gameStatus !== 'playing') return;
      const cell = this.cells[index];
      if (cell.revealed) return;
      cell.flagged = !cell.flagged;
      this.checkWin();
    },
    revealAllMines() {
      this.cells.forEach(cell => {
        if (cell.isMine && !cell.flagged) {
          cell.revealed = true;
        }
      });
    },
    checkWin() {
      const allNonMinesRevealed = this.cells.every(cell => 
        cell.isMine || cell.revealed
      );
      if (allNonMinesRevealed) {
        this.gameStatus = 'won';
        this.stopTimer();
      }
    }
  }
};
</script>

<style scoped>
.game {
  padding: 1.25rem;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border);
}

.difficulty {
  display: inline-flex;
  padding: 0.25rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-strong);
}

.diff-btn {
  padding: 0.45rem 1rem;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.diff-btn:hover {
  color: var(--text);
}

.diff-btn.active {
  background: var(--text);
  color: var(--bg);
}

.readouts {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.readout {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  height: 2.5rem;
  padding: 0 0.9rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-strong);
  font-family: var(--font-mono);
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
}

.readout i {
  font-size: 0.8rem;
  color: var(--text-subtle);
}

.readout .pi-flag-fill {
  color: #fb7185;
}

.reset-btn {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  background: var(--surface-strong);
  cursor: pointer;
  transition: background 0.2s ease, transform 0.3s var(--ease);
}

.reset-btn:hover {
  background: #27272a;
  transform: rotate(-30deg);
}

.reset-btn.won {
  border-color: rgba(74, 222, 128, 0.5);
  color: #4ade80;
}

.reset-btn.lost {
  border-color: rgba(251, 113, 133, 0.5);
  color: #fb7185;
}

.status {
  margin-top: 1.25rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius);
  font-size: 0.9375rem;
  font-weight: 600;
  text-align: center;
}

.status.won {
  background: rgba(34, 197, 94, 0.12);
  color: #4ade80;
}

.status.lost {
  background: rgba(244, 63, 94, 0.12);
  color: #fb7185;
}

.board-container {
  padding-top: 1.25rem;
  overflow-x: auto;
}

.board {
  --gap: 3px;
  --cell: clamp(18px, calc((min(100vw, 1080px) - 6rem) / var(--cols) - var(--gap)), 34px);
  display: grid;
  grid-template-columns: repeat(var(--cols), var(--cell));
  gap: var(--gap);
  width: max-content;
  margin-inline: auto;
}

.cell {
  display: grid;
  place-items: center;
  width: var(--cell);
  height: var(--cell);
  border-radius: calc(var(--cell) * 0.2);
  background: #27272a;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.07);
  font-size: calc(var(--cell) * 0.46);
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  user-select: none;
  transition: background 0.12s ease;
}

.cell:hover:not(.revealed) {
  background: #3f3f46;
}

.cell.revealed {
  background: #121214;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.04);
  cursor: default;
}

.cell.mine {
  background: rgba(244, 63, 94, 0.16);
}

.cell.exploded {
  background: #e11d48;
  animation: explode 0.3s;
}

@keyframes explode {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.flag-icon {
  color: #fb7185;
  font-size: calc(var(--cell) * 0.42);
}

.mine-icon {
  color: #fecdd3;
  font-size: calc(var(--cell) * 0.5);
}

.cell.adjacent-1 .number { color: #60a5fa; }
.cell.adjacent-2 .number { color: #4ade80; }
.cell.adjacent-3 .number { color: #f87171; }
.cell.adjacent-4 .number { color: #c084fc; }
.cell.adjacent-5 .number { color: #fb923c; }
.cell.adjacent-6 .number { color: #2dd4bf; }
.cell.adjacent-7 .number { color: #f472b6; }
.cell.adjacent-8 .number { color: #e4e4e7; }

@media (max-width: 640px) {
  .game {
    padding: 0.9rem;
  }

  .toolbar {
    justify-content: center;
  }

  .board {
    --gap: 2px;
    --cell: clamp(18px, calc((100vw - 4.5rem) / var(--cols) - var(--gap)), 34px);
  }
}
</style>
