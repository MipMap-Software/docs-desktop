import { onContentUpdated, type Theme } from "vitepress";
import { onUnmounted } from "vue";
import DefaultTheme from "vitepress/theme";
import "./custom.css";
import "./home.css";
import { setupWorkflow } from "./workflow";

export default {
  extends: DefaultTheme,
  setup() {
    let canvas: HTMLElement | null = null;
    let dispose: (() => void) | undefined;

    onContentUpdated(() => {
      const next = document.getElementById("wfCanvas");
      if (canvas === next) return;
      dispose?.();
      canvas = next;
      dispose = canvas ? setupWorkflow(canvas) : undefined;
    });
    onUnmounted(() => dispose?.());
  },
} satisfies Theme;
