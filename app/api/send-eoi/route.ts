import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Configure your email service here
const smtpPort = parseInt(process.env.SMTP_PORT || '587');
const isSecure = smtpPort === 465 || process.env.SMTP_SECURE === 'true';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: isSecure,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS || process.env.SMTP_PASSWORD,
  },
  tls: {
    // Disable certificate verification for self-signed certificates (common with cPanel)
    rejectUnauthorized: false,
  },
  logger: true,
  debug: process.env.NODE_ENV === 'development',
});

interface EOIFormData {
  name1: string;
  mobile1: string;
  email1: string;
  nationality1: string;
  passportNumber1: string;
  name2?: string;
  mobile2?: string;
  email2?: string;
  nationality2?: string;
  passportNumber2?: string;
  unitType?: string;
  unitNumber?: string;
  downPayment?: string;
  preferredUnit?: string;
  salesManager?: string;
  agencyName?: string;
  agentName?: string;
  agentMobile?: string;
  submittedAt?: string;
  source?: string;
  passport1?: File;
  passport2?: File;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    // Extract form fields
    const eoiData: EOIFormData = {
      name1: formData.get('name1') as string,
      mobile1: formData.get('mobile1') as string,
      email1: formData.get('email1') as string,
      nationality1: formData.get('nationality1') as string,
      passportNumber1: formData.get('passportNumber1') as string,
      name2: formData.get('name2') as string || undefined,
      mobile2: formData.get('mobile2') as string || undefined,
      email2: formData.get('email2') as string || undefined,
      nationality2: formData.get('nationality2') as string || undefined,
      passportNumber2: formData.get('passportNumber2') as string || undefined,
      unitType: formData.get('unitType') as string,
      unitNumber: formData.get('unitNumber') as string,
      downPayment: formData.get('downPayment') as string,
      preferredUnit: formData.get('preferredUnit') as string,
      salesManager: formData.get('salesManager') as string,
      agencyName: formData.get('agencyName') as string,
      agentName: formData.get('agentName') as string,
      agentMobile: formData.get('agentMobile') as string,
      submittedAt: formData.get('submittedAt') as string,
      source: formData.get('source') as string,
    };

