import { Toaster, toast } from "sonner";
import type { ReactNode } from "react";

export { toast };

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface ToastHostProps {
  position?: ToastPosition;
  richColors?: boolean;
  closeButton?: boolean;
  duration?: number;
}

export interface NotifyAction {
  label: string;
  onClick: () => void;
}

export interface NotifyOptions {
  description?: ReactNode;
  action?: NotifyAction;
  duration?: number;
  id?: string | number;
}

export function ToastHost({
  position = "bottom-right",
  richColors = true,
  closeButton = true,
  duration = 3200,
}: ToastHostProps) {
  return (
    <Toaster
      className="at-toaster"
      position={position}
      richColors={richColors}
      closeButton={closeButton}
      toastOptions={{ className: "at-toast", duration }}
    />
  );
}

export const notify = {
  message(text: string, options?: NotifyOptions) {
    return toast(text, options);
  },
  success(text: string, options?: NotifyOptions) {
    return toast.success(text, options);
  },
  error(text: string, options?: NotifyOptions) {
    return toast.error(text, options);
  },
  info(text: string, options?: NotifyOptions) {
    return toast.info(text, options);
  },
  warning(text: string, options?: NotifyOptions) {
    return toast.warning(text, options);
  },
  loading(text: string, options?: NotifyOptions) {
    return toast.loading(text, options);
  },
  promise<T>(
    task: Promise<T>,
    messages: {
      loading: string;
      success: string | ((value: T) => string);
      error: string | ((error: unknown) => string);
    },
  ) {
    return toast.promise(task, messages);
  },
  dismiss(id?: string | number) {
    toast.dismiss(id);
  },
};
