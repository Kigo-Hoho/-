import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

import "./AccordionGallery.css";

const AccordionGallery = ({
  items = [],
  defaultIndex = 0,
  onSelect,
  renderLabel,
  ariaLabel = "精选项目交互画廊",
  accentColor = "#ffffff",
  overlayColor = "#060010",
  textColor = "#ffffff",
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  orientation = "horizontal",
  duration = 0.6,
  ease = "power3.out",
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = "hover",
  showLabels = true,
  grayscale = true,
  className = "",
}) => {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const mediaRefs = useRef([]);
  const barRefs = useRef([]);
  const textRefs = useRef([]);
  const tlRef = useRef(null);
  const firstRunRef = useRef(true);
  const mediaSizeRef = useRef(320);
  const vertical = orientation === "vertical";
  const count = items.length;
  const initialIndex = count
    ? Math.min(Math.max(defaultIndex, 0), count - 1)
    : -1;
  const [active, setActive] = useState(initialIndex);
  const activeRef = useRef(initialIndex);
  const previousDefaultIndexRef = useRef(defaultIndex);
  const prefersReduced =
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  const select = useCallback(
    index => {
      if (index < 0 || index >= count || activeRef.current === index) return;
      activeRef.current = index;
      setActive(index);
      onSelect?.(items[index], index);
    },
    [count, items, onSelect],
  );

  useEffect(() => {
    const defaultChanged = previousDefaultIndexRef.current !== defaultIndex;
    previousDefaultIndexRef.current = defaultIndex;
    const nextActive = count
      ? defaultChanged || activeRef.current < 0
        ? Math.min(Math.max(defaultIndex, 0), count - 1)
        : Math.min(activeRef.current, count - 1)
      : -1;

    if (activeRef.current !== nextActive) {
      activeRef.current = nextActive;
      setActive(nextActive);
    }
  }, [count, defaultIndex]);

  const applyLayout = useCallback(
    animate => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9);
      const grow = count > 1 ? (ratio * (count - 1)) / (1 - ratio) : 1;
      const mediaSize = mediaSizeRef.current;
      tlRef.current?.kill();
      const animationDuration = animate && !prefersReduced ? duration : 0;
      const timeline = gsap.timeline();

      panels.forEach((panel, index) => {
        if (!panel) return;
        const isActive = index === active;
        const media = mediaRefs.current[index];
        const bar = barRefs.current[index];
        const text = textRefs.current[index];
        const rotation = isActive ? 0 : index < active ? tilt : -tilt;
        const rotationProperty = vertical ? { rotateX: -rotation } : { rotateY: rotation };

        timeline.to(
          panel,
          { flexGrow: isActive ? grow : 1, ...rotationProperty, duration: animationDuration, ease },
          0,
        );

        if (media) {
          const drift = Math.max(-1.5, Math.min(1.5, active - index));
          const shift = drift * parallax * mediaSize * 0.06;
          timeline.to(
            media,
            {
              xPercent: -50,
              yPercent: -50,
              x: vertical ? 0 : isActive ? 0 : shift,
              y: vertical ? (isActive ? 0 : shift) : 0,
              "--ag-gray": grayscale ? (isActive ? 0 : 1) : 0,
              "--ag-dim": isActive ? 0 : 0.35,
              duration: animationDuration,
              ease,
            },
            0,
          );
        }

        if (showLabels && bar && text) {
          timeline.to(
            [bar, text],
            isActive
              ? { opacity: 1, x: 0, duration: animationDuration, ease, stagger: prefersReduced ? 0 : stagger }
              : { opacity: 0, x: -14, duration: animationDuration * 0.6, ease },
            0,
          );
        }
      });

      tlRef.current = timeline;
    },
    [active, count, duration, ease, expandRatio, grayscale, parallax, prefersReduced, showLabels, stagger, tilt, vertical],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const measure = () => {
      const rect = root.getBoundingClientRect();
      const total = vertical ? rect.height : rect.width;
      const usable = Math.max(total - gap * (count - 1), 120);
      const size = Math.max(140, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22);
      mediaSizeRef.current = size;
      root.style.setProperty("--ag-media-size", `${size}px`);
      applyLayout(!firstRunRef.current);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [applyLayout, count, expandRatio, gap, vertical]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(
    () => () => {
      tlRef.current?.kill();
    },
    [],
  );

  const handleKeyDown = (index, event) => {
    if (!count) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = (index + 1) % count;
      select(nextIndex);
      panelRefs.current[nextIndex]?.focus();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex = (index - 1 + count) % count;
      select(nextIndex);
      panelRefs.current[nextIndex]?.focus();
    }
  };

  const classes = `accordion-gallery${vertical ? " accordion-gallery--vertical" : ""}${className ? ` ${className}` : ""}`;

  return (
    <div
      ref={rootRef}
      className={classes}
      style={{
        "--ag-accent": accentColor,
        "--ag-overlay": overlayColor,
        "--ag-text": textColor,
        "--ag-gap": `${gap}px`,
        "--ag-radius": `${radius}px`,
        height: vertical ? `${Math.round(height * 1.6)}px` : `${height}px`,
      }}
      role="list"
      aria-label={ariaLabel}
    >
      {items.map((item, index) => {
        const isActive = index === active;
        return (
          <div
            key={item.label ?? index}
            ref={element => (panelRefs.current[index] = element)}
            className={`ag-panel${isActive ? " ag-panel--active" : ""}`}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? "true" : undefined}
            aria-label={item.label}
            onMouseEnter={() => trigger === "hover" && select(index)}
            onFocus={() => select(index)}
            onClick={() => select(index)}
            onKeyDown={event => handleKeyDown(index, event)}
          >
            <span className="ag-panel__frame">
              <span className="ag-panel__media" ref={element => (mediaRefs.current[index] = element)}>
                <img
                  src={item.image}
                  alt={item.alt || item.label || ""}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />
              </span>
              <span className="ag-panel__overlay" aria-hidden="true" />
            </span>
            {showLabels && (
              <span className="ag-panel__label" aria-hidden="true">
                <span className="ag-panel__bar" ref={element => (barRefs.current[index] = element)} />
                <span className="ag-panel__text" ref={element => (textRefs.current[index] = element)}>
                  {renderLabel ? renderLabel(item, index) : item.label}
                </span>
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
