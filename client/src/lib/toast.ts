/* Design reminder: Système Signal — defer non-critical feedback delivery without changing toast copy, timing, or visual treatment. */

export const TOAST_REQUEST_EVENT = "signal:toast-request";

type ToastOptions = {
  description?: string;
  duration?: number;
};

type ToastMethod = "success" | "error";

type ToastApi = Record<ToastMethod, (message: string, options?: ToastOptions) => void>;

let sonnerPromise: Promise<typeof import("sonner")> | null = null;

const loadSonner = () => {
  sonnerPromise ??= import("sonner");
  return sonnerPromise;
};

const emitToast = (method: ToastMethod, message: string, options?: ToastOptions) => {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(TOAST_REQUEST_EVENT));
  void loadSonner().then(({ toast }) => {
    toast[method](message, options);
  });
};

export const toast: ToastApi = {
  success: (message, options) => emitToast("success", message, options),
  error: (message, options) => emitToast("error", message, options),
};