    // Build email HTML with premium template matching Treppan Living Privé UI
    const emailHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Expression of Interest - Treppan Living Privé</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0a0a0a;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%); min-height: 100vh;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <!-- Main Container -->
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; background: linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%); border-radius: 20px; overflow: hidden; box-shadow: 0 25px 50px rgba(0,0,0,0.5);">
          
          <!-- Header with Logo -->
          <tr>
            <td style="background: linear-gradient(135deg, #DAAA97 0%, #c99a87 50%, #b8897a 100%); padding: 40px 30px; text-align: center;">
              <h1 style="margin: 0; font-size: 28px; font-weight: 300; color: #0a0a0a; letter-spacing: 3px; text-transform: uppercase;">
                Treppan Living Privé
              </h1>
              <p style="margin: 10px 0 0; font-size: 14px; color: #1a1a2e; letter-spacing: 2px; text-transform: uppercase;">
                Expression of Interest
              </p>
            </td>
          </tr>

          <!-- Decorative Line -->
          <tr>
            <td style="height: 3px; background: linear-gradient(90deg, transparent 0%, #DAAA97 50%, transparent 100%);"></td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 40px 30px;">
              
              <!-- Success Badge -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 30px;">
                <tr>
                  <td align="center">
                    <div style="display: inline-block; background: linear-gradient(135deg, rgba(218,170,151,0.2) 0%, rgba(218,170,151,0.1) 100%); border: 1px solid rgba(218,170,151,0.3); border-radius: 50px; padding: 12px 30px;">
                      <span style="color: #DAAA97; font-size: 14px; letter-spacing: 2px; text-transform: uppercase;">New EOI Received</span>
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Party 1 Section -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 25px; background: rgba(255,255,255,0.03); border-radius: 12px; border: 1px solid rgba(218,170,151,0.15);">
                <tr>
                  <td style="padding: 20px;">
                    <h2 style="margin: 0 0 20px; font-size: 16px; font-weight: 500; color: #DAAA97; letter-spacing: 2px; text-transform: uppercase; border-bottom: 1px solid rgba(218,170,151,0.2); padding-bottom: 10px;">
                      ★ Primary Applicant
                    </h2>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px; width: 140px;">Full Name</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 500;">${eoiData.name1}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Mobile Number</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px;">${eoiData.mobile1}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Email Address</td>
                        <td style="padding: 8px 0; color: #DAAA97; font-size: 14px;">${eoiData.email1}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Nationality</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px;">${eoiData.nationality1}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Passport Number</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-family: 'Courier New', monospace;">${eoiData.passportNumber1}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              ${eoiData.name2 ? `
              <!-- Party 2 Section -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 25px; background: rgba(255,255,255,0.03); border-radius: 12px; border: 1px solid rgba(218,170,151,0.15);">
                <tr>
                  <td style="padding: 20px;">
                    <h2 style="margin: 0 0 20px; font-size: 16px; font-weight: 500; color: #DAAA97; letter-spacing: 2px; text-transform: uppercase; border-bottom: 1px solid rgba(218,170,151,0.2); padding-bottom: 10px;">
                      ★ Secondary Applicant
                    </h2>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px; width: 140px;">Full Name</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 500;">${eoiData.name2}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Mobile Number</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px;">${eoiData.mobile2}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Email Address</td>
                        <td style="padding: 8px 0; color: #DAAA97; font-size: 14px;">${eoiData.email2}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Nationality</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px;">${eoiData.nationality2}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Passport Number</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-family: 'Courier New', monospace;">${eoiData.passportNumber2}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              ` : ''}

              <!-- Unit Preferences Section -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 25px; background: rgba(255,255,255,0.03); border-radius: 12px; border: 1px solid rgba(218,170,151,0.15);">
                <tr>
                  <td style="padding: 20px;">
                    <h2 style="margin: 0 0 20px; font-size: 16px; font-weight: 500; color: #DAAA97; letter-spacing: 2px; text-transform: uppercase; border-bottom: 1px solid rgba(218,170,151,0.2); padding-bottom: 10px;">
                      ◆ Unit Preferences
                    </h2>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px; width: 140px;">Unit Type</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 500;">${eoiData.unitType}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Unit Number</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px;">${eoiData.unitNumber}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Down Payment</td>
                        <td style="padding: 8px 0; color: #DAAA97; font-size: 14px; font-weight: 600;">${eoiData.downPayment}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Preferred Unit</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px;">${eoiData.preferredUnit}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Sales Manager</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px;">${eoiData.salesManager}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              ${eoiData.agencyName && eoiData.agencyName !== 'N/A' ? `
              <!-- Agency Information Section -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 25px; background: rgba(255,255,255,0.03); border-radius: 12px; border: 1px solid rgba(218,170,151,0.15);">
                <tr>
                  <td style="padding: 20px;">
                    <h2 style="margin: 0 0 20px; font-size: 16px; font-weight: 500; color: #DAAA97; letter-spacing: 2px; text-transform: uppercase; border-bottom: 1px solid rgba(218,170,151,0.2); padding-bottom: 10px;">
                      ◈ Agency Details
                    </h2>
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px; width: 140px;">Agency Name</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 500;">${eoiData.agencyName}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Agent Name</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px;">${eoiData.agentName}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; color: #888; font-size: 13px;">Agent Mobile</td>
                        <td style="padding: 8px 0; color: #ffffff; font-size: 14px;">${eoiData.agentMobile}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              ` : ''}

              <!-- Submission Details -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="margin-bottom: 10px;">
                <tr>
                  <td style="padding: 20px; background: rgba(218,170,151,0.08); border-radius: 12px; border-left: 3px solid #DAAA97;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                      <tr>
                        <td style="padding: 5px 0; color: #888; font-size: 12px;">Submitted At</td>
                        <td style="padding: 5px 0; color: #ffffff; font-size: 12px; text-align: right;">${eoiData.submittedAt}</td>
                      </tr>
                      <tr>
                        <td style="padding: 5px 0; color: #888; font-size: 12px;">Source</td>
                        <td style="padding: 5px 0; color: #DAAA97; font-size: 12px; text-align: right; word-break: break-all;">${eoiData.source}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background: linear-gradient(135deg, rgba(218,170,151,0.1) 0%, rgba(218,170,151,0.05) 100%); padding: 30px; text-align: center; border-top: 1px solid rgba(218,170,151,0.15);">
              <p style="margin: 0 0 10px; color: #DAAA97; font-size: 14px; letter-spacing: 1px;">
                Fakhruddin Properties
              </p>
              <p style="margin: 0; color: #666; font-size: 12px;">
                Dubai, UAE
              </p>
              <p style="margin: 15px 0 0; color: #444; font-size: 11px;">
                This is an automated email notification. Please do not reply directly to this email.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    // Prepare email attachments
    const attachments = [];
    const passport1File = formData.get('passport1') as File;
    const passport2File = formData.get('passport2') as File;

    if (passport1File && passport1File.size > 0) {
      const buffer = await passport1File.arrayBuffer();
      attachments.push({
        filename: `passport1_${Date.now()}.${getFileExtension(passport1File.type)}`,
        content: Buffer.from(buffer),
      });
    }

    if (passport2File && passport2File.size > 0) {
      const buffer = await passport2File.arrayBuffer();
      attachments.push({
        filename: `passport2_${Date.now()}.${getFileExtension(passport2File.type)}`,
        content: Buffer.from(buffer),
      });
    }

    // Send email
    const recipientEmail = process.env.EOI_RECIPIENT_EMAIL || 'info@example.com';
    const fromEmail = process.env.SMTP_FROM || process.env.SMTP_FROM_EMAIL || process.env.SMTP_USER;
    
    // CC list: User email + Team emails
    const ccEmails = [
      eoiData.email1,
      'ak@solvetude.com',
      'zeeshangazikhan@gmail.com'
    ].filter(Boolean).join(', ');
    
    await transporter.sendMail({
      from: fromEmail,
      to: recipientEmail,
      subject: `✨ New EOI Submission - ${eoiData.name1} | Treppan Living Privé`,
      html: emailHTML,
      attachments: attachments,
      cc: ccEmails,
    });

    return NextResponse.json({
      success: true,
      message: 'Expression of Interest submitted successfully',
    });
  } catch (error) {
    console.error('EOI Form submission error:', error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('Detailed error:', errorMessage);
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to submit Expression of Interest. Please try again later.',
        error: process.env.NODE_ENV === 'development' ? errorMessage : undefined,
      },
      { status: 500 }
    );
  }
}

function getFileExtension(mimeType: string): string {
  const mimeToExt: { [key: string]: string } = {
    'application/pdf': 'pdf',
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'application/msword': 'doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  };
  return mimeToExt[mimeType] || 'bin';
}
