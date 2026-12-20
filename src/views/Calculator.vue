<template>
  <main class="page container">
    <router-link to="/projects" class="back-link">
      <i class="pi pi-arrow-left" aria-hidden="true"></i>
      All projects
    </router-link>

    <div class="game-split">
      <header class="page-head">
        <p class="eyebrow">Experiment</p>
        <h1 class="page-title">Working calculator</h1>
        <p class="lede">In case your calculator doesn't work.</p>
        <ul class="hint-list">
          <li><kbd>0</kbd>–<kbd>9</kbd> Numbers</li>
          <li><kbd>+</kbd><kbd>-</kbd><kbd>*</kbd><kbd>/</kbd> Operators</li>
          <li><kbd>Enter</kbd> Calculate</li>
          <li><kbd>Backspace</kbd> Delete, <kbd>C</kbd> Clear</li>
        </ul>
      </header>

      <div class="calculator panel">
        <div class="display" @dblclick="clearAll" title="Double-click to clear">
          <div class="expression">{{ displayExpression }}</div>
          <div class="result" aria-live="polite">{{ displayResult }}</div>
        </div>
        <div class="keys">
          <button class="key fn" @click="clearAll">AC</button>
          <button class="key fn" @click="deleteLast" aria-label="Delete">
            <i class="pi pi-delete-left" aria-hidden="true"></i>
          </button>
          <button class="key op" @click="pressOp('/')" aria-label="Divide">÷</button>
          <button class="key op" @click="pressOp('*')" aria-label="Multiply">×</button>

          <button class="key" @click="pressDigit('7')">7</button>
          <button class="key" @click="pressDigit('8')">8</button>
          <button class="key" @click="pressDigit('9')">9</button>
          <button class="key op" @click="pressOp('-')" aria-label="Subtract">−</button>

          <button class="key" @click="pressDigit('4')">4</button>
          <button class="key" @click="pressDigit('5')">5</button>
          <button class="key" @click="pressDigit('6')">6</button>
          <button class="key op" @click="pressOp('+')" aria-label="Add">+</button>

          <button class="key" @click="pressDigit('1')">1</button>
          <button class="key" @click="pressDigit('2')">2</button>
          <button class="key" @click="pressDigit('3')">3</button>
          <button class="key equals" @click="calculate" aria-label="Equals">=</button>

          <button class="key span-2" @click="pressDigit('0')">0</button>
          <button class="key" @click="pressDecimal">.</button>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  name: "Calculator-Page",
  data() {
    return {
      expression: "",
      result: "0",
      justCalculated: false,
    };
  },
  computed: {
    displayExpression() {
      return (this.expression || "0")
        .replace(/\*/g, " × ")
        .replace(/\//g, " ÷ ")
        .replace(/\+/g, " + ")
        .replace(/(\d|\.)-/g, "$1 − ");
    },
    displayResult() {
      return this.result;
    }
  },
  mounted() {
    window.addEventListener('keydown', this.onKeydown);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKeydown);
  },
  methods: {
    onKeydown(e) {
      const key = e.key;
      if (/^[0-9]$/.test(key)) return this.pressDigit(key);
      if (["+","-","*","/"].includes(key)) return this.pressOp(key);
      if (key === ".") return this.pressDecimal();
      if (key === "Enter" || key === "=") return this.calculate();
      if (key === "Backspace") return this.deleteLast();
      if (key.toLowerCase() === "c") return this.clearAll();
    },
    clearAll() {
      this.expression = "";
      this.result = "0";
      this.justCalculated = false;
    },
    deleteLast() {
      if (this.justCalculated) {
        this.clearAll();
        return;
      }
      this.expression = this.expression.slice(0, -1);
    },
    pressDigit(d) {
      if (this.justCalculated) {
        this.expression = "";
        this.justCalculated = false;
      }
      // Avoid leading zeros like 00
      if (/(^|[^0-9])0$/.test(this.expression)) {
        this.expression = this.expression.slice(0, -1) + d;
      } else {
        this.expression += d;
      }
    },
    pressOp(op) {
      if (!this.expression) return;
      this.justCalculated = false;
      // Replace trailing operator
      if (/[+\-*/]$/.test(this.expression)) {
        this.expression = this.expression.slice(0, -1) + op;
      } else {
        this.expression += op;
      }
    },
    pressDecimal() {
      if (this.justCalculated) {
        this.expression = "";
        this.justCalculated = false;
      }
      // Disallow multiple decimals within the current number segment
      const parts = this.expression.split(/[+\-*/]/);
      const current = parts[parts.length - 1] || "";
      if (current.includes(".")) return;
      if (!current) {
        this.expression += "0.";
      } else {
        this.expression += ".";
      }
    },
    sanitize(expr) {
      // Only allow digits, operators, dot, spaces
      return /^[0-9+\-*/.\s]+$/.test(expr) ? expr : "0";
    },
    calculate() {
      if (!this.expression) return;
      const safe = this.sanitize(this.expression);
      // Avoid trailing operator
      const cleaned = safe.replace(/[+\-*/.]+$/, "");
      try {
        // eslint-disable-next-line no-new-func
        const value = Function(`"use strict"; return (${cleaned || 0})`)();
        const normalized = Number.isFinite(value) ? value : 0;
        this.result = String(normalized);
        this.expression = String(normalized);
        this.justCalculated = true;
      } catch (e) {
        this.result = "Error";
        this.justCalculated = true;
      }
    }
  }
};
</script>

<style scoped>
.calculator {
  width: 360px;
  overflow: hidden;
}

.display {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 9rem;
  padding: 1.5rem 1.5rem 1.25rem;
  text-align: right;
  border-bottom: 1px solid var(--border);
  background:
    radial-gradient(120% 100% at 100% 0%, rgba(45, 212, 191, 0.1), transparent 60%),
    var(--surface-strong);
  user-select: none;
}

.expression {
  min-height: 1.4em;
  font-family: var(--font-mono);
  font-size: 0.95rem;
  color: var(--text-subtle);
  overflow-wrap: anywhere;
}

.result {
  margin-top: 0.35rem;
  font-size: 3rem;
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 4rem;
  gap: 0.6rem;
  padding: 1rem;
}

.key {
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: #1c1c1f;
  font-size: 1.25rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
}

.key:hover {
  background: #27272a;
  border-color: var(--border-strong);
}

.key:active {
  transform: scale(0.97);
}

.key i {
  font-size: 1.05rem;
}

.key.fn {
  background: transparent;
  color: var(--text-muted);
  font-size: 1rem;
}

.key.fn:hover {
  color: var(--text);
  background: var(--surface-hover);
}

.key.op {
  background: var(--accent-soft);
  border-color: rgba(94, 234, 212, 0.18);
  color: var(--accent);
  font-size: 1.45rem;
}

.key.op:hover {
  background: rgba(45, 212, 191, 0.2);
}

.key.equals {
  grid-row: span 2;
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-ink);
  font-size: 1.6rem;
}

.key.equals:hover {
  background: #99f6e4;
}

.span-2 {
  grid-column: span 2;
}

@media (max-width: 900px) {
  .calculator {
    width: 100%;
    max-width: 380px;
  }
}

@media (max-width: 640px) {
  .calculator {
    max-width: none;
  }

  .display {
    min-height: 7.5rem;
  }

  .result {
    font-size: 2.5rem;
  }
}
</style>