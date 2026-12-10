import { useEffect, useRef, useState } from 'react';

/**
 * useDismiss
 * Delays the parent's onClose until an exit animation has played.
 *
 * Usage:
 *   const { closing, dismiss } = useDismiss(onClose, { active: isOpen });
 *   <div className={closing ? 'mv-modal-out' : 'mv-modal-panel'} />
 */
export default function useDismiss(
  onClose,
  { active = true, duration = 240 } = {}
) {
  const [closing, setClosing] = useState(false);
  const timer = useRef(null);
  const locked = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Reset whenever the surface re-opens.
  useEffect(() => {
    if (active) {
      locked.current = false;
      setClosing(false);
    }
  }, [active]);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    []
  );

  const dismiss = (after) => {
    if (locked.current) return;
    locked.current = true;
    setClosing(true);
    timer.current = window.setTimeout(() => {
      onCloseRef.current?.();
      if (typeof after === 'function') after();
    }, duration);
  };

  return { closing, dismiss };
}
