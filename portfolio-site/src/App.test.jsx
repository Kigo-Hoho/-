import { render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "./App.jsx";
import { portfolioContent } from "./content.js";

const makeCanvasContext = () => ({
  setTransform: vi.fn(),
  clearRect: vi.fn(),
  fillRect: vi.fn(),
  fillText: vi.fn(),
  getImageData: vi.fn(() => ({ data: new Uint8ClampedArray(800 * 360 * 4) })),
  measureText: vi.fn((value) => ({ width: value.length * 80 })),
  beginPath: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
});

describe("portfolio page", () => {
  afterEach(() => vi.restoreAllMocks());

  it("exposes the full single-page information architecture", () => {
    render(<App />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "塑造视觉，也塑造感知",
    );

    ["关于", "精选项目", "个人优势", "联系"].forEach((name) => {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    });
  });

  it("links every navigation item to a page section", () => {
    render(<App />);
    const navigation = screen.getByRole("navigation", { name: "主导航" });

    expect(within(navigation).getByRole("link", { name: "关于" })).toHaveAttribute(
      "href",
      "#about",
    );
    expect(within(navigation).getByRole("link", { name: "项目" })).toHaveAttribute(
      "href",
      "#work",
    );
    expect(
      within(navigation).getByRole("link", { name: "优势" }),
    ).toHaveAttribute("href", "#capabilities");
    expect(within(navigation).getByRole("link", { name: "联系" })).toHaveAttribute(
      "href",
      "#contact",
    );
  });

  it("renders replaceable hero, about, and contact copy from portfolio content", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      portfolioContent.hero.titleLines.join(""),
    );
    expect(
      screen.getByRole("link", { name: portfolioContent.hero.cta.label }),
    ).toHaveAttribute("href", portfolioContent.hero.cta.href);
    expect(
      screen.getByText(
        portfolioContent.about.intro.replace("{name}", portfolioContent.identity.name),
      ),
    ).toBeInTheDocument();
    expect(screen.getByAltText(portfolioContent.about.portrait.alt)).toBeInTheDocument();
    expect(portfolioContent.about.portrait.image).toBe(
      "/assets/profile-portrait-2.webp",
    );
    expect(screen.getByAltText(portfolioContent.about.portrait.alt)).toHaveAttribute(
      "src",
      portfolioContent.about.portrait.image,
    );
    expect(
      screen.getByRole("heading", { name: portfolioContent.contact.heading }),
    ).toBeInTheDocument();
    expect(screen.getByText(portfolioContent.contact.statement)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: portfolioContent.contact.cta.label }),
    ).toHaveAttribute("href", portfolioContent.identity.emailHref);
    expect(
      screen.getAllByText(portfolioContent.contact.details.emailLabel),
    ).not.toHaveLength(0);
    expect(screen.getByText(portfolioContent.contact.details.status)).toBeInTheDocument();
  });

  it("keeps one accessible headline while rendering one decorative particle stage", () => {
    const { container } = render(<App />);
    const heading = screen.getByRole("heading", {
      level: 1,
      name: portfolioContent.hero.titleLines.join(""),
    });
    const stage = container.querySelector(".hero__particle-stage");

    expect(heading).toHaveTextContent(portfolioContent.hero.titleLines.join(""));
    expect(stage).toHaveAttribute("aria-hidden", "true");
    expect(stage.querySelectorAll("canvas")).toHaveLength(1);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("uses the approved mount-triggered Particle Text configuration", () => {
    const { container } = render(<App />);
    const particleText = container.querySelector(".hero__particle-stage .particle-text");

    expect(particleText).toHaveAttribute(
      "aria-label",
      portfolioContent.hero.titleLines.join(""),
    );
    expect(container.querySelector(".hero__particle-stage")).toHaveAttribute(
      "data-trigger",
      "mount",
    );
  });

  it("reveals the particle stage after a usable Canvas sample", async () => {
    const context = makeCanvasContext();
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
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(rect);

    const { container } = render(<App />);

    await waitFor(() => {
      expect(container.querySelector(".hero__headline")).toHaveClass(
        "hero__headline--particle-ready",
      );
    });
  });

  it("keeps the visible headline when Canvas 2D is unavailable", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

    const { container } = render(<App />);

    expect(container.querySelector(".hero__headline")).not.toHaveClass(
      "hero__headline--particle-ready",
    );
  });

  it("does not overlay a second label on the supplied portrait", () => {
    const { container } = render(<App />);

    expect(container.querySelector(".about__portrait figcaption")).not.toBeInTheDocument();
  });

  it("uses WebP display images with below-fold loading hints", () => {
    render(<App />);

    expect(screen.getByAltText(portfolioContent.projects[0].alt)).toHaveAttribute(
      "src",
      portfolioContent.projects[0].displayImage,
    );
    screen.getAllByRole("img").forEach((image) => {
      expect(image).toHaveAttribute("loading", "lazy");
      expect(image).toHaveAttribute("decoding", "async");
    });
  });

  it("renders the projects as a non-navigating interactive gallery", () => {
    render(<App />);

    const gallery = screen.getByRole("list", { name: "精选项目交互画廊" });
    const panels = within(gallery).getAllByRole("listitem");
    expect(panels).toHaveLength(portfolioContent.projects.length);
    expect(panels[1]).toHaveAttribute("aria-current", "true");
    expect(within(gallery).queryByRole("link")).not.toBeInTheDocument();

    portfolioContent.projects.forEach(project => {
      expect(within(gallery).getByText(project.index)).toBeInTheDocument();
      expect(within(gallery).getByText(project.title)).toBeInTheDocument();
      expect(within(gallery).getByText(project.chineseTitle)).toBeInTheDocument();
      expect(within(gallery).getByText(project.category)).toBeInTheDocument();
      expect(within(gallery).getByAltText(project.alt)).toHaveAttribute(
        "src",
        project.displayImage,
      );
    });

    expect(screen.getAllByRole("article", { name: /能力/ })).toHaveLength(4);
  });

  it("provides a working email contact action", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: portfolioContent.contact.cta.label })).toHaveAttribute(
      "href",
      portfolioContent.identity.emailHref,
    );
  });

  it("reveals all progressive content when IntersectionObserver is unavailable", async () => {
    const originalObserver = window.IntersectionObserver;
    window.IntersectionObserver = undefined;

    const { container } = render(<App />);

    await waitFor(() => {
      const revealElements = [...container.querySelectorAll("[data-reveal]")];
      expect(revealElements.length).toBeGreaterThan(0);
      revealElements.forEach((element) =>
        expect(element).toHaveClass("is-visible"),
      );
    });

    window.IntersectionObserver = originalObserver;
  });
});
