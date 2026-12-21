import { AlertCircle, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { siteConfig } from '../content/portfolio';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const { profile, contactSection } = siteConfig;
  const defaultTopic = contactSection.topics[0] ?? 'Consulta general';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(defaultTopic);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Ingresa tu nombre (al menos 2 caracteres).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (message.trim().length < 15) {
      nextErrors.message = 'Cuéntame brevemente en qué podemos colaborar (mínimo 15 caracteres).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const firstName = profile.name.split(' ')[0] || profile.name;
  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    `[Portafolio] ${topic} — ${name || 'Contacto'}`
  )}&body=${encodeURIComponent(
    `Hola ${firstName},\n\n${message}\n\nSaludos,\n${name}\n${email}`
  )}`;

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic(defaultTopic);
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contacto" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-blue-700">{contactSection.eyebrow}</p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl text-balance">
                {contactSection.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {contactSection.description}
              </p>

              <div className="mt-8 space-y-5 border-t border-slate-200 pt-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">{contactSection.emailLabel}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
                    >
                      <Mail className="h-4 w-4 text-blue-700" aria-hidden="true" />
                      {profile.email}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                          {contactSection.copiedEmailLabel}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          {contactSection.copyEmailLabel}
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {contactSection.availabilityLabel}
                  </p>
                  <p className="mt-1 text-sm text-slate-700">
                    {profile.location} · {profile.availability}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">{contactSection.socialLabel}</p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-3">
                    {profile.socialLinks.map((social) => {
                      const lowerLabel = social.label.toLowerCase();
                      const SocialIcon = lowerLabel.includes('github')
                        ? Github
                        : lowerLabel.includes('linkedin')
                          ? Linkedin
                          : null;

                      return (
                        <a
                          key={social.label}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-800 transition-colors duration-150 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                        >
                          {SocialIcon && <SocialIcon className="h-4 w-4 shrink-0" aria-hidden="true" />}
                          <span>{social.label}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-slate-400 transition-colors duration-150 group-hover:text-blue-700"
                            aria-hidden="true"
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col justify-center py-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-700 text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-5 text-2xl font-semibold text-slate-900">
                  {contactSection.confirmation.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                  Gracias, <span className="font-medium text-slate-900">{name}</span>. Tu consulta
                  sobre <span className="font-medium text-slate-900">{topic}</span> está validada y
                  lista. Puedes abrirla directamente en tu cliente de correo o escribir a{' '}
                  {profile.email}.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0"
                  >
                    {contactSection.confirmation.openMailLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0"
                  >
                    {contactSection.confirmation.resetLabel}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800"
                    >
                      {contactSection.formLabels.name}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={contactSection.formLabels.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800"
                    >
                      {contactSection.formLabels.email}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder={contactSection.formLabels.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800">
                    {contactSection.formLabels.topic}
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  >
                    {contactSection.topics.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800"
                  >
                    {contactSection.formLabels.message}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder={contactSection.formLabels.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-500">{contactSection.responseSlaText}</p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {contactSection.submitLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
