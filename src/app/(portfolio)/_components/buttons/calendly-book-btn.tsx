import React, { useEffect, useState } from "react";
import { PopupButton } from "react-calendly";
import { PiCalendarDuotone } from "react-icons/pi";

export default function BookACallFromCalendly() {
  const [rootElement, setRootElement] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRootElement(document.body);
  }, []);

  return (
    <div className="mt-6">
      {rootElement && (
        <div className="relative flex w-full">
          <PopupButton
            url="https://calendly.com/workwithrahulpng"
            rootElement={rootElement}
            text=""
            className="flex w-full items-center justify-center rounded-md border border-border bg-neutral-100 px-3 py-2 text-primary-foreground hover:bg-muted dark:bg-neutral-900 sm:px-4 sm:py-2 sm:text-base"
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
