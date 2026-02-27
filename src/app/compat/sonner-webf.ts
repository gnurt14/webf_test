// Lightweight toast stub for WebF/embedded environments.
// This replaces the real `sonner` library to avoid DOM/CSS issues.

type ToastOptions = {
  description?: string;
  duration?: number;
  icon?: string;
};

type ToastFn = (message: string, options?: ToastOptions) => void;

const logToast: ToastFn = (message, options) => {
  if (typeof window !== 'undefined' && (window as any).console) {
    console.log('[toast]', message, options || {});
  }
};

export const toast: ToastFn & {
  success: ToastFn;
  error: ToastFn;
  info: ToastFn;
} = Object.assign(logToast, {
  success: logToast,
  error: logToast,
  info: logToast,
});

