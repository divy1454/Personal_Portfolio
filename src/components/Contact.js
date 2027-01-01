import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

// The form is the only public way to reach me: the CV, email address and phone number are shared on request.
// Keep them out of this repository, because everything here ends up in the public build.
// The EmailJS template uses {{from_name}}, {{from_email}} and {{message}}; {{reply_to}} is there for the Reply-To field.
const EMAILJS = {
  serviceId: 'service_3vuxmek',
  templateId: 'template_3g8768r',
  publicKey: 'Fopi7hNCDbHgcMsvE',
};
const EMPTY = { from_name: '', from_email: '', message: '', company: '' };

// For a request, the subject line goes on top of the message so it is easy to spot in the inbox.
const TOPICS = {
  hello: { option: 'A role or a project', label: 'Message' },
  cv: { option: 'Request my CV', label: 'Who are you, and what is it for?', subject: 'CV request' },
  details: {
    option: 'Request my email or phone number',
    label: 'Who are you, and what is it for?',
    subject: 'Contact details request',
  },
};

const notes = {
  sent: 'Sent. I’ll reply by email within a day.',
  error: 'That didn’t send. Please message me on LinkedIn instead.',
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
    const message = form.message.trim();
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.from_name.trim(),
          from_email: fromEmail,
          reply_to: fromEmail,
          message: subject ? `${subject}\n\n${message}` : message,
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
    <section className="chapter" id="contact" data-chapter="contact" data-side="left">
      <div className="wrap chapter__grid">
        <div className="slot" aria-hidden="true" />
        <div className="chapter__text">
          <p className="kicker">Contact</p>
          <h2>Let’s build something</h2>
          <p>Have a role or a project in mind? Send a note with the form and I’ll reply within a day. I share my CV, email and phone number on request.</p>

          <dl className="rows">
            <div>
              <dt>On request</dt>
              <dd>
                <a className="link" href="#contact-form" onClick={() => onTopic('cv')}>
                  CV, email or phone number
                </a>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd>
                <a className="link" href="https://github.com/divy1454" target="_blank" rel="noopener noreferrer">
                  github.com/divy1454
                </a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a className="link" href="https://www.linkedin.com/in/divy-patel14" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/divy-patel14
                </a>
              </dd>
            </div>
          </dl>

          <form className="form" id="contact-form" onSubmit={submit}>
            <div className="field">
              <label htmlFor="contact-topic">What is this about?</label>
              <select id="contact-topic" value={topic} onChange={(event) => onTopic(event.target.value)}>
                {Object.entries(TOPICS).map(([key, { option }]) => (
                  <option value={key} key={key}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="contact-name">Name</label>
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
              <label htmlFor="contact-email">Email</label>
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
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              <p className={`form__note${status === 'error' ? ' form__note--error' : ''}`} role="status" aria-live="polite">
                {notes[status] || ''}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
