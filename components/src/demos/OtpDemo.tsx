import { useEffect, useRef, useState } from "react";
import { CircleCheck, RotateCcw } from "lucide-react";
import { OtpInput } from "../components";

type Status = "idle" | "checking" | "verified" | "error";

export function OtpDemo() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const verify = (value: string) => {
    window.clearTimeout(timerRef.current);
    setStatus("checking");
    timerRef.current = window.setTimeout(() => {
      setStatus(value === "123456" ? "verified" : "error");
    }, 650);
  };

  const handleChange = (value: string) => {
    window.clearTimeout(timerRef.current);
    setCode(value);
    setStatus("idle");
  };

  const reset = () => {
    window.clearTimeout(timerRef.current);
    setCode("");
    setStatus("idle");
  };

  const fill = () => {
    window.clearTimeout(timerRef.current);
    setCode("123456");
    setStatus("checking");
    timerRef.current = window.setTimeout(() => setStatus("verified"), 650);
  };

  return (
    <div className="demo-otp">
      <p className="demo-caption">
        输入 6 位数字验证码，演示口令为 <strong>123456</strong>
      </p>
      <OtpInput
        value={code}
        onChange={handleChange}
        onComplete={verify}
        invalid={status === "error"}
        disabled={status === "checking" || status === "verified"}
      />
      <div className="demo-otp-status" role="status" aria-live="polite">
        {status === "idle" ? <span>等待输入…</span> : null}
        {status === "checking" ? <span>正在校验…</span> : null}
        {status === "verified" ? (
          <span className="is-ok">
            <CircleCheck size={15} aria-hidden="true" /> 验证通过
          </span>
        ) : null}
        {status === "error" ? <span className="is-error">验证码不正确，请重新输入</span> : null}
      </div>
      <div className="demo-row demo-row--center">
        <button type="button" className="at-btn at-btn--sm at-btn--primary" onClick={fill}>
          填入 123456
        </button>
        <button type="button" className="at-btn at-btn--sm" onClick={reset}>
          <RotateCcw size={14} aria-hidden="true" />
          重置
        </button>
      </div>
    </div>
  );
}
