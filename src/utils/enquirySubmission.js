const WHATSAPP_NUMBER = '918870533017';

const VALID_INCOME_SOURCES = [
  'Salaried',
  'Business',
  'Self-employed',
  'Daily wages',
  'Agriculture & allied activities'
];

export function buildWhatsAppEnquiryUrl({
  name,
  mobile,
  loanType,
  town,
  amount,
  source_of_income,
  note
}) {
  const lines = [
    'Hello J Finance Bench,',
    'I would like free loan guidance.',
    `Name: ${name || 'Not specified'}`,
    `Mobile: ${mobile ? `+91 ${mobile}` : 'Not specified'}`,
    `Loan Type: ${loanType || 'General Guidance'}`,
    `Town / Village: ${town || 'TamilNadu'}`,
    `Expected Amount: ${amount || 'Flexible'}`,
    `Source of Income: ${source_of_income || 'Not specified'}`,
  ];

  if (note && note.trim()) {
    lines.push(`Notes: ${note.trim()}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/**
 * Submits an enquiry either to a configured webhook/Web3Forms endpoint
 * or synchronously opens WhatsApp with all enquiry details pre-filled.
 */
export async function submitEnquiry(formData) {
  if (!formData.source_of_income || !VALID_INCOME_SOURCES.includes(formData.source_of_income)) {
    throw new Error('Please select a valid source of income.');
  }

  const whatsappUrl = buildWhatsAppEnquiryUrl(formData);
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY;

  const payload = {
    name: formData.name,
    mobile: `+91 ${formData.mobile}`,
    loanType: formData.loanType,
    town: formData.town,
    amount: formData.amount || 'Not specified',
    source_of_income: formData.source_of_income,
    note: formData.note || '',
    source: formData.source || 'website',
    submittedAt: new Date().toISOString()
  };

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Submission failed with status ${response.status}`);
    }

    return { mode: 'endpoint', whatsappUrl, popupBlocked: false };
  }

  if (web3FormsKey) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        subject: `J Finance Bench Enquiry - ${formData.loanType} (${formData.name})`,
        from_name: 'J Finance Bench Website',
        ...payload
      })
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'Web3Forms submission failed');
    }

    return { mode: 'web3forms', whatsappUrl, popupBlocked: false };
  }

  // Open WhatsApp synchronously within the user's submit gesture
  const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  return {
    mode: 'whatsapp',
    whatsappUrl,
    popupBlocked: !popup
  };
}
