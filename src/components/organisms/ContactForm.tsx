"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { Callout } from "@/components/atoms/Callout";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { Input, Textarea } from "@/components/atoms/TextField";
import { FormField } from "@/components/molecules/FormField";
import {
  hasErrors,
  MESSAGE_MAX,
  readContactForm,
  validateContact,
  type ContactErrors,
  type ContactState,
} from "@/lib/contact";
import { sendContactMessage } from "@/server/contact/sendContactMessage";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, sendAction, isPending] = useActionState(sendContactMessage, initialState);
  const [clientErrors, setClientErrors] = useState<ContactErrors | null>(null);

  let errors: ContactErrors = {};
  if (!isPending) {
    errors = clientErrors || state.errors || {};
  }

  // not using <form action> here: React clears the form after it
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const found = validateContact(readContactForm(formData));
    if (hasErrors(found)) {
      setClientErrors(found);
      return;
    }

    setClientErrors(null);
    startTransition(() => sendAction(formData));
  };

  if (state.status === "success") {
    return (
      <Callout className="p-6">
        <p className="flex items-center gap-2 font-medium text-fg">
          <LuCheck className="size-5 text-accent" />
          Message sent
        </p>
        <p className="mt-2 text-sm text-muted">Thanks! I&apos;ll get back to you soon.</p>
      </Callout>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="name" label="Name" error={errors.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            invalid={!!errors.name}
          />
        </FormField>
        <FormField id="email" label="Email" error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            invalid={!!errors.email}
          />
        </FormField>
      </div>

      <FormField id="message" label="Message" error={errors.message}>
        <Textarea
          id="message"
          name="message"
          maxLength={MESSAGE_MAX}
          placeholder="What are you working on?"
          invalid={!!errors.message}
        />
      </FormField>

      {/* honeypot, only bots fill it */}
      <input type="text" name="website" autoComplete="off" className="hidden" />

      {state.formError && !isPending && <p className="text-sm text-danger">{state.formError}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-wait disabled:opacity-60"
      >
        {isPending ? "Sending..." : "Send message"}
        <LuArrowRight className="size-4" />
      </button>
    </form>
  );
}
