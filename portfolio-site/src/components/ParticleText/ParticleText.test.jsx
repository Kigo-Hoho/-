import { act, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ParticleText from "./ParticleText.jsx";

const makeContext = () => ({
  setTransform: vi.fn(),
  clearRect: vi.fn(),
  fillRect: vi.fn(),
  fillText: vi.fn(),
  getImageData: vi.fn(() => ({ data: new Uint8ClampedArray(400 * 200 * 4) })),
  measureText: vi.fn(value => ({ width: value.length * 80 })),
  save: vi.fn(),
  restore: vi.fn(),
  beginPath: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
});

describe("ParticleText", () => {
  beforeEach(() => {
    const rect = {
      width: 800,
      height: 360,
      top: 0,
      left: 0,
      right: 800,
      bottom: 360,
      x: 0,
      y: 0,
      toJSON() {},
    };
    vi.spyOn(HTMLCanvasElement.prototype, "getBoundingClientRect").mockReturnValue(rect);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(rect);
  });

  afterEach(() => vi.restoreAllMocks());

  it("samples every supplied display line into one canvas", async () => {
    const context = makeContext();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context);

    const { container } = render(
      <ParticleText text={["塑造视觉，", "也塑造感知。"]} />,
    );

    await waitFor(() => {
      expect(context.fillText).toHaveBeenCalledWith("塑造视觉，", expect.any(Number), expect.any(Number));
      expect(context.fillText).toHaveBeenCalledWith("也塑造感知。", expect.any(Number), expect.any(Number));
    });
    expect(container.querySelectorAll("canvas")).toHaveLength(1);
  });

  it("announces readiness once after a usable canvas is sampled", async () => {
    const context = makeContext();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context);
    const onReady = vi.fn();

    render(<ParticleText text={["A", "B"]} onReady={onReady} />);

    await waitFor(() => expect(onReady).toHaveBeenCalledTimes(1));
    await act(async () => window.dispatchEvent(new Event("resize")));
    expect(onReady).toHaveBeenCalledTimes(1);
  });

  it("does not report readiness when Canvas 2D is unavailable", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const onReady = vi.fn();

    render(<ParticleText text={["A", "B"]} onReady={onReady} />);

    await act(async () => Promise.resolve());
    expect(onReady).not.toHaveBeenCalled();
  });
});
