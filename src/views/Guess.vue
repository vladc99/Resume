<template>
  <main class="page container">
    <router-link to="/projects" class="back-link">
      <i class="pi pi-arrow-left" aria-hidden="true"></i>
      All projects
    </router-link>

    <header class="page-head guess-head">
      <div>
        <p class="eyebrow">Game</p>
        <h1 class="page-title">Guess the programming language</h1>
        <p class="lede">A code snippet pops up. Guess the language.</p>
      </div>
      <div class="score" aria-live="polite">
        <span class="score-label">Score</span>
        <span class="score-value">{{ score }}<span class="score-total"> / {{ totalGuessed }}</span></span>
      </div>
    </header>

    <div class="guess-board">
      <section class="editor panel" v-if="currentSnippet" aria-label="Code snippet">
        <div class="editor-bar">
          <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="editor-file">fibonacci.???</span>
          <span class="editor-round">Round {{ round }}</span>
        </div>
        <pre class="code"><code><span v-for="(line, i) in codeLines" :key="i" class="line"><span class="ln" aria-hidden="true">{{ i + 1 }}</span>{{ line || ' ' }}</span></code></pre>
      </section>

      <div class="guess-side">
        <p class="side-label">Which language is this?</p>
        <div class="options">
          <button
            v-for="(option, i) in options"
            :key="option"
            class="option"
            :class="optionState(option)"
            :disabled="showResult"
            @click="checkAnswer(option)"
          >
            <span class="option-key" aria-hidden="true">{{ 'ABCD'[i] }}</span>
            <span class="option-name">{{ option }}</span>
            <i v-if="showResult && option === currentSnippet.language" class="pi pi-check option-icon" aria-hidden="true"></i>
            <i v-else-if="showResult && option === selectedOption" class="pi pi-times option-icon" aria-hidden="true"></i>
          </button>
        </div>

        <div class="result" v-if="showResult" role="status">
          <p :class="resultClass">{{ resultMessage }}</p>
          <button @click="nextSnippet" class="btn btn-primary">
            Next snippet
            <i class="pi pi-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  name: "GuessProgrammingLanguage",
  data() {
    return {
      codeSnippets: [
        {
          language: "JavaScript",
          code: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));`
        },
        {
          language: "Python",
          code: `def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(10))`
        },
        {
          language: "Java",
          code: `public class Fibonacci {
    public static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
    
    public static void main(String[] args) {
        System.out.println(fibonacci(10));
    }
}`
        },
        {
          language: "C++",
          code: `#include <iostream>
using namespace std;

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    cout << fibonacci(10) << endl;
    return 0;
}`
        },
        {
          language: "C#",
          code: `using System;

class Program {
    static int Fibonacci(int n) {
        if (n <= 1) return n;
        return Fibonacci(n - 1) + Fibonacci(n - 2);
    }
    
    static void Main() {
        Console.WriteLine(Fibonacci(10));
    }
}`
        },
        {
          language: "Ruby",
          code: `def fibonacci(n)
  return n if n <= 1
  fibonacci(n - 1) + fibonacci(n - 2)
end

puts fibonacci(10)`
        },
        {
          language: "Go",
          code: `package main

import "fmt"

func fibonacci(n int) int {
    if n <= 1 {
        return n
    }
    return fibonacci(n-1) + fibonacci(n-2)
}

func main() {
    fmt.Println(fibonacci(10))
}`
        },
        {
          language: "Rust",
          code: `fn fibonacci(n: u32) -> u32 {
    if n <= 1 {
        return n;
    }
    fibonacci(n - 1) + fibonacci(n - 2)
}

fn main() {
    println!("{}", fibonacci(10));
}`
        },
        {
          language: "PHP",
          code: `<?php
function fibonacci($n) {
    if ($n <= 1) return $n;
    return fibonacci($n - 1) + fibonacci($n - 2);
}

echo fibonacci(10);
?>`
        },
        {
          language: "Swift",
          code: `func fibonacci(_ n: Int) -> Int {
    if n <= 1 { return n }
    return fibonacci(n - 1) + fibonacci(n - 2)
}

print(fibonacci(10))`
        },
        {
          language: "TypeScript",
          code: `function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));`
        },
        {
          language: "Kotlin",
          code: `fun fibonacci(n: Int): Int {
    return if (n <= 1) n
    else fibonacci(n - 1) + fibonacci(n - 2)
}

