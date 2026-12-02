"use client";

import React, { useEffect, useState } from "react";
import { WorkingHoursItem } from "@/lib/types";
import { BusinessStatus, getIstanbulBusinessStatus } from "@/lib/business-hours";

interface LiveStatusBadgeProps {
  workingHours: WorkingHoursItem[];
  initialStatus: BusinessStatus;
}

export function LiveStatusBadge({ workingHours, initialStatus }: LiveStatusBadgeProps) {
  const [status, setStatus] = useState<BusinessStatus>(initialStatus);

  useEffect(() => {
    const refresh = () => {
      setStatus(getIstanbulBusinessStatus(workingHours));
    };
    refresh();
    const timer = setInterval(refresh, 60_000);
    return () => clearInterval(timer);
  }, [workingHours]);

  return (
    <div
      className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[#F7F4EF] border border-white/15"
      title={`İstanbul Saati: ${status.istanbulTimeText} — ${status.detail}`}
    >
      <span className="relative flex h-2 w-2">
        {status.isOpen && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#52B788] opacity-75" />
        )}
        <span
          className={`relative inline-flex rounded-full h-2 w-2 ${
            status.isOpen ? "bg-[#52B788]" : "bg-[#E07A5F]"
          }`}
        />
      </span>
      <span className="font-semibold">{status.label}</span>
      <span className="hidden sm:inline text-white/75">• {status.detail}</span>
    </div>
  );
}
