import { useState } from "react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { DateCalendar } from "../components";

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(() => new Date());

  return (
    <div className="demo-calendar">
      <DateCalendar mode="single" selected={date} onSelect={setDate} />
      <div className="demo-calendar-side">
        <span className="number-label">已选日期</span>
        <p className="demo-calendar-value">
          {date ? format(date, "yyyy 年 M 月 d 日 · EEEE", { locale: zhCN }) : "尚未选择日期"}
        </p>
        <div className="demo-row">
          <button type="button" className="at-btn at-btn--sm at-btn--primary" onClick={() => setDate(new Date())}>
            今天
          </button>
          <button type="button" className="at-btn at-btn--sm" onClick={() => setDate(undefined)}>
            清除
          </button>
        </div>
        <p className="demo-caption">
          周一作为每周第一天，固定六行高度，切换月份时不会跳动。
        </p>
      </div>
    </div>
  );
}
