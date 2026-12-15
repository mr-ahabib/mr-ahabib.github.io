import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Reveal, Section } from "@/components/Section";
import { ProfileLinks } from "@/components/ProfileLinks";
import { EMAIL, PHONE } from "@/lib/profile";

const DETAILS = [
  { icon: <Mail size={16} />, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: <Phone size={16} />, label: "Phone", value: PHONE, href: `tel:${PHONE.replace(/[^+\d]/g, "")}` },
  { icon: <MapPin size={16} />, label: "Location", value: "Dhaka, Bangladesh" },
];

const INPUT =
  "w-full rounded-md border border-input bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15";
const LABEL = "mb-1.5 block text-sm font-medium text-foreground";

export function Contact() {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio message from ${form.name}`,
          _template: "table",
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      toast({
        title: "Message sent",
        description: "Thanks, I'll reply soon.",
      });
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast({
        title: "Message not sent",
        description: `Something went wrong. Please email me at ${EMAIL} instead.`,
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <Section
      id="contact"
      index="09"
      label="Contact"
      title="Get in touch"
      dark
      lead="Email is the fastest way to reach me. The form works too."
    >
      <div className="grid gap-12 lg:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] xl:gap-20">
        <Reveal>
          <dl className="divide-y divide-border border-y border-border">
            {DETAILS.map((d) => (
              <div key={d.label} className="flex items-center gap-4 py-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-secondary text-primary">
                  {d.icon}
                </span>
                <div className="min-w-0">
                  <dt className="eyebrow text-muted-foreground">{d.label}</dt>
                  <dd className="mt-0.5 break-words text-sm text-foreground sm:text-base">
                    {d.href ? (
                      <a href={d.href} className="transition-colors hover:text-primary">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <p className="eyebrow mt-8 text-muted-foreground">Find me on</p>
          <ProfileLinks className="mt-3" />
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={LABEL}>
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={INPUT}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className={LABEL}>
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={INPUT}
                />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="contact-message" className={LABEL}>
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${INPUT} resize-y`}
              />
            </div>
            <button type="submit" disabled={sending} className="btn btn-primary mt-6 disabled:opacity-60">
              <Send size={16} /> {sending ? "Sending…" : "Send message"}
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
