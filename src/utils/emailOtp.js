function formatIstTimestamp(offsetMs) {
  const formatted = new Date(Date.now() + offsetMs).toLocaleTimeString(
    'en-IN',
    {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }
  );
  return `${formatted} IST`;
}

async function postEmailJsTemplate({
  templateId,
  templateParams,
  errorMessage,
}) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    return {
      sentViaEmail: false,
      mode: 'demo',
    };
  }

  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: templateParams,
    }),
  });

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return {
    sentViaEmail: true,
    mode: 'emailjs',
  };
}

export function generateOtpCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

export function generateResetToken() {
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const bytes = new Uint8Array(24);
    window.crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 14)}`;
}

export async function sendOtpEmail({ toEmail, toName, otpCode }) {
  return postEmailJsTemplate({
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    errorMessage: 'Failed to send OTP email.',
    templateParams: {
      email: toEmail,
      to_email: toEmail,
      to_name: toName,
      passcode: otpCode,
      otp_code: otpCode,
      time: formatIstTimestamp(10 * 60 * 1000),
      event_name: 'BGM National Cattle & Dairy Awards 2027',
    },
  });
}

export async function sendPasswordResetEmail({ toEmail, toName, resetLink }) {
  return postEmailJsTemplate({
    templateId: import.meta.env.VITE_EMAILJS_RESET_TEMPLATE_ID,
    errorMessage: 'Failed to send password reset email.',
    templateParams: {
      email: toEmail,
      to_email: toEmail,
      to_name: toName,
      link: resetLink,
      reset_link: resetLink,
      time: formatIstTimestamp(60 * 60 * 1000),
      event_name: 'BGM National Cattle & Dairy Awards 2027',
    },
  });
}
