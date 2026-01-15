
export const sendEmail = async (
  to: { email: string; name?: string }[],
  subject: string,
  htmlContent: string,
  sender?: { email: string; name: string }
) => {
  const apiKey = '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';
  
  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        sender: sender || { name: "Smile 'n' Shine", email: "no-reply@mysmilenshine.com" },
        to: to,
        subject: subject,
        htmlContent: htmlContent
      })
    });

    if (!response.ok) {
        const errorData = await response.json();
        console.error("Brevo Error:", errorData);
        return false;
    }
    
    return true;
  } catch (e) {
    console.error("Email send failed", e);
    return false;
  }
};