fun main() {
    println(fibonacci(10))
}`
        }
      ],
      currentSnippet: null,
      options: [],
      selectedOption: null,
      showResult: false,
      resultMessage: "",
      resultClass: "",
      score: 0,
      totalGuessed: 0
    };
  },
  computed: {
    codeLines() {
      return this.currentSnippet ? this.currentSnippet.code.split("\n") : [];
    },
    round() {
      return this.showResult ? this.totalGuessed : this.totalGuessed + 1;
    },
  },
  mounted() {
    this.nextSnippet();
  },
  methods: {
    nextSnippet() {
      // Select a random snippet
      const randomIndex = Math.floor(Math.random() * this.codeSnippets.length);
      this.currentSnippet = this.codeSnippets[randomIndex];

      // Generate 4 random options including the correct one
      const allLanguages = this.codeSnippets.map(s => s.language);
      const wrongOptions = allLanguages
        .filter(lang => lang !== this.currentSnippet.language)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

      this.options = [...wrongOptions, this.currentSnippet.language]
        .sort(() => Math.random() - 0.5);

      this.selectedOption = null;
      this.showResult = false;
      this.resultMessage = "";
    },
    checkAnswer(selectedLanguage) {
      if (this.showResult) return;
      this.selectedOption = selectedLanguage;
      this.totalGuessed++;

      if (selectedLanguage === this.currentSnippet.language) {
        this.score++;
        this.resultMessage = `Correct! It's ${this.currentSnippet.language}!`;
        this.resultClass = "correct";
      } else {
        this.resultMessage = `Wrong! The correct answer is ${this.currentSnippet.language}.`;
        this.resultClass = "incorrect";
      }

      this.showResult = true;
    },
    optionState(option) {
      if (!this.showResult) return "";
      if (option === this.currentSnippet.language) return "is-correct";
      if (option === this.selectedOption) return "is-wrong";
      return "is-dimmed";
    }
  }
}
</script>

<style scoped>
.guess-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
}

.score {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  flex-shrink: 0;
  padding: 0.75rem 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg-raised);
}

.score-label {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-subtle);
}

.score-value {
  font-size: 1.75rem;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.score-total {
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-subtle);
}

.editor {
  overflow: hidden;
}

.editor-bar {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--border);
  background: var(--surface-strong);
}

.dots {
  display: inline-flex;
  gap: 0.4rem;
}

.dots i {
  width: 0.7rem;
  height: 0.7rem;
  border-radius: 50%;
  background: #3f3f46;
}

.editor-file {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.editor-round {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-subtle);
}

.code {
  margin: 0;
  padding: 1.1rem 0;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.65;
  color: #e4e4e7;
}

.line {
  display: block;
  padding-right: 1.25rem;
  white-space: pre;
}

.ln {
  display: inline-block;
  width: 3rem;
  padding-right: 1.25rem;
  text-align: right;
  color: #52525b;
  user-select: none;
}

.guess-board {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  align-items: start;
  gap: 1.25rem;
}

.side-label {
  margin-bottom: 0.75rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-subtle);
}

.options {
  display: grid;
  gap: 0.6rem;
}

.option {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg-raised);
  font-size: 1rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease, opacity 0.2s ease, transform 0.2s var(--ease);
}

.option:not(:disabled):hover {
  border-color: var(--border-strong);
  background: #151518;
  transform: translateY(-1px);
}

.option:disabled {
  cursor: default;
}

.option-key {
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  border: 1px solid var(--border-strong);
  border-radius: 7px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
}

.option-icon {
  margin-left: auto;
  font-size: 0.9rem;
}

.option.is-correct {
  border-color: rgba(74, 222, 128, 0.55);
  background: rgba(34, 197, 94, 0.1);
  color: #bbf7d0;
}

.option.is-correct .option-key,
.option.is-correct .option-icon {
  border-color: rgba(74, 222, 128, 0.55);
  color: #4ade80;
}

.option.is-wrong {
  border-color: rgba(251, 113, 133, 0.55);
  background: rgba(244, 63, 94, 0.1);
  color: #fecdd3;
}

.option.is-wrong .option-key,
.option.is-wrong .option-icon {
  border-color: rgba(251, 113, 133, 0.55);
  color: #fb7185;
}

.option.is-dimmed {
  opacity: 0.45;
}

.result {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.85rem;
  margin-top: 1rem;
  padding: 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--bg-raised);
}

.result p {
  font-weight: 600;
}

.result .correct {
  color: #4ade80;
}

.result .incorrect {
  color: #fb7185;
}

@media (max-width: 900px) {
  .guess-board {
    grid-template-columns: 1fr;
  }

  .options {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .guess-head {
    flex-direction: column;
    align-items: stretch;
    gap: 1.25rem;
  }

  .score {
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
  }

  .code {
    font-size: 0.75rem;
  }

  .ln {
    width: 2.4rem;
    padding-right: 0.9rem;
  }

  .options {
    grid-template-columns: 1fr;
  }

  .result {
    text-align: center;
  }
}
</style>
