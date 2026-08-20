import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import AccordionGallery from "./AccordionGallery.jsx";

const items = [
  { image: "/a.webp", alt: "A image", label: "A" },
  { image: "/b.webp", alt: "B image", label: "B" },
  { image: "/c.webp", alt: "C image", label: "C" },
];

describe("AccordionGallery", () => {
  it("starts in the middle and changes active panel without links", () => {
    const onSelect = vi.fn();
    render(
      <AccordionGallery
        items={items}
        defaultIndex={1}
        duration={0}
        onSelect={onSelect}
      />,
    );

    const gallery = screen.getByRole("list", { name: "精选项目交互画廊" });
    const panels = within(gallery).getAllByRole("listitem");
    expect(panels).toHaveLength(3);
    expect(panels[1]).toHaveAttribute("aria-current", "true");
    expect(within(gallery).queryByRole("link")).not.toBeInTheDocument();

    within(gallery).getAllByRole("img").forEach(image => {
      expect(image).toHaveAttribute("loading", "lazy");
      expect(image).toHaveAttribute("decoding", "async");
    });

    fireEvent.mouseEnter(panels[0]);
    expect(panels[0]).toHaveAttribute("aria-current", "true");
    expect(onSelect).toHaveBeenLastCalledWith(items[0], 0);

    fireEvent.keyDown(panels[0], { key: "ArrowLeft" });
    expect(panels[2]).toHaveAttribute("aria-current", "true");
    expect(onSelect).toHaveBeenLastCalledWith(items[2], 2);

    fireEvent.click(panels[2]);
    expect(panels[2]).toHaveAttribute("aria-current", "true");
    expect(window.location.hash).toBe("");
  });

  it("renders an empty list safely", () => {
    render(<AccordionGallery items={[]} duration={0} />);
    expect(
      screen.getByRole("list", { name: "精选项目交互画廊" }),
    ).toBeEmptyDOMElement();
  });

  it("moves focus so repeated arrow keys select every panel", () => {
    render(<AccordionGallery items={items} defaultIndex={1} duration={0} />);
    const panels = screen.getAllByRole("listitem");

    panels[0].focus();
    fireEvent.keyDown(document.activeElement, { key: "ArrowRight" });
    expect(panels[1]).toHaveAttribute("aria-current", "true");
    expect(document.activeElement).toBe(panels[1]);

    fireEvent.keyDown(document.activeElement, { key: "ArrowRight" });
    expect(panels[2]).toHaveAttribute("aria-current", "true");
    expect(document.activeElement).toBe(panels[2]);
  });

  it("reconciles selection when items and defaultIndex change", () => {
    const { rerender } = render(
      <AccordionGallery items={[]} defaultIndex={1} duration={0} />,
    );
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);

    rerender(<AccordionGallery items={items} defaultIndex={1} duration={0} />);
    let panels = screen.getAllByRole("listitem");
    expect(panels[1]).toHaveAttribute("aria-current", "true");

    fireEvent.mouseEnter(panels[2]);
    rerender(
      <AccordionGallery items={items.slice(0, 2)} defaultIndex={1} duration={0} />,
    );
    panels = screen.getAllByRole("listitem");
    expect(panels[1]).toHaveAttribute("aria-current", "true");

    rerender(
      <AccordionGallery items={items.slice(0, 2)} defaultIndex={0} duration={0} />,
    );
    panels = screen.getAllByRole("listitem");
    expect(panels[0]).toHaveAttribute("aria-current", "true");
  });

  it("notifies once when arrow selection also moves focus", () => {
    const onSelect = vi.fn();
    render(
      <AccordionGallery
        items={items}
        defaultIndex={1}
        duration={0}
        onSelect={onSelect}
      />,
    );
    const panels = screen.getAllByRole("listitem");

    panels[0].focus();
    onSelect.mockClear();
    fireEvent.keyDown(document.activeElement, { key: "ArrowRight" });

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(items[1], 1);
  });

  it("notifies once when a pointer gesture focuses and clicks a panel", () => {
    const onSelect = vi.fn();
    render(
      <AccordionGallery
        items={items}
        defaultIndex={1}
        duration={0}
        onSelect={onSelect}
      />,
    );
    const panels = screen.getAllByRole("listitem");

    fireEvent.focus(panels[0]);
    fireEvent.click(panels[0]);

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(items[0], 0);
  });
});
