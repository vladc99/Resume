<template>
  <main class="page container">
    <router-link to="/projects" class="back-link">
      <i class="pi pi-arrow-left" aria-hidden="true"></i>
      All projects
    </router-link>

    <div class="game-split">
      <header class="page-head">
        <p class="eyebrow">Game</p>
        <h1 class="page-title">Wordle</h1>
        <p class="lede">Wordle with programming words. Guess the five-letter word in six tries.</p>
        <ul class="hint-list">
          <li><span class="swatch correct" aria-hidden="true"></span>Right letter, right spot</li>
          <li><span class="swatch present" aria-hidden="true"></span>Right letter, wrong spot</li>
          <li><span class="swatch absent" aria-hidden="true"></span>Not in the word</li>
        </ul>
      </header>

      <section class="wordle panel" aria-label="Wordle board">
        <transition name="toast">
          <p v-if="message && !gameWon && !gameLost" class="toast" role="status">{{ message }}</p>
        </transition>

        <div class="board">
          <div
            v-for="(row, rIdx) in rows"
            :key="rIdx"
            class="row"
            :class="{ shake: rIdx === shakeRow }"
          >
            <div
              v-for="(cell, cIdx) in row"
              :key="cIdx"
              class="cell"
              :class="[cell.state, { filled: cell.letter }]"
              :style="{ '--i': cIdx }"
            >
              {{ cell.letter }}
            </div>
          </div>
        </div>

        <div v-if="gameWon || gameLost" class="result" :class="{ win: gameWon, lose: gameLost }" role="status">
          <p>{{ message }}</p>
          <button class="btn btn-primary btn-sm" @click="resetGame">
            <i class="pi pi-refresh" aria-hidden="true"></i>
            Play again
          </button>
        </div>

        <div v-else class="keyboard" @mousedown.prevent>
          <div class="kb-row">
            <button v-for="k in keysRow1" :key="k" class="key" :class="keyState[k]" @click="pressKey(k)">{{ k }}</button>
          </div>
          <div class="kb-row">
            <button v-for="k in keysRow2" :key="k" class="key" :class="keyState[k]" @click="pressKey(k)">{{ k }}</button>
          </div>
          <div class="kb-row">
            <button class="key wide" @click="submitGuess">Enter</button>
            <button v-for="k in keysRow3" :key="k" class="key" :class="keyState[k]" @click="pressKey(k)">{{ k }}</button>
            <button class="key wide" @click="backspace" aria-label="Delete">
              <i class="pi pi-delete-left" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<script>
const WORDS = [
  // five-letter programming words/terms
  "array","class","const","queue","stack","scope","regex","types","logic","macro",
  "token","bytes","patch","cache","input","debug","delta","float","tuple","guard",
  "mouse","click","draws","linux","shell","swift","scala","macro","bytes","hooks",
  "async","await","yield","trait","error","throw","catch","raise","print","clone",
  "merge","field","value","index","event","state","route","guard","proxy","scope",
  "npmjs","union","infer","super","import","yield","break","while","times","param"
].filter(w => w.length === 5);

function chooseTarget() {
  const idx = Math.floor(Math.random() * WORDS.length);
  return WORDS[idx].toUpperCase();
}

export default {
  name: "Wordle-Page",
  data() {
    return {
      rows: Array.from({ length: 6 }, () => Array.from({ length: 5 }, () => ({ letter: "", state: "" }))),
      currentRow: 0,
      currentCol: 0,
      target: chooseTarget(),
      message: "",
      gameWon: false,
      gameLost: false,
      shakeRow: -1,
      keyState: {}, // letter -> 'correct' | 'present' | 'absent'
      keysRow1: ["Q","W","E","R","T","Y","U","I","O","P"],
      keysRow2: ["A","S","D","F","G","H","J","K","L"],
      keysRow3: ["Z","X","C","V","B","N","M"],
    };
  },
  mounted() {
    window.addEventListener('keydown', this.onKey);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKey);
    clearTimeout(this.shakeTimer);
  },
  methods: {
    resetGame() {
      this.rows = Array.from({ length: 6 }, () => Array.from({ length: 5 }, () => ({ letter: "", state: "" })));
      this.currentRow = 0;
      this.currentCol = 0;
      this.target = chooseTarget();
      this.message = "";
      this.gameWon = false;
      this.gameLost = false;
      this.keyState = {};
    },
    onKey(e) {
      if (this.gameWon || this.gameLost) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toUpperCase();
      if (/^[A-Z]$/.test(k) && k.length === 1) return this.pressKey(k);
      if (e.key === 'Backspace') return this.backspace();
      if (e.key === 'Enter') return this.submitGuess();
    },
    pressKey(k) {
      if (this.gameWon || this.gameLost) return;
      if (this.currentCol >= 5) return;
      this.rows[this.currentRow][this.currentCol].letter = k;
      this.currentCol += 1;
    },
    backspace() {
      if (this.gameWon || this.gameLost) return;
      if (this.currentCol === 0) return;
      this.currentCol -= 1;
      this.rows[this.currentRow][this.currentCol].letter = "";
    },
    submitGuess() {
      if (this.gameWon || this.gameLost) return;
      if (this.currentCol < 5) {
        this.flashMessage("Not enough letters");
        return;
      }
      const guess = this.rows[this.currentRow].map(c => c.letter).join("");
      if (!WORDS.includes(guess.toLowerCase())) {
        this.flashMessage("Not in word list");
        return;
      }
      this.scoreGuess(guess);
    },
    scoreGuess(guess) {
      const target = this.target;
      const resultStates = Array(5).fill("absent");
      const targetCounts = {};
      for (let i = 0; i < 5; i++) {
        const t = target[i];
        targetCounts[t] = (targetCounts[t] || 0) + 1;
      }
      // First pass: correct positions
      for (let i = 0; i < 5; i++) {
        if (guess[i] === target[i]) {
          resultStates[i] = "correct";
          targetCounts[guess[i]] -= 1;
        }
      }
      // Second pass: present letters
      for (let i = 0; i < 5; i++) {
        if (resultStates[i] === "correct") continue;
        const g = guess[i];
        if (targetCounts[g] > 0) {
          resultStates[i] = "present";
          targetCounts[g] -= 1;
        }
      }
      // Apply to board and keyboard
      for (let i = 0; i < 5; i++) {
        this.rows[this.currentRow][i].state = resultStates[i];
        const letter = guess[i];
        const existing = this.keyState[letter];
        const priority = { absent: 0, present: 1, correct: 2 };
        if (!existing || priority[resultStates[i]] > priority[existing]) {
          this.keyState[letter] = resultStates[i];
        }
      }

      if (guess === target) {
        this.gameWon = true;
        this.message = `You got it! (${target})`;
        return;
      }

      if (this.currentRow === 5) {
        this.gameLost = true;
        this.message = `Out of tries! It was ${target}`;
        return;
      }

      this.currentRow += 1;
      this.currentCol = 0;
    },
    flashMessage(text) {
      this.message = text;
      this.shakeRow = this.currentRow;
      clearTimeout(this.shakeTimer);
      this.shakeTimer = setTimeout(() => {
        this.shakeRow = -1;
      }, 400);
      setTimeout(() => {
        if (!this.gameWon && !this.gameLost && this.message === text) this.message = "";
      }, 1200);
    },
  }
};
</script>

