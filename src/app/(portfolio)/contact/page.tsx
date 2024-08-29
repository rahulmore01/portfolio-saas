"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RiSendPlaneFill } from "react-icons/ri";
import ButtonWithLink from "@/components/common/btn-with-link";
import { SectionHeading } from "@/components/common/section-head";
import ShimmerBtnWrapper from "../_components/buttons/shimmer-btn";
import CopyEmailButton from "../_components/buttons/copy-email-btn";
import { PiCalendarDuotone, PiTwitterLogoDuotone } from "react-icons/pi";
import { LuClock } from "react-icons/lu";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { contactFormSchema } from "../_validations/validations";
import useDebounce from "@/hooks/useDebounce";

const ContactForm = () => {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      user_name: "",
      user_email: "",
      message: "",
    },
  });
  // Debounced submit handler
  const debouncedSubmit = useDebounce(
    async (values: z.infer<typeof contactFormSchema>) => {
      try {
        await emailjs.send(
          `${process.env.NEXT_PUBLIC_SERVICE_ID}`,
          `${process.env.NEXT_PUBLIC_TEMPLETE_ID}`,
          values,
          `${process.env.NEXT_PUBLIC_MY_USER_ID}`,
        );
        toast({
          title: "✅ Message sent successfully!",
          description: "I'll get back to you soon.",
          variant: "default",
        });
        form.reset();
      } catch (error) {
        console.error("Failed to send email:", error);
        toast({
          title: " 🚨 Failed to send message",
          description: "Please try again later.",
          variant: "destructive",
        });
      }
    },
    2000,
  ); // Set debounce delay to 20 sec delay or any desired value

  // Modify the original onSubmit to use the debounced version
  const onSubmit = (values: z.infer<typeof contactFormSchema>) => {
    debouncedSubmit(values); // Use debounced function
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col space-y-4">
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

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 pb-14"
          >
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="user_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Your name"
                        {...field}
                        className="border-border bg-card py-6 text-primary placeholder:font-thin placeholder:text-secondary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="user_email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Your email"
                        {...field}
                        className="border-border bg-card py-6 text-primary placeholder:font-thin placeholder:text-secondary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Your message"
                      className="w-full border-border bg-card py-6 placeholder:font-thin placeholder:text-secondary"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full gap-2 bg-primary py-3 text-sm font-normal text-white hover:bg-primary-foreground dark:text-black"
            >
              <RiSendPlaneFill className="h-5 w-5" />
              Send
            </Button>
            <div className="text-vsm flex items-center justify-center font-thin text-secondary">
              <LuClock className="mr-2 h-4 w-4" />
              <span>Around 3-5 hours to respond</span>
            </div>
            <span className="text-vsm flex items-center justify-center font-thin text-secondary">
              You can send 1 message per 5 second.
            </span>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default ContactForm;
