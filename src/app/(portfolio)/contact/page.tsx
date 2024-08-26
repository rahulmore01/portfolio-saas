import React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RiSendPlaneFill } from "react-icons/ri";
import ButtonWithLink from "@/components/common/btn-with-link";
import { SectionHeading } from "@/components/common/section-head";
import ShimmerBtnWrapper from "../_components/buttons/shimmer-btn";
import CopyEmailButton from "../_components/buttons/copy-email-btn";
import { PiCalendarDuotone, PiTwitterLogoDuotone } from "react-icons/pi";
import { LuClock } from "react-icons/lu";

const ContactForm = () => {
  return (
    <div className="mx-auto mt-8 flex w-full max-w-xl flex-col space-y-4">
      <ShimmerBtnWrapper />
      <SectionHeading
        title="Get in touch with me"
        description="Let's talk about working together."
      />
      <div className="mt-4 space-y-4">
        <div className="flex space-x-4">
          <ButtonWithLink
            btnText="Book call"
            href="/book-call"
            icon={<PiCalendarDuotone className="mr-1 h-5 w-5" />}
            className="w-full rounded-md border border-border bg-neutral-100 px-3 py-2 text-primary-foreground hover:bg-muted dark:bg-neutral-900 sm:px-4 sm:py-2 sm:text-base"
          />

          {/* Hide by default and show when screen width is greater than 400px */}
          <div className="vs:block hidden">
            <CopyEmailButton className="xsm:text-base rounded-md border border-border bg-neutral-100 px-4 py-2 text-primary-foreground hover:bg-muted dark:bg-neutral-900 md:!px-8" />
          </div>

          <ButtonWithLink
            btnText="DM me"
            href={`${process.env.NEXT_PUBLIC_ADMIN_TWITTER}`}
            icon={<PiTwitterLogoDuotone className="mr-1 h-5 w-5" />}
            newTab={true}
            className="w-full rounded-md border border-border bg-neutral-100 px-3 py-2 text-primary-foreground hover:bg-muted dark:bg-neutral-900 sm:px-4 sm:py-2 sm:text-base"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="h-[1px] w-full bg-muted"></span>
          <h6>or</h6>
          <span className="h-[1px] w-full bg-muted"></span>
        </div>

        <form className="pb-14">
          <div className="mb-4 grid grid-cols-2 gap-4 *:border-border *:bg-card *:py-6 *:text-primary *:placeholder:font-thin *:placeholder:text-secondary">
            <Input placeholder="Your name" />
            <Input placeholder="Your email" />
          </div>
          <Textarea
            placeholder="Your message"
            className="mb-4 w-full border-border bg-card py-6 placeholder:font-thin placeholder:text-secondary"
            rows={4}
          />
          <ButtonWithLink
            href={""}
            newTab={true}
            icon={<RiSendPlaneFill className="h-5 w-5" />}
            btnText="Send"
            className="mx-auto my-4 w-full gap-2 bg-primary py-3 text-sm font-normal text-white hover:bg-primary-foreground dark:text-black"
          />
          <div className="text-vsm flex items-center justify-center font-thin text-secondary">
            <LuClock className="mr-2 h-4 w-4" />
            <span>Around 3-5 hours to respond</span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
