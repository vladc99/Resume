<template>
    <main class="page container test-page">
        <router-link to="/projects" class="back-link">
            <i class="pi pi-arrow-left" aria-hidden="true"></i>
            All projects
        </router-link>

        <header class="page-head">
            <p class="eyebrow">Experiment</p>
            <h1 class="page-title">Chase the joke?</h1>
            <p class="lede">
                Chase the button to get a joke. Get close and it runs away.
            </p>
            <p class="desktop-note">
                <i class="pi pi-info-circle" aria-hidden="true"></i>
                Only works on desktop
            </p>
        </header>

        <Jokes />
    </main>
</template>

<script>
import Jokes from '../components/Jokes.vue';

export default {
    name: 'TestPage',
    components: {
        Jokes
    }
}
</script>

<style scoped>
.test-page {
    min-height: calc(100vh - var(--header-height));
}

.desktop-note {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    margin-top: 1.25rem;
    padding: 0.4rem 0.75rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--text-subtle);
}

.desktop-note i {
    font-size: 0.75rem;
}
</style>
