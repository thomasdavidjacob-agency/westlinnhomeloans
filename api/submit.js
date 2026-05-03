import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const {
    firstName, lastName, email, phone, loanType,
    source, propertyType, purchasePrice, downPayment, creditScore, isVeteran, employment,
  } = req.body

  if (!firstName || !email || !phone || !loanType) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  const timestamp = new Date().toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles',
    dateStyle: 'full',
    timeStyle: 'short',
  })

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background:#0D1B2A;font-family:'DM Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0D1B2A;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#0D1B2A;border:1px solid #C8913A;border-radius:12px;overflow:hidden;max-width:600px;">

          <!-- Header -->
          <tr>
            <td style="background:#C8913A;padding:28px 36px;">
              <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#0D1B2A;margin-bottom:4px;">New Lead</p>
              <h1 style="margin:0;font-size:22px;font-weight:800;color:#0D1B2A;">West Linn Home Loans</h1>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px;">

              <p style="margin:0 0 24px;font-size:16px;color:#e2e8f0;">
                A new consultation request has been submitted. All details are below.
              </p>

              <!-- Lead details table -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid rgba(200,145,58,0.25);border-radius:8px;overflow:hidden;margin-bottom:28px;">
                <tr style="background:rgba(200,145,58,0.08);">
                  <td style="padding:12px 16px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#C8913A;width:140px;">Name</td>
                  <td style="padding:12px 16px;font-size:15px;color:#ffffff;font-weight:600;">${firstName} ${lastName || ''}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#C8913A;border-top:1px solid rgba(200,145,58,0.15);">Email</td>
                  <td style="padding:12px 16px;font-size:15px;color:#ffffff;border-top:1px solid rgba(200,145,58,0.15);">
                    <a href="mailto:${email}" style="color:#C8913A;text-decoration:none;">${email}</a>
                  </td>
                </tr>
                <tr style="background:rgba(200,145,58,0.08);">
                  <td style="padding:12px 16px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#C8913A;border-top:1px solid rgba(200,145,58,0.15);">Phone</td>
                  <td style="padding:12px 16px;font-size:15px;color:#ffffff;border-top:1px solid rgba(200,145,58,0.15);">
                    <a href="tel:${phone}" style="color:#C8913A;text-decoration:none;">${phone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#C8913A;border-top:1px solid rgba(200,145,58,0.15);">Loan Type</td>
                  <td style="padding:12px 16px;font-size:15px;color:#ffffff;font-weight:600;border-top:1px solid rgba(200,145,58,0.15);">${loanType}</td>
                </tr>
                <tr style="background:rgba(200,145,58,0.08);">
                  <td style="padding:12px 16px;font-size:12px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#C8913A;border-top:1px solid rgba(200,145,58,0.15);">Submitted</td>
                  <td style="padding:12px 16px;font-size:14px;color:#94a3b8;border-top:1px solid rgba(200,145,58,0.15);">${timestamp} PT</td>
                </tr>
              </table>

              ${source === 'Get Started Wizard' ? `
              <!-- Wizard Answers -->
              <p style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#C8913A;">Wizard Answers</p>
              <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid rgba(200,145,58,0.15);border-radius:8px;overflow:hidden;margin-bottom:28px;">
                ${propertyType ? `<tr><td style="padding:10px 16px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#C8913A;width:160px;">Property Type</td><td style="padding:10px 16px;font-size:14px;color:#e2e8f0;">${propertyType}</td></tr>` : ''}
                ${purchasePrice ? `<tr style="background:rgba(200,145,58,0.05);"><td style="padding:10px 16px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#C8913A;border-top:1px solid rgba(200,145,58,0.1);">Purchase Price</td><td style="padding:10px 16px;font-size:14px;color:#e2e8f0;border-top:1px solid rgba(200,145,58,0.1);">${purchasePrice}</td></tr>` : ''}
                ${downPayment != null ? `<tr><td style="padding:10px 16px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#C8913A;border-top:1px solid rgba(200,145,58,0.1);">Down Payment</td><td style="padding:10px 16px;font-size:14px;color:#e2e8f0;border-top:1px solid rgba(200,145,58,0.1);">${downPayment}%</td></tr>` : ''}
                ${creditScore != null ? `<tr style="background:rgba(200,145,58,0.05);"><td style="padding:10px 16px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#C8913A;border-top:1px solid rgba(200,145,58,0.1);">Credit Score</td><td style="padding:10px 16px;font-size:14px;color:#e2e8f0;border-top:1px solid rgba(200,145,58,0.1);">${creditScore}+</td></tr>` : ''}
                ${isVeteran != null ? `<tr><td style="padding:10px 16px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#C8913A;border-top:1px solid rgba(200,145,58,0.1);">Veteran</td><td style="padding:10px 16px;font-size:14px;color:#e2e8f0;border-top:1px solid rgba(200,145,58,0.1);">${isVeteran ? 'Yes' : 'No'}</td></tr>` : ''}
                ${employment ? `<tr style="background:rgba(200,145,58,0.05);"><td style="padding:10px 16px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#C8913A;border-top:1px solid rgba(200,145,58,0.1);">Employment</td><td style="padding:10px 16px;font-size:14px;color:#e2e8f0;border-top:1px solid rgba(200,145,58,0.1);">${employment}</td></tr>` : ''}
              </table>
              ` : ''}

              <!-- CTA button -->
              <table cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                <tr>
                  <td style="background:#C8913A;border-radius:6px;">
                    <a href="mailto:${email}?subject=Re: Your West Linn Home Loans Inquiry&body=Hi ${firstName},"
                       style="display:inline-block;padding:14px 28px;font-size:14px;font-weight:700;color:#0D1B2A;text-decoration:none;letter-spacing:0.05em;">
                      Reply to ${firstName} →
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:12px;color:#475569;">
                This lead was submitted via westlinnhomeloans.com
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:rgba(200,145,58,0.06);border-top:1px solid rgba(200,145,58,0.2);padding:20px 36px;">
              <p style="margin:0;font-size:12px;color:#475569;text-align:center;">
                West Linn Home Loans · Licensed Mortgage Loan Originator · Oregon · Equal Housing Opportunity
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`

  try {
    await resend.emails.send({
      from: 'West Linn Home Loans <leads@westlinnhomeloans.com>',
      to: 'thomasdavidjacob@gmail.com',
      replyTo: email,
      subject: `🏡 New Lead: ${firstName} ${lastName || ''} — ${loanType}`,
      html,
    })

    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Resend error:', error)
    return res.status(500).json({ error: 'Failed to send email' })
  }
}
