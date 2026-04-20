import { useCallback, useRef, useState } from 'react';

export const DRAG_CLAMP_PX = 600;
export function useDragCycle(length, setIndex, _swipeThresholdPx = 52, onSwipeCommitted) {
  const startX = useRef(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isPointerDown, setIsPointerDown] = useState(false);

  const settleOffsetToZero = useCallback(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setDragOffset(0);
      });
    });
  }, []);

  const reset = useCallback(() => {
    startX.current = null;
    setIsPointerDown(false);
    setDragOffset(0);
  }, []);

  const onPointerDown = useCallback((event) => {
    startX.current = event.clientX;
    setIsPointerDown(true);
    setDragOffset(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  }, []);

  const onPointerMove = useCallback((event) => {
    if (startX.current === null) return;
    const raw = event.clientX - startX.current;
    const clamped = Math.max(-DRAG_CLAMP_PX, Math.min(DRAG_CLAMP_PX, raw));
    setDragOffset(clamped);
  }, []);

  const applySwipe = useCallback(
    (clientX) => {
      if (startX.current === null) return;
      const delta = clientX - startX.current;
      startX.current = null;

      const dir = delta < 0 ? 'next' : 'prev';
      onSwipeCommitted?.(dir, { deltaAbs: Math.abs(delta) });
      setIndex((prev) => {
        if (delta < 0) return (prev + 1) % length;
        return (prev - 1 + length) % length;
      });
      settleOffsetToZero();
    },
    [length, setIndex, onSwipeCommitted, settleOffsetToZero],
  );

  const onPointerUp = useCallback(
    (event) => {
      setIsPointerDown(false);
      applySwipe(event.clientX);
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
      }
    },
    [applySwipe],
  );

  const onPointerCancel = useCallback(() => {
    reset();
  }, [reset]);

  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel, dragOffset, isPointerDown };
}
