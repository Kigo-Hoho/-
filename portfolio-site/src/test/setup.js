import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => cleanup());

class ResizeObserverMock {
  observe() {}
  disconnect() {}
}

Object.defineProperty(window, "ResizeObserver", {
  configurable: true,
  value: ResizeObserverMock,
});

Object.defineProperty(window, "matchMedia", {
  configurable: true,
  value: () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }),
});

if (!window.requestAnimationFrame) {
  let nextAnimationFrame = 0;
  window.requestAnimationFrame = () => ++nextAnimationFrame;
}

if (!window.cancelAnimationFrame) {
  window.cancelAnimationFrame = () => {};
}

if (!document.fonts?.load || !document.fonts.ready) {
  Object.defineProperty(document, "fonts", {
    configurable: true,
    value: {
      load: () => Promise.resolve([]),
      ready: Promise.resolve(),
    },
  });
}

Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
  configurable: true,
  value: () => null,
});
