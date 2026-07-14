"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { BRAND } from "@/lib/constants";
import { isValidEmail } from "@/lib/utils";

type FormState = {
  name: string;
  company: string;
  email: string;
  message: string;
  agreed: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: "",
  company: "",
  email: "",
  message: "",
  agreed: false,
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) nextErrors.name = "이름을 입력해 주세요.";
    if (!form.email.trim()) {
      nextErrors.email = "이메일을 입력해 주세요.";
    } else if (!isValidEmail(form.email)) {
      nextErrors.email = "올바른 이메일 형식을 입력해 주세요.";
    }
    if (!form.message.trim()) nextErrors.message = "문의 내용을 입력해 주세요.";
    if (!form.agreed) nextErrors.agreed = "개인정보 수집에 동의해 주세요.";

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError("");

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setSubmitError(result.message ?? "문의 전송에 실패했습니다.");
        return;
      }

      setSubmitted(true);
      setForm(initialForm);
      setErrors({});
    } catch {
      setSubmitError("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError("");
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-warm-white px-6 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 h-px w-16 bg-gold" aria-hidden="true" />

        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              label="Contact"
              title="문의하기"
              subtitle="LUMÉRA와 함께할 파트너, 유통, OEM/ODM 문의를 환영합니다."
            />

            <div className="mt-10 space-y-4 text-sm text-olive">
              <p>
                <span className="block text-xs tracking-wider text-black uppercase">
                  Company
                </span>
                {BRAND.company}
              </p>
              <p>
                <span className="block text-xs tracking-wider text-black uppercase">
                  Address
                </span>
                {BRAND.address}
              </p>
              <p>
                <span className="block text-xs tracking-wider text-black uppercase">
                  Email
                </span>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="transition-colors hover:text-gold"
                >
                  {BRAND.email}
                </a>
              </p>
              <p>
                <span className="block text-xs tracking-wider text-black uppercase">
                  Phone
                </span>
                {BRAND.phone}
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            {submitted && (
              <div
                role="status"
                className="mb-6 border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-black"
              >
                문의가 접수되었습니다. 빠른 시일 내에 답변드리겠습니다.
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="mb-2 block text-xs tracking-wider uppercase">
                  이름
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  disabled={isSubmitting}
                  className="w-full border-b border-black/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-gold disabled:opacity-50"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="company" className="mb-2 block text-xs tracking-wider uppercase">
                  회사명
                </label>
                <input
                  id="company"
                  type="text"
                  value={form.company}
                  onChange={(e) => updateField("company", e.target.value)}
                  disabled={isSubmitting}
                  className="w-full border-b border-black/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-gold disabled:opacity-50"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-xs tracking-wider uppercase">
                  이메일
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  disabled={isSubmitting}
                  className="w-full border-b border-black/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-gold disabled:opacity-50"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-xs tracking-wider uppercase">
                  문의 내용
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  disabled={isSubmitting}
                  className="w-full resize-none border-b border-black/20 bg-transparent py-3 text-sm outline-none transition-colors focus:border-gold disabled:opacity-50"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-3 text-sm text-olive">
                  <input
                    type="checkbox"
                    checked={form.agreed}
                    onChange={(e) => updateField("agreed", e.target.checked)}
                    disabled={isSubmitting}
                    className="mt-1 accent-gold"
                  />
                  개인정보 수집 및 이용에 동의합니다.
                </label>
                {errors.agreed && (
                  <p className="mt-1 text-xs text-red-600">{errors.agreed}</p>
                )}
              </div>

              <Button
                type="submit"
                variant="ghost"
                disabled={isSubmitting}
                className="w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "전송 중..." : "문의하기"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
