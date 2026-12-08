const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidEmail = (value: string) => EMAIL_RE.test(value.trim());

export type ContactValues = {
  name: string;
  email: string;
  company: string;
  service: string;
  subject: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export function validateContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!v.name.trim()) errors.name = "Please enter your full name.";
  else if (v.name.trim().length < 2) errors.name = "Your name should be at least 2 characters.";

  if (!v.email.trim()) errors.email = "Please enter your email address.";
  else if (!isValidEmail(v.email)) errors.email = "Please enter a valid email address, e.g. name@company.com.";

  if (v.company.trim().length > 120) errors.company = "Company name should be under 120 characters.";

  if (!v.service) errors.service = "Please choose the service you’re interested in.";

  if (!v.subject.trim()) errors.subject = "Please add a short subject.";
  else if (v.subject.trim().length < 3) errors.subject = "The subject should be at least 3 characters.";

  if (!v.message.trim()) errors.message = "Please tell us a little about your enquiry.";
  else if (v.message.trim().length < 20)
    errors.message = `Please add a little more detail (at least 20 characters — ${v.message.trim().length} so far).`;
  else if (v.message.length > 3000) errors.message = "Please keep your message under 3,000 characters.";

  return errors;
}
