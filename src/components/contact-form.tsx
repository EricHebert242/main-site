"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, LoaderCircle, Send } from "lucide-react";

import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createContactSchema, type ContactValues } from "@/lib/contact-schema";

// The site is static, so messages go through Web3Forms (https://web3forms.com),
// which emails them to you. Its access key is meant to be public.
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sent" | "error";

export function ContactForm() {
  const { t } = useLocale();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const schema = useMemo(() => createContactSchema(t.form.errors), [t]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });

  async function onSubmit(values: ContactValues) {
    setStatus("idle");

    if (!accessKey) {
      setErrorMessage(t.form.notSetUp);
      setStatus("error");
      return;
    }

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New message from ${values.name} via erichebert.com`,
          from_name: "erichebert.com",
          ...values,
        }),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("Request failed");

      reset();
      setStatus("sent");
    } catch {
      setErrorMessage(t.form.failed);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-3 rounded-xl border bg-card/60 p-8"
      >
        <CircleCheck className="size-6 text-primary" aria-hidden="true" />
        <p className="text-lg font-medium">{t.form.sentTitle}</p>
        <p className="text-muted-foreground">{t.form.sentBody}</p>
        <Button variant="outline" onClick={() => setStatus("idle")} className="mt-2">
          {t.form.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-xl border bg-card/60 p-6 sm:p-8"
      aria-label="Contact form"
    >
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="name">{t.form.name}</FieldLabel>
            <Input
              id="name"
              autoComplete="name"
              placeholder={t.form.namePlaceholder}
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            <FieldError errors={[errors.name]} />
          </Field>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="email">{t.form.email}</FieldLabel>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder={t.form.emailPlaceholder}
              aria-invalid={!!errors.email}
              {...register("email")}
            />
            <FieldError errors={[errors.email]} />
          </Field>
        </div>
        <Field data-invalid={!!errors.message}>
          <FieldLabel htmlFor="message">{t.form.message}</FieldLabel>
          <Textarea
            id="message"
            rows={6}
            placeholder={t.form.messagePlaceholder}
            aria-invalid={!!errors.message}
            {...register("message")}
          />
          <FieldError errors={[errors.message]} />
        </Field>

        {status === "error" ? (
          <p role="alert" className="text-sm text-destructive">
            {errorMessage}
          </p>
        ) : null}

        <div>
          <Button type="submit" size="lg" className="h-10 px-4" disabled={isSubmitting}>
            {isSubmitting ? (
              <LoaderCircle className="animate-spin" data-icon="inline-start" />
            ) : (
              <Send data-icon="inline-start" />
            )}
            {isSubmitting ? t.form.sending : t.form.send}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
