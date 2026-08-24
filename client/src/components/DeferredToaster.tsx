/* Design reminder: Système Signal — preserve the existing toast surface and timing while deferring only its non-critical runtime. */

import { lazy, Suspense, useEffect, useState } from "react";
import type { ToasterProps } from "sonner";
import { TOAST_REQUEST_EVENT } from "../lib/toast";

const LazyToaster = lazy(() =>
  import("./ui/sonner").then(({ Toaster }) => ({ default: Toaster })),
);

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export default function DeferredToaster(props: ToasterProps) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const idleWindow = window as IdleWindow;
    const loadToaster = () => setShouldLoad(true);
    const handleToastRequest = () => setShouldLoad(true);
    const idleHandle = idleWindow.requestIdleCallback?.(loadToaster, { timeout: 4500 });

    window.addEventListener(TOAST_REQUEST_EVENT, handleToastRequest);

    if (idleHandle !== undefined) {
      return () => {
        idleWindow.cancelIdleCallback?.(idleHandle);
        window.removeEventListener(TOAST_REQUEST_EVENT, handleToastRequest);
      };
    }

    const timeoutHandle = window.setTimeout(loadToaster, 4500);
    return () => {
      window.clearTimeout(timeoutHandle);
      window.removeEventListener(TOAST_REQUEST_EVENT, handleToastRequest);
    };
  }, []);

  if (!shouldLoad) return null;

  return (
    <Suspense fallback={null}>
      <LazyToaster {...props} />
    </Suspense>
  );
}
