import { useState } from 'react';
import { INVITE_AND_PARTNER_FORMS_DATA } from '../../data/sponsorsData';

const INITIAL_INVITE = {
  fullName: '',
  designation: '',
  organisation: '',
  represents: INVITE_AND_PARTNER_FORMS_DATA.representationOptions[0],
  email: '',
  phone: '',
  reason: '',
};

const INITIAL_PARTNER = {
  organisation: '',
  contactPerson: '',
  email: '',
  orgType: INVITE_AND_PARTNER_FORMS_DATA.orgTypeOptions[0],
  interest: INVITE_AND_PARTNER_FORMS_DATA.interestOptions[0],
};

export function InvitationAndPartnerForms() {
  const [inviteForm, setInviteForm] = useState(INITIAL_INVITE);
  const [inviteStatus, setInviteStatus] = useState(null);

  const [partnerForm, setPartnerForm] = useState(INITIAL_PARTNER);
  const [partnerStatus, setPartnerStatus] = useState(null);

  const handleInviteChange = (field) => (event) => {
    setInviteForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (inviteStatus) setInviteStatus(null);
  };

  const handlePartnerChange = (field) => (event) => {
    setPartnerForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (partnerStatus) setPartnerStatus(null);
  };

  const handleInviteSubmit = (event) => {
    event.preventDefault();
    if (!inviteForm.fullName.trim() || !inviteForm.email.trim()) {
      setInviteStatus({
        type: 'error',
        message: 'Please enter your full name and email address before sending.',
      });
      return;
    }
    setInviteStatus({
      type: 'success',
      message: `Thank you, ${inviteForm.fullName.trim()}. Your invitation request has been recorded for ${inviteForm.email.trim()}.`,
    });
  };

  const handlePartnerSubmit = (event) => {
    event.preventDefault();
    if (
      !partnerForm.organisation.trim() ||
      !partnerForm.contactPerson.trim() ||
      !partnerForm.email.trim()
    ) {
      setPartnerStatus({
        type: 'error',
        message:
          'Please fill in your organisation, contact person, and email address.',
      });
      return;
    }
    setPartnerStatus({
      type: 'success',
      message: `Thank you, ${partnerForm.contactPerson.trim()}. Your ${partnerForm.interest} enquiry for ${partnerForm.organisation.trim()} has been recorded.`,
    });
  };

  return (
    <section className="sec" style={{ background: '#f6f2dc' }}>
      <div
        className="wrap"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(380px, 100%), 1fr))',
          gap: '32px',
        }}
      >
        <form
          id="invite"
          aria-label="Request an invitation"
          onSubmit={handleInviteSubmit}
          noValidate
          className="card-pad-md"
          style={{
            background: '#ffffff',
            border: '1px solid #d9d6ca',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div className="eb" style={{ color: '#007a00' }}>
            For individuals
          </div>
          <h2 className="h2" style={{ fontSize: '32px' }}>
            Request an invitation
          </h2>
          <p className="cap" style={{ margin: 0 }}>
            Seats are limited to 25 to 30 guests. We read every request and
            reply by email.
          </p>

          <div className="fl">
            <label htmlFor="i1">Full name</label>
            <input
              id="i1"
              type="text"
              value={inviteForm.fullName}
              onChange={handleInviteChange('fullName')}
            />
          </div>

          <div className="fl">
            <label htmlFor="i2">Designation</label>
            <input
              id="i2"
              type="text"
              value={inviteForm.designation}
              onChange={handleInviteChange('designation')}
            />
          </div>

          <div className="fl">
            <label htmlFor="i3">Organisation</label>
            <input
              id="i3"
              type="text"
              value={inviteForm.organisation}
              onChange={handleInviteChange('organisation')}
            />
          </div>

          <div className="fl">
            <label htmlFor="i4">I represent</label>
            <select
              id="i4"
              value={inviteForm.represents}
              onChange={handleInviteChange('represents')}
            >
              {INVITE_AND_PARTNER_FORMS_DATA.representationOptions.map(
                (opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                )
              )}
            </select>
          </div>

          <div className="fl">
            <label htmlFor="i5">Email address</label>
            <input
              id="i5"
              type="email"
              value={inviteForm.email}
              onChange={handleInviteChange('email')}
            />
          </div>

          <div className="fl">
            <label htmlFor="i6">Mobile or WhatsApp number</label>
            <input
              id="i6"
              type="tel"
              value={inviteForm.phone}
              onChange={handleInviteChange('phone')}
            />
          </div>

          <div className="fl">
            <label htmlFor="i7">
              Why you would like to take part (optional)
            </label>
            <textarea
              id="i7"
              rows={4}
              value={inviteForm.reason}
              onChange={handleInviteChange('reason')}
            />
          </div>

          <button
            type="submit"
            className="btn bp"
            style={{ border: 0, cursor: 'pointer', alignSelf: 'flex-start' }}
          >
            Send my request
          </button>

          {inviteStatus && (
            <p
              className="cap"
              role="status"
              style={{
                margin: 0,
                padding: '10px 14px',
                background:
                  inviteStatus.type === 'success' ? '#f6f2dc' : '#fff3cd',
                borderLeft: `4px solid ${
                  inviteStatus.type === 'success' ? '#007a00' : '#e9a800'
                }`,
                color: '#1c2a20',
              }}
            >
              {inviteStatus.message}
            </p>
          )}

          <p className="cap pend" style={{ margin: 0 }}>
            [Form destination to be set by the developer]
          </p>
        </form>

        <form
          id="partner"
          aria-label="Express interest in partnering"
          onSubmit={handlePartnerSubmit}
          noValidate
          className="card-pad-md"
          style={{
            background: '#0c4a21',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div className="eb" style={{ color: '#e9a800' }}>
            For institutions
          </div>
          <h2 className="h2" style={{ fontSize: '32px', color: '#ffffff' }}>
            Sponsor or partner with us
          </h2>
          <p className="cap" style={{ margin: 0, color: '#c9d48c' }}>
            We reply within two working days.
          </p>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              background: '#ffffff',
              padding: '20px',
            }}
          >
            <div className="fl">
              <label htmlFor="p1">Organisation</label>
              <input
                id="p1"
                type="text"
                value={partnerForm.organisation}
                onChange={handlePartnerChange('organisation')}
              />
            </div>

            <div className="fl">
              <label htmlFor="p2">Contact person</label>
              <input
                id="p2"
                type="text"
                value={partnerForm.contactPerson}
                onChange={handlePartnerChange('contactPerson')}
              />
            </div>

            <div className="fl">
              <label htmlFor="p3">Email address</label>
              <input
                id="p3"
                type="email"
                value={partnerForm.email}
                onChange={handlePartnerChange('email')}
              />
            </div>

            <div className="fl">
              <label htmlFor="p4">Organisation type</label>
              <select
                id="p4"
                value={partnerForm.orgType}
                onChange={handlePartnerChange('orgType')}
              >
                {INVITE_AND_PARTNER_FORMS_DATA.orgTypeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="fl">
              <label htmlFor="p5">We are interested in</label>
              <select
                id="p5"
                value={partnerForm.interest}
                onChange={handlePartnerChange('interest')}
              >
                {INVITE_AND_PARTNER_FORMS_DATA.interestOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="btn bp"
            style={{ border: 0, cursor: 'pointer', alignSelf: 'flex-start' }}
          >
            Send interest
          </button>

          {partnerStatus && (
            <p
              className="cap"
              role="status"
              style={{
                margin: 0,
                padding: '10px 14px',
                background: '#1c2a20',
                borderLeft: '4px solid #e9a800',
                color: '#ffffff',
              }}
            >
              {partnerStatus.message}
            </p>
          )}

          <p className="cap" style={{ margin: 0, color: '#c9d48c' }}>
            Or email info@bgmfoundation.org with the subject &quot;Partnering:
            BGM Roundtable 2027&quot;.
          </p>
        </form>
      </div>
    </section>
  );
}
