import { createApp } from "vue";
import App from "./App.vue";
import Aura from "@primeuix/themes/aura";
import PrimeVue from "primevue/config";
import "primeicons/primeicons.css";
import "./assets/background.css";
import "./assets/theme.css";
import router from "./routes/router";

const app = createApp(App);

app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: ".app-dark",
        },
    },
});

app.use(router);
app.mount("#app");
