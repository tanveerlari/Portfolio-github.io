import React, {
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
} from 'react';

/**
 * Reveal
 * Scroll-triggered entrance for a single child element.
 *
 * It clones the child (instead of adding a wrapper) so grid / flex layouts,
 * dividers and hover transforms stay exactly as authored. Once the element
 * has animated in, the motion classes are removed so the child keeps its own
 * hover / active transforms.
 */
export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 900,
  threshold = 0.12,
  rootMargin = '0px 0px -8% 0px',
  once = true,
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  // Release the reveal classes after the animation so the element's own
  // hover / active transforms can take over cleanly.
  useEffect(() => {
    if (!once || !visible) return undefined;
    const total = Math.max(0, Number(delay) || 0) + (Number(duration) || 900) + 140;
    const timer = window.setTimeout(() => setSettled(true), total);
    return () => window.clearTimeout(timer);
  }, [once, visible, delay, duration]);

  if (!isValidElement(children)) return children ?? null;

  const childStyle = children.props.style || {};
  const motionStyle = settled
    ? childStyle
    : {
        ...childStyle,
        '--reveal-delay': `${delay}ms`,
        '--reveal-duration': `${duration}ms`,
      };

  const motionClass = settled
    ? [children.props.className, className].filter(Boolean).join(' ')
    : [
        children.props.className,
        'reveal',
        `reveal--${variant}`,
        visible ? 'is-visible' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ');

  return cloneElement(children, {
    ref,
    className: motionClass,
    style: motionStyle,
  });
}
