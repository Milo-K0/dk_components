import { createApp } from "vue";
import App from "./App.vue";
import DkUI from "@dk_components/components";

const app = createApp(App);
app.use(DkUI);
app.mount("#app");
