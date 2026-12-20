<template>
    <div>
        <button ref="button" class="btn btn-primary joke-btn" @click="showJoke">
            <i class="pi pi-sparkles" aria-hidden="true"></i>
            Get me a programming joke
        </button>
        <Dialog
            v-model:visible="dialogVisible"
            modal
            dismissableMask
            header="Programming joke"
            class="joke-dialog"
            :style="{ width: 'min(28rem, calc(100vw - 2rem))' }"
        >
            <div v-if="joke" class="joke-content">
                <p class="joke-setup">{{ joke.setup }}</p>
                <p class="joke-punchline">{{ joke.punchline }}</p>
            </div>
            <div v-else class="joke-content">
                <p class="joke-setup joke-loading">Loading...</p>
            </div>
            <template #footer>
                <button class="btn btn-secondary btn-sm" :disabled="!joke" @click="showJoke">
                    <i class="pi pi-refresh" aria-hidden="true"></i>
                    Another one
                </button>
            </template>
        </Dialog>
    </div>
</template>

<script>
import Dialog from 'primevue/dialog';

const EDGE = 16;

export default {
    name: 'Jokes-Page',
    components: {
        Dialog
    },
    data() {
        return {
            dialogVisible: false,
            joke: null
        };
    },
    mounted() {
        this.placeButton();
        window.addEventListener('mousemove', this.handleMouseMove);
    },
    beforeUnmount() {
        window.removeEventListener('mousemove', this.handleMouseMove);
    },
    methods: {
        async showJoke() {
            this.dialogVisible = true;
            this.joke = null;
            try {
                const response = await fetch('https://official-joke-api.appspot.com/jokes/programming/random');
                const data = await response.json();
                this.joke = data[0];
            } catch (error) {
                console.error("Error fetching joke, here's a good one:", error);
                this.joke = {
                    setup: "What did the router say to the doctor?",
                    punchline: "It hurts when IP."
                };
            }
        },
        placeButton() {
            const btn = this.$refs.button;
            const rect = btn.getBoundingClientRect();
            btn.style.left = `${Math.round((window.innerWidth - rect.width) / 2)}px`;
            btn.style.top = `${Math.round(window.innerHeight * 0.62)}px`;
        },
        handleMouseMove(e) {
            if (this.dialogVisible) return;
            const btn = this.$refs.button;
            if (!btn) return;
            const btnRect = btn.getBoundingClientRect();
            const cursorX = e.clientX;
            const cursorY = e.clientY;
            const btnCenterX = btnRect.left + btnRect.width / 2;
            const btnCenterY = btnRect.top + btnRect.height / 2;
            const dist = Math.sqrt(
                Math.pow(cursorX - btnCenterX, 2) + Math.pow(cursorY - btnCenterY, 2)
            );
            if (dist < 120) { // threshold in px
                // Keep clear of the sticky header and the viewport edges
                const header = document.querySelector('.site-header');
                const minLeft = EDGE;
                const maxLeft = window.innerWidth - btnRect.width - EDGE;
                const minTop = (header ? header.getBoundingClientRect().bottom : 0) + EDGE;
                const maxTop = window.innerHeight - btnRect.height - EDGE;
                // Generate new position within boundaries
                let newLeft = Math.floor(Math.random() * (maxLeft - minLeft) + minLeft);
                let newTop = Math.floor(Math.random() * (maxTop - minTop) + minTop);
                // Clamp values to ensure button stays in view
                newLeft = Math.max(minLeft, Math.min(newLeft, maxLeft));
                newTop = Math.max(minTop, Math.min(newTop, maxTop));
                btn.style.left = `${newLeft}px`;
                btn.style.top = `${newTop}px`;
            }
        }
    }
}
</script>

<style scoped>
.joke-btn {
    position: fixed;
    z-index: 40;
    height: 3.25rem;
    padding: 0 1.5rem;
    font-size: 1rem;
    box-shadow: 0 0 0 6px rgba(94, 234, 212, 0.12), 0 18px 40px -12px rgba(45, 212, 191, 0.55);
    user-select: none;
    transition: left 0.7s cubic-bezier(0.23, 1, 0.32, 1), top 0.7s cubic-bezier(0.23, 1, 0.32, 1),
        background 0.2s ease, transform 0.2s var(--ease);
}

.joke-btn i {
    color: #0d9488;
}

.joke-content {
    display: grid;
    gap: 0.9rem;
}

.joke-setup {
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.5;
    color: var(--text);
}

.joke-punchline {
    padding: 0.85rem 1rem;
    border: 1px solid rgba(94, 234, 212, 0.25);
    border-radius: var(--radius);
    background: var(--accent-soft);
    font-size: 1rem;
    line-height: 1.5;
    color: var(--accent);
}

.joke-loading {
    color: var(--text-muted);
}
</style>

<style>
.p-dialog.joke-dialog {
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-lg);
    background: var(--bg-raised);
    color: var(--text);
    font-family: var(--font-sans);
    box-shadow: 0 32px 64px -16px rgba(0, 0, 0, 0.7);
}

.p-dialog.joke-dialog .p-dialog-title {
    font-size: 1rem;
    font-weight: 600;
}

.p-dialog-mask:has(.joke-dialog) {
    background: rgba(0, 0, 0, 0.6);
    -webkit-backdrop-filter: blur(4px);
    backdrop-filter: blur(4px);
}
</style>
