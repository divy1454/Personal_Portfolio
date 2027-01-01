import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

// The form is the only public way to reach me: the CV, email address and phone number are shared on request.
// Keep them out of this repository, because everything here ends up in the public build.
// The EmailJS template uses {{topic}}, {{from_name}}, {{from_email}}, {{note}} and {{sent_at}}; {{reply_to}} is there for
// the Reply-To field. {{message}} is the note with the topic on top, for a template that doesn't show {{topic}}.
const EMAILJS = {
  serviceId: 'service_3vuxmek',
  templateId: 'template_3g8768r',
  publicKey: 'Fopi7hNCDbHgcMsvE',
};
const EMPTY = { from_name: '', from_email: '', message: '', company: '' };

// The subject tells me in the inbox what kind of message it is.
const TOPICS = {
  hello: { option: 'A job or a project', label: 'Message', subject: 'New message' },
  cv: { option: 'I’d like your CV', label: 'Who are you, and what’s it for?', subject: 'CV request' },
  details: {
    option: 'I’d like your email or phone number',
    label: 'Who are you, and what’s it for?',
    subject: 'Contact details request',
  },
};

const sentAt = () =>
  `${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })} IST`;

const notes = {
  sent: 'Got it, thanks. I’ll reply by email within a day.',
  error: 'It didn’t send. Please message me on LinkedIn.',
};

const Contact = ({ topic, onTopic }) => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const { label, subject } = TOPICS[topic];

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (status === 'sent' || status === 'error') setStatus('idle');
  };

  const submit = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    // "company" is a hidden field people never see. If it is filled in, a bot sent the form: skip sending.
    if (form.company) {
      setForm(EMPTY);
      setStatus('sent');
      return;
    }

    setStatus('sending');
    const fromEmail = form.from_email.trim();
    const note = form.message.trim();
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.from_name.trim(),
          from_email: fromEmail,
          reply_to: fromEmail,
          topic: subject,
          note,
          message: topic === 'hello' ? note : `${subject}\n\n${note}`,
          sent_at: sentAt(),
        },
        { publicKey: EMAILJS.publicKey }
      );
      setForm(EMPTY);
      setStatus('sent');
    } catch (error) {
      // EmailJS explains the failure in error.text, for example an expired Gmail connection.
      console.error('EmailJS could not send the message', error);
      setStatus('error');
    }
  };

  return (
    <section className="wrap section split" id="contact">
      <h2>Contact</h2>
      <div>
        <p className="lead">
          Got a job or a project for me? Write to me here and I’ll reply within a day. You can also ask for my CV, email
          or phone number.
        </p>
        <p className="actions">
          <a className="link" href="https://github.com/divy1454" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="link" href="https://www.linkedin.com/in/divy-patel14" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>

          <form className="form" id="contact-form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="contact-topic">What’s it about?</label>
              <select id="contact-topic" value={topic} onChange={(event) => onTopic(event.target.value)}>
                {Object.entries(TOPICS).map(([key, { option }]) => (
                  <option value={key} key={key}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="from_name"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                value={form.from_name}
                onChange={update}
              />
            </div>
            <div className="field">
              <label htmlFor="contact-email">Your email</label>
              <input
                id="contact-email"
                name="from_email"
                type="email"
                autoComplete="email"
                required
                maxLength={200}
                value={form.from_email}
                onChange={update}
              />
            </div>
            <div className="field">
              <label htmlFor="contact-message">{label}</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                maxLength={5000}
                value={form.message}
                onChange={update}
              />
            </div>
            <div className="hp" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.company}
                onChange={update}
              />
            </div>
            <div className="form__foot">
              <button className="btn" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send'}
              </button>
              <p className={`form__note${status === 'error' ? ' form__note--error' : ''}`} role="status" aria-live="polite">
                {notes[status] || ''}
              </p>
            </div>
          </form>
      </div>
    </section>
  );
};

export default Contact;
