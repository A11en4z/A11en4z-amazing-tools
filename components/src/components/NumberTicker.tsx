import NumberFlow from "@number-flow/react";
import type { Format } from "@number-flow/react";

export interface NumberTickerProps {
  value: number;
  prefix?: string;
  suffix?: string;
  format?: Format;
  locales?: Intl.LocalesArgument;
  className?: string;
}

export function NumberTicker({
  value,
  prefix,
  suffix,
  format,
  locales = "zh-CN",
  className = "",
}: NumberTickerProps) {
  return (
    <NumberFlow
      className={["at-number", className].filter(Boolean).join(" ")}
      value={value}
      prefix={prefix}
      suffix={suffix}
      format={format}
      locales={locales}
    />
  );
}
