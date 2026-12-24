import { OTPInput, REGEXP_ONLY_DIGITS, type SlotProps } from "input-otp";

export interface OtpInputProps {
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  disabled?: boolean;
  invalid?: boolean;
  pattern?: string;
  ariaLabel?: string;
  className?: string;
}

function OtpSlot({ slot, invalid }: { slot: SlotProps; invalid?: boolean }) {
  return (
    <div
      className={[
        "at-otp-slot",
        slot.isActive ? "at-otp-slot--active" : "",
        invalid ? "at-otp-slot--invalid" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-filled={slot.char ? "true" : "false"}
    >
      {slot.char ?? <span className="at-otp-placeholder" aria-hidden="true" />}
      {slot.hasFakeCaret ? <span className="at-otp-caret" aria-hidden="true" /> : null}
    </div>
  );
}

export function OtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  disabled = false,
  invalid = false,
  pattern = REGEXP_ONLY_DIGITS,
  ariaLabel = "验证码",
  className = "",
}: OtpInputProps) {
  const groupSizes = length === 6 ? [3, 3] : [length];
  const ranges: Array<{ start: number; size: number }> = [];
  let cursor = 0;
  for (const size of groupSizes) {
    ranges.push({ start: cursor, size });
    cursor += size;
  }

  return (
    <div className={["at-otp", invalid ? "at-otp--invalid" : "", className].filter(Boolean).join(" ")}>
      <OTPInput
        maxLength={length}
        value={value}
        onChange={onChange}
        onComplete={onComplete}
        disabled={disabled}
        pattern={pattern}
        inputMode="numeric"
        autoComplete="one-time-code"
        aria-label={ariaLabel}
        containerClassName="at-otp-container"
        render={({ slots }) => (
          <div className="at-otp-slots">
            {ranges.map(({ start, size }, groupIndex) => (
              <div className="at-otp-group" key={groupIndex}>
                {Array.from({ length: size }, (_, offset) => {
                  const slot = slots[start + offset];
                  return slot ? (
                    <OtpSlot key={start + offset} slot={slot} invalid={invalid} />
                  ) : null;
                })}
              </div>
            ))}
          </div>
        )}
      />
    </div>
  );
}
