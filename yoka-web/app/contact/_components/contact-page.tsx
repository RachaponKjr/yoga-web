"use client";
import { Button } from "@/components/ui/button";
import Input from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Icon } from "@iconify/react";
import leafRight from "@/assets/images/leaf-right.png";
import Image from "next/image";
import { toast } from "sonner";

const ContactPage = () => {
  return (
    <div className="min-h-screen w-full bg-[#f8f7f3] flex items-center justify-center py-12 md:py-20 px-5 sm:px-7">
      {/* Container Layout: Mobile=Column, Desktop=Row (ขนานกัน) */}
      <div className="w-full max-w-[1240px] flex flex-col lg:flex-row bg-[#fffefa] rounded-lg border border-[#dedfd4] overflow-hidden relative">
        {/* --- Left Side: Info --- */}
        {/* เปลี่ยนจาก basis-2xl เป็น w-full lg:w-5/12 เพื่อให้สัดส่วนขนานกันพอดีบนจอใหญ่ */}
        <div className="w-full lg:w-6/12 bg-[#303a2b] p-6 sm:p-12 flex flex-col gap-8 z-10 relative">
          <div className="flex flex-col items-start gap-4">
            <p className="text-[9px] tracking-[0.24em] text-[#bdc9a5]">
              LET’S CONNECT
            </p>
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl font-serif font-normal tracking-[-0.025em] text-[#fffdf2] leading-tight">
                Get in touch with us
              </h1>
              <p className="pt-4 text-sm text-[#c4cbb9] font-normal leading-[1.9]">
                Whether you&apos;re interested in yoga classes, private
                sessions, or just want to say hello, we&apos;d love to hear from
                you.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {/* Phone */}
            <div className="flex flex-row gap-5 items-start">
              <div className="w-10 h-10 rounded-full border border-[#68765a] flex justify-center items-center shrink-0">
                <Icon icon="mdi:phone" className="text-[#bdc9a5] w-4 h-4" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-normal text-[#f4f3e8]">
                  Call Us (09:00 - 21:00)
                </h3>
                <p className="text-sm font-normal text-[#c4cbb9] leading-7">
                  <a
                    href="tel:+66611754399"
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    +66 61 175 4399
                  </a>
                  {/* <br />
                  <a
                    href="tel:+66994494951"
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    +66 99 449 4951
                  </a> */}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-row gap-5 items-start">
              <div className="w-10 h-10 rounded-full border border-[#68765a] flex justify-center items-center shrink-0">
                <Icon icon="mdi:email" className="text-[#bdc9a5] w-4 h-4" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-normal text-[#f4f3e8]">Email Us</h3>
                <p className="text-sm font-normal text-[#c4cbb9] break-all">
                  <a
                    href="mailto:Yogabyniti@gmail.com"
                    className="hover:text-white hover:underline underline-offset-4"
                  >
                    Yogabyniti@gmail.com
                  </a>
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex flex-row gap-5 items-start">
              <div className="w-10 h-10 rounded-full border border-[#68765a] flex justify-center items-center shrink-0">
                <Icon
                  icon="mdi:map-marker"
                  className="text-[#bdc9a5] w-4 h-4"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-xs font-normal text-[#f4f3e8]">Visit Us</h3>
                <p className="text-sm font-normal text-[#c4cbb9] leading-7">
                  86 Moo 1, Soi Naka - Nai Ra, Rawai
                  <br />
                  Mueang Phuket 83130
                </p>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="relative w-full h-48 rounded-sm overflow-hidden border border-[#68765a] mt-auto">
            <iframe
              title="Yoga By Niti studio location in Rawai, Phuket"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4169.304858048394!2d98.3200239!3d7.7772387999999975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3050292de3a967d3%3A0x4915e36eaa268f2!2sKa-Yee%20Village%20Rawai%20Phuket!5e1!3m2!1sth!2sth!4v1796097043843!5m2!1sth!2sth"
              width="600"
              height="450"
              style={{ border: "0" }}
              loading="lazy"
              className="w-full h-full saturate-50 hover:saturate-100 transition-[filter]"
            ></iframe>
          </div>
        </div>

        {/* --- Right Side: Form --- */}
        <div className="w-full lg:w-6/12 bg-[#fffefa] flex items-center relative p-6 sm:p-12">
          <Image
            src={leafRight}
            alt=""
            className="absolute bottom-0 right-0 z-0 opacity-[0.08] pointer-events-none hidden xl:block"
            width={500}
            height={500}
          />

          <div className="max-w-xl mx-auto w-full z-10">
            <div className="mb-10 flex flex-col gap-3 text-center md:text-left">
              <p className="text-[9px] tracking-[0.22em] text-[#737b62]">
                WE’RE HERE TO HELP
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#30372c] tracking-[-0.025em]">
                Send a Message
              </h2>
              <p className="text-[#73766b] text-sm leading-relaxed">
                Feel free to ask about our schedules or pricing.
              </p>
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                const name = String(formData.get("senderName") || "").trim();
                const email = String(formData.get("senderEmail") || "").trim();
                const subject = String(formData.get("subject") || "").trim();
                const message = String(formData.get("message") || "").trim();

                if (!name || !email || !subject || !message) {
                  toast.error("Please fill in all required fields.");
                  return;
                }

                const body = `Name: ${name}\r\nEmail: ${email}\r\n\r\n${message.replace(/\r?\n/g, "\r\n")}`;
                window.location.href = `mailto:yogabyniti@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="senderName"
                    className="text-xs font-medium text-[#58634a]"
                  >
                    Your Name
                  </label>
                  <Input
                    type="text"
                    id="senderName"
                    maxLength={100}
                    required
                    autoComplete="name"
                    name="senderName"
                    placeholder="John Doe"
                    className="h-12 rounded-sm! border! border-[#d5dcc7] bg-[#fafbf6]! px-4 text-sm focus:border-[#788461] focus:ring-2 focus:ring-[#788461]/15 shadow-none"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="senderEmail"
                    className="text-xs font-medium text-[#58634a]"
                  >
                    Email Address
                  </label>
                  <Input
                    type="email"
                    id="senderEmail"
                    maxLength={254}
                    required
                    autoComplete="email"
                    name="senderEmail"
                    placeholder="john@example.com"
                    className="h-12 rounded-sm! border! border-[#d5dcc7] bg-[#fafbf6]! px-4 text-sm focus:border-[#788461] focus:ring-2 focus:ring-[#788461]/15 shadow-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="subject"
                  className="text-xs font-medium text-[#58634a]"
                >
                  Subject
                </label>
                <Input
                  type="text"
                  id="subject"
                  maxLength={200}
                  required
                  name="subject"
                  placeholder="Class Inquiry / Private Session"
                  className="h-12 rounded-sm! border! border-[#d5dcc7] bg-[#fafbf6]! px-4 text-sm focus:border-[#788461] focus:ring-2 focus:ring-[#788461]/15 shadow-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-xs font-medium text-[#58634a]"
                >
                  Message
                </label>
                <Textarea
                  id="message"
                  maxLength={5000}
                  required
                  name="message"
                  placeholder="How can we help you today?"
                  className="min-h-[160px] rounded-sm border border-[#d5dcc7] bg-[#fafbf6] p-4 text-sm focus-visible:border-[#788461] focus-visible:ring-[#788461]/20 shadow-none resize-y"
                />
              </div>

              <ContactSubmitButton />
              <p className="text-xs leading-relaxed text-[#73766b]">
                Opens your email app with your message ready to send. Please
                press Send there. If nothing opens, email us at{" "}
                <a
                  href="mailto:Yogabyniti@gmail.com"
                  className="underline underline-offset-4"
                >
                  Yogabyniti@gmail.com
                </a>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

function ContactSubmitButton() {
  return (
    <Button
      type="submit"
      className="mt-2 h-12 w-full rounded-sm bg-[#48533b] text-sm font-normal text-[#fffef5] shadow-none hover:bg-[#303c26]"
    >
      Open Email App
      <Icon icon="ph:arrow-up-right" className="ml-2 size-4" />
    </Button>
  );
}

export default ContactPage;
