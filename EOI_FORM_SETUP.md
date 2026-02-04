# EOI Form Configuration Guide

## Overview
The Expression of Interest (EOI) form has been reorganized and the API endpoint for form submission has been created.

## Folder Structure Changes
- `fakhruddin-landing-pages/components` → `prive-components/` (moved to root level)
- `fakhruddin-landing-pages/` folder has been removed to reduce confusion
- All other files (hooks, lib, public, styles, scripts) from fakhruddin-landing-pages are now in `prive-` prefixed folders

## Environment Variables

To enable the EOI form submission, add the following environment variables to your `.env.local` file:

```env
# SMTP Configuration for Email Sending
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM_EMAIL=your-email@gmail.com

# EOI Form Recipient
EOI_RECIPIENT_EMAIL=recipient@example.com
```

### Email Configuration Examples

#### Using Gmail
1. Enable 2-Factor Authentication on your Google Account
2. Generate an App Password at https://myaccount.google.com/apppasswords
3. Use these settings:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=xxxx xxxx xxxx xxxx (your app password)
   ```

#### Using SendGrid
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASSWORD=SG.xxxxxxxxxxxxxxxx (your SendGrid API key)
```

#### Using AWS SES
```env
SMTP_HOST=email-smtp.region.amazonaws.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-aws-smtp-username
SMTP_PASSWORD=your-aws-smtp-password
```

## Dependencies

The following package has been added to support email functionality:
- `nodemailer` - For sending emails
- `@types/nodemailer` - TypeScript types

Install these by running:
```bash
npm install
# or
pnpm install
```

## API Endpoint

**Route:** `/api/send-eoi`
**Method:** `POST`
**Content-Type:** `multipart/form-data` (for file uploads)

### Request Payload

The form accepts the following fields:

```javascript
{
  // Party 1 (Required)
  name1: string,
  mobile1: string,
  email1: string,
  nationality1: string,
  passportNumber1: string,
  
  // Party 2 (Optional)
  name2?: string,
  mobile2?: string,
  email2?: string,
  nationality2?: string,
  passportNumber2?: string,
  
  // Unit Preferences
  unitType?: string,
  unitNumber?: string,
  downPayment?: string,
  preferredUnit?: string,
  salesManager?: string,
  
  // Agency Information (Optional)
  agencyName?: string,
  agentName?: string,
  agentMobile?: string,
  
  // Metadata
  submittedAt: string,
  source: string,
  
  // File Uploads
  passport1?: File,
  passport2?: File
}
```

### Response

**Success Response (200):**
```json
{
  "success": true,
  "message": "Expression of Interest submitted successfully"
}
```

**Error Response (500):**
```json
{
  "success": false,
  "message": "Failed to submit Expression of Interest. Please try again later.",
  "error": "Error details (only in development mode)"
}
```

## Testing

To test the EOI form:

1. Ensure your `.env.local` file is configured correctly
2. Start the development server: `npm run dev`
3. Navigate to a page with the EOI form
4. Fill in the form and submit
5. Check your configured email inbox for the submission

## File Locations

- **EOI Form Component:** `prive-components/eoi-form.tsx`
- **API Route:** `app/api/send-eoi/route.ts`
- **Form Modals:** `prive-components/form-modals/`
- **UI Components:** `prive-components/ui/` and `components/ui/`

## Troubleshooting

### Email not being sent
- Verify SMTP credentials are correct
- Check if the SMTP provider requires specific security settings
- Enable "Less secure apps" on Gmail if using Gmail (or use App Password)
- Check application logs for specific error messages

### Form submission fails
- Ensure all required fields are filled
- Check browser console for network errors
- Verify the API route is accessible at `/api/send-eoi`
- Check server logs in the terminal

### File uploads not working
- Ensure files are under the size limit
- Verify the MIME types are supported (PDF, JPG, PNG, etc.)
- Check that the form properly appends files to FormData

## Security Notes

- Never commit `.env.local` to version control
- Store sensitive credentials in a secure vault
- Use App Passwords or service-specific API keys, not main account passwords
- Consider implementing rate limiting for form submissions in production