<style scoped>
.wordle {
  position: relative;
  width: 420px;
  padding: 1.5rem;
}

.toast {
  position: absolute;
  top: -1.1rem;
  left: 50%;
  z-index: 2;
  transform: translateX(-50%);
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  background: var(--text);
  color: var(--bg);
  font-size: 0.8125rem;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.25s var(--ease);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 6px);
}

.board {
  display: grid;
  gap: 0.4rem;
  width: 100%;
  max-width: 320px;
  margin: 0 auto;
}

.row {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.4rem;
}

.row.shake {
  animation: shake 0.4s ease;
}

.cell {
  --tile: transparent;
  --tile-border: rgba(255, 255, 255, 0.12);
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border: 2px solid var(--tile-border);
  border-radius: 10px;
  background: var(--tile);
  font-size: 1.6rem;
  font-weight: 600;
  line-height: 1;
  text-transform: uppercase;
  user-select: none;
}

.cell.filled {
  --tile-border: rgba(255, 255, 255, 0.38);
  animation: pop 0.12s ease;
}

.cell.correct,
.cell.present,
.cell.absent {
  background: var(--fill);
  border-color: var(--fill);
  animation: flip 0.55s ease both;
  animation-delay: calc(var(--i) * 0.11s);
}

.cell.correct,
.swatch.correct {
  --fill: #16a34a;
}

.cell.present,
.swatch.present {
  --fill: #ca8a04;
}

.cell.absent,
.swatch.absent {
  --fill: #3f3f46;
}

.swatch {
  width: 1.1rem;
  height: 1.1rem;
  border-radius: 5px;
  background: var(--fill);
}

@keyframes pop {
  50% {
    transform: scale(1.08);
  }
}

@keyframes flip {
  0% {
    transform: rotateX(0);
    background: var(--tile);
    border-color: var(--tile-border);
  }
  49% {
    transform: rotateX(90deg);
    background: var(--tile);
    border-color: var(--tile-border);
  }
  50% {
    transform: rotateX(90deg);
    background: var(--fill);
    border-color: var(--fill);
  }
  100% {
    transform: rotateX(0);
    background: var(--fill);
    border-color: var(--fill);
  }
}

@keyframes shake {
  20%,
  60% {
    transform: translateX(-6px);
  }
  40%,
  80% {
    transform: translateX(6px);
  }
}

.keyboard {
  display: grid;
  gap: 0.4rem;
  margin-top: 1.5rem;
}

.kb-row {
  display: flex;
  justify-content: center;
  gap: 0.35rem;
}

.key {
  flex: 1 1 0;
  max-width: 2.6rem;
  height: 3.25rem;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: #27272a;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.1s ease;
}

.key:hover {
  background: #3f3f46;
}

.key:active {
  transform: scale(0.95);
}

.key.wide {
  flex-grow: 1.6;
  max-width: 4.2rem;
  font-size: 0.75rem;
}

.key.correct {
  background: #16a34a;
}

.key.present {
  background: #ca8a04;
}

.key.absent {
  background: #18181b;
  color: var(--text-subtle);
}

.result {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
  margin-top: 1.5rem;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface-strong);
  text-align: center;
}

.result p {
  font-weight: 600;
}

.result.win p {
  color: #4ade80;
}

.result.lose p {
  color: #fb7185;
}

@media (max-width: 900px) {
  .wordle {
    width: 100%;
    max-width: 460px;
  }
}

@media (max-width: 640px) {
  .wordle {
    max-width: none;
    padding: 1rem 0.6rem 0.75rem;
  }

  .board {
    max-width: 262px;
  }

  .cell {
    font-size: 1.35rem;
    border-radius: 8px;
  }

  .keyboard {
    margin-top: 1rem;
  }

  .kb-row {
    gap: 0.3rem;
  }

  .key {
    height: 3rem;
  }
}
</style>
