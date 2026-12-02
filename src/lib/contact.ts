// used both in the form and on the server

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export interface ContactState {
  status: "idle" | "success" | "error";
  errors?: ContactErrors;
  formError?: string;
}

export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 2000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function readContactForm(formData: FormData): ContactInput {
  return {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };
}

export function validateContact({ name, email, message }: ContactInput) {
  const errors: ContactErrors = {};

  if (!name) errors.name = "Please tell me your name";
  else if (name.length > 100) errors.name = "That name is a bit too long";

  if (!EMAIL_PATTERN.test(email)) errors.email = "This doesn't look like an email";

  if (message.length < MESSAGE_MIN) errors.message = `At least ${MESSAGE_MIN} characters, please`;
  else if (message.length > MESSAGE_MAX)
    errors.message = `Please keep it under ${MESSAGE_MAX} characters`;

  return errors;
}

export function hasErrors(errors: ContactErrors) {
  return Object.keys(errors).length > 0;
}
