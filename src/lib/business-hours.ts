import { WorkingHoursItem } from "./types";

export interface BusinessStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  currentDayIndex: number;
  istanbulTimeText: string;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/**
 * Computes real-time open/closed status according to Europe/Istanbul timezone.
 */
export function getIstanbulBusinessStatus(workingHours: WorkingHoursItem[]): BusinessStatus {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Istanbul",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hourStr = parts.find((p) => p.type === "hour")?.value ?? "09";
  const minuteStr = parts.find((p) => p.type === "minute")?.value ?? "00";

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const currentDayIndex = weekdayMap[weekdayStr] ?? 1;
  const currentMinutes = Number(hourStr) * 60 + Number(minuteStr);
  const istanbulTimeText = `${hourStr}:${minuteStr}`;

  const todayEntry = workingHours.find((item) => item.dayIndex === currentDayIndex);

  if (todayEntry && !todayEntry.isClosed && todayEntry.open && todayEntry.close) {
    const openMins = toMinutes(todayEntry.open);
    const closeMins = toMinutes(todayEntry.close);

    if (currentMinutes >= openMins && currentMinutes < closeMins) {
      return {
        isOpen: true,
        label: "Şu An Açık",
        detail: `${todayEntry.close}'e kadar hizmette`,
        currentDayIndex,
        istanbulTimeText,
      };
    }

    if (currentMinutes < openMins) {
      return {
        isOpen: false,
        label: "Şu An Kapalı",
        detail: `Bugün ${todayEntry.open}'de açılıyor`,
        currentDayIndex,
        istanbulTimeText,
      };
    }
  }

  // Find next open day
  for (let offset = 1; offset <= 7; offset++) {
    const checkIndex = (currentDayIndex + offset) % 7;
    const nextDay = workingHours.find((item) => item.dayIndex === checkIndex);
    if (nextDay && !nextDay.isClosed && nextDay.open) {
      const prefix = offset === 1 ? "Yarın" : nextDay.day;
      return {
        isOpen: false,
        label: "Şu An Kapalı",
        detail: `${prefix} ${nextDay.open}'de açılıyor`,
        currentDayIndex,
        istanbulTimeText,
      };
    }
  }

  return {
    isOpen: false,
    label: "Şu An Kapalı",
    detail: "Mesai saatleri dışında",
    currentDayIndex,
    istanbulTimeText,
  };
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
