import { DayPicker, type DayPickerProps } from "react-day-picker";
import { zhCN } from "date-fns/locale";
import "react-day-picker/style.css";

export function DateCalendar({
  locale = zhCN,
  weekStartsOn = 1,
  showOutsideDays = true,
  fixedWeeks = true,
  className,
  ...props
}: DayPickerProps) {
  return (
    <DayPicker
      locale={locale}
      weekStartsOn={weekStartsOn}
      showOutsideDays={showOutsideDays}
      fixedWeeks={fixedWeeks}
      className={["at-calendar", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
