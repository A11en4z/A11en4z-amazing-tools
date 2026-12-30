import { Button, type ButtonProps } from "@animate-ui/react/primitives/buttons/button";
import * as SwitchPrimitive from "@animate-ui/react/primitives/radix-ui/switch";
import { Check, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export interface BounceSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  id?: string;
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function BounceSwitch({
  label,
  description,
  className = "",
  id,
  ...props
}: BounceSwitchProps) {
  const autoId = useId();
  const switchId = id ?? `at-switch-${autoId}`;
  const control = (
    <SwitchPrimitive.Root
      id={switchId}
      className={["at-switch", className].filter(Boolean).join(" ")}
      {...props}
    >
      <SwitchPrimitive.Thumb className="at-switch-thumb" />
    </SwitchPrimitive.Root>
  );

  if (label === undefined && description === undefined) return control;

  return (
    <div className="at-switch-field">
      <div className="at-switch-copy">
        {label !== undefined ? (
          <label className="at-switch-label" htmlFor={switchId}>
            {label}
          </label>
        ) : null}
        {description !== undefined ? (
          <span className="at-switch-desc">{description}</span>
        ) : null}
      </div>
      {control}
    </div>
  );
}

export type AsyncButtonState = "idle" | "pending" | "done";

export interface AsyncButtonProps extends Omit<ButtonProps, "children" | "onClick" | "asChild"> {
  children: ReactNode;
  pendingText?: ReactNode;
  doneText?: ReactNode;
  onAction?: () => void | Promise<void>;
  onClick?: ButtonProps["onClick"];
  onError?: (error: unknown) => void;
  doneDuration?: number;
}

export function AsyncButton({
  children,
  pendingText = "处理中…",
  doneText = "已完成",
  onAction,
  onClick,
  onError,
  doneDuration = 1600,
  disabled,
  className = "",
  ...rest
}: AsyncButtonProps) {
  const [state, setState] = useState<AsyncButtonState>("idle");
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleClick: NonNullable<ButtonProps["onClick"]> = async (event) => {
    onClick?.(event);
    if (event.defaultPrevented || disabled || state === "pending") return;
    window.clearTimeout(timerRef.current);
    setState("pending");
    try {
      await onAction?.();
      setState("done");
      timerRef.current = window.setTimeout(() => setState("idle"), doneDuration);
    } catch (error) {
      setState("idle");
      if (onError) onError(error);
      else console.error(error);
    }
  };

  const content =
    state === "pending" ? (
      <>
        <LoaderCircle className="at-spin" size={15} aria-hidden="true" />
        {pendingText}
      </>
    ) : state === "done" ? (
      <>
        <Check size={15} aria-hidden="true" />
        {doneText}
      </>
    ) : (
      children
    );

  return (
    <Button
      type="button"
      className={["at-btn", "at-async-btn", className].filter(Boolean).join(" ")}
      disabled={disabled || state === "pending"}
      aria-busy={state === "pending"}
      data-state={state}
      onClick={handleClick}
      {...rest}
    >
      {content}
    </Button>
  );
}
