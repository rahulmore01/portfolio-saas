import React, { useEffect, useState } from "react";
import { PopupButton } from "react-calendly";
import { PiCalendarDuotone } from "react-icons/pi";

export default function BookACallFromCalendly() {
  const [rootElement, setRootElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRootElement(document.body);
  }, []);

  return (
    <div className="w-full rounded-md border border-border bg-neutral-100 py-3 dark:bg-neutral-900">
      {rootElement && (
        <div className="relative flex w-full">
          <PopupButton
            url="https://calendly.com/workwithrahulpng"
            rootElement={rootElement}
            text=""
            className="flex w-full items-center justify-center px-3 text-primary-foreground hover:bg-muted sm:px-4 sm:py-2 sm:text-base"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <PiCalendarDuotone className="mr-1 h-5 w-5" />
            <span>Book call</span>
          </div>
        </div>
      )}
    </div>
  );
}
