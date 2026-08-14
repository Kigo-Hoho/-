import { render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App.jsx";
import { portfolioContent } from "./content.js";

describe("portfolio page", () => {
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
    screen
      .getAllByRole("img")
      .filter(image => !image.closest(".accordion-gallery"))
      .forEach((image) => {
        expect(image).toHaveAttribute("loading", "lazy");
        expect(image).toHaveAttribute("decoding", "async");
      });
  });

  it("renders the projects as a non-navigating interactive gallery", () => {
    render(<App />);

    const gallery = screen.getByRole("list", { name: "绮鹃€夐」鐩氦浜掔敾寤?" });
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
