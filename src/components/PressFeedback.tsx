"use client";

import { useEffect } from "react";

const pressable = "a[href], button, summary";
const minimumPress = 90;

export default function PressFeedback() {
  useEffect(() => {
    const presses = new Map<HTMLElement, { started: number; timer?: ReturnType<typeof setTimeout> }>();
    let pointer: HTMLElement | undefined;

    function target(event: Event) {
      if (!(event.target instanceof Element)) return;
      return event.target.closest<HTMLElement>(pressable) ?? undefined;
    }

    // Port of the better-design kit's delegated press and release behavior.
    function press(element: HTMLElement, x?: number, y?: number) {
      if (element.matches(":disabled, [aria-disabled=true]")) return;
      clearTimeout(presses.get(element)?.timer);
      const { width, height, left, top } = element.getBoundingClientRect();
      if (!width || !height) return;
      element.style.setProperty("--press-scale", String(Math.max(.92, Math.min(.985, 1 - 8 / (width + height)))));
      element.style.setProperty("--press-x", x === undefined ? "50%" : `${(x - left) / width * 100}%`);
      element.style.setProperty("--press-y", y === undefined ? "50%" : `${(y - top) / height * 100}%`);
      element.dataset.pressed = "";
      presses.set(element, { started: performance.now() });
    }

    function release(element?: HTMLElement) {
      const state = element && presses.get(element);
      if (!element || !state) return;
      clearTimeout(state.timer);
      state.timer = setTimeout(() => {
        delete element.dataset.pressed;
        presses.delete(element);
      }, Math.max(0, minimumPress - (performance.now() - state.started)));
    }

    function down(event: PointerEvent) {
      if (!event.isPrimary || event.button !== 0) return;
      pointer = target(event);
      if (pointer) press(pointer, event.clientX, event.clientY);
    }

    function up() {
      release(pointer);
      pointer = undefined;
    }

    function key(event: KeyboardEvent) {
      if (event.repeat || !["Enter", " "].includes(event.key)) return;
      const element = target(event);
      if (!element || (event.key === " " && element.tagName === "A")) return;
      if (event.type === "keydown") press(element);
      else release(element);
    }

    function blur(event: FocusEvent) {
      release(target(event));
    }

    document.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("blur", up);
    document.addEventListener("keydown", key);
    document.addEventListener("keyup", key);
    document.addEventListener("focusout", blur);
    return () => {
      document.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("blur", up);
      document.removeEventListener("keydown", key);
      document.removeEventListener("keyup", key);
      document.removeEventListener("focusout", blur);
      for (const [element, state] of presses) {
        clearTimeout(state.timer);
        delete element.dataset.pressed;
      }
    };
  }, []);

  return null;
}
