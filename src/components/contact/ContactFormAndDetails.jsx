import { useState } from 'react';
import {
  CONTACT_FORM_DATA,
  FOUNDATION_SIDEBAR_DATA,
} from '../../data/contactData';

const INITIAL_CONTACT_FORM = {
  fullName: '',
  email: '',
  phone: '',
  topic: CONTACT_FORM_DATA.topicOptions[0],
  message: '',
};

export function ContactFormAndDetails() {
  const [formState, setFormState] = useState(INITIAL_CONTACT_FORM);
  const [status, setStatus] = useState(null);

  const handleChange = (field) => (event) => {
    setFormState((prev) => ({ ...prev, [field]: event.target.value }));
    if (status) setStatus(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (
      !formState.fullName.trim() ||
      !formState.email.trim() ||
      !formState.message.trim()
    ) {
      setStatus({
        type: 'error',
        message: 'Please enter your name, email address, and message.',
      });
      return;
    }

    setStatus({
      type: 'success',
      message: `Thank you, ${formState.fullName.trim()}. Your message regarding "${formState.topic}" has been recorded.`,
    });
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
      <form
        aria-label="Contact form"
        onSubmit={handleSubmit}
        noValidate
        className="card-pad-md"
        style={{
          flex: '3 1 520px',
          minWidth: 0,
          background: '#ffffff',
          border: '1px solid #d9d6ca',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <h2 className="h2" style={{ fontSize: '32px' }}>
          {CONTACT_FORM_DATA.heading}
        </h2>

        <div className="fl">
          <label htmlFor="c1">Full name</label>
          <input
            id="c1"
            type="text"
            value={formState.fullName}
            onChange={handleChange('fullName')}
          />
        </div>

        <div className="fl">
          <label htmlFor="c2">Email address</label>
          <input
            id="c2"
            type="email"
            value={formState.email}
            onChange={handleChange('email')}
          />
        </div>

        <div className="fl">
          <label htmlFor="c3">Mobile or WhatsApp number</label>
          <input
            id="c3"
            type="tel"
            value={formState.phone}
            onChange={handleChange('phone')}
          />
        </div>

        <div className="fl">
          <label htmlFor="c4">Topic</label>
          <select
            id="c4"
            value={formState.topic}
            onChange={handleChange('topic')}
          >
            {CONTACT_FORM_DATA.topicOptions.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div className="fl">
          <label htmlFor="c5">Your message</label>
          <textarea
            id="c5"
            rows={4}
            value={formState.message}
            onChange={handleChange('message')}
          />
        </div>

        <button
          type="submit"
          className="btn bp"
          style={{ border: 0, cursor: 'pointer', alignSelf: 'flex-start' }}
        >
          Send message
        </button>

        {status && (
          <p
            className="cap"
            role="status"
            style={{
              margin: 0,
              padding: '10px 14px',
              background: status.type === 'success' ? '#f6f2dc' : '#fff3cd',
              borderLeft: `4px solid ${
                status.type === 'success' ? '#007a00' : '#e9a800'
              }`,
              color: '#1c2a20',
            }}
          >
            {status.message}
          </p>
        )}
      </form>

      <div
        className="chamfer-lg card-pad-md"
        style={{
          flex: '2 1 320px',
          minWidth: 0,
          background: '#0c4a21',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
        }}
      >
        <div className="eb" style={{ color: '#e9a800' }}>
          {FOUNDATION_SIDEBAR_DATA.eyebrow}
        </div>

        <div>
          <div className="eb" style={{ color: '#c9d48c', fontSize: '14px' }}>
            Email
          </div>
          <a
            href={`mailto:${FOUNDATION_SIDEBAR_DATA.email}`}
            style={{ color: '#ffffff' }}
          >
            {FOUNDATION_SIDEBAR_DATA.email}
          </a>
        </div>

        <div>
          <div className="eb" style={{ color: '#c9d48c', fontSize: '14px' }}>
            Phone
          </div>
          <div>{FOUNDATION_SIDEBAR_DATA.phone}</div>
        </div>

        <div>
          <div className="eb" style={{ color: '#c9d48c', fontSize: '14px' }}>
            Office
          </div>
          <div style={{ color: '#c9d48c', fontStyle: 'italic' }}>
            {FOUNDATION_SIDEBAR_DATA.office}
          </div>
        </div>

        <div>
          <div className="eb" style={{ color: '#c9d48c', fontSize: '14px' }}>
            Event venue
          </div>
          <div style={{ color: '#c9d48c', fontStyle: 'italic' }}>
            {FOUNDATION_SIDEBAR_DATA.venue}
          </div>
        </div>
      </div>
    </div>
  );
}
