# Alltaxi Website - Implementation Guide

## What's New

This guide covers the two major enhancements implemented in the Alltaxi website:

1. **Mobile-Responsive Navigation** - Hamburger menu with slide-out panel (adapted from Buldak Marketplace)
2. **Functional Contact Form with Email** - Sends booking requests to oliver12doce@gmail.com

---

## 1. Mobile Adaptation Structure

### Changes Made

#### A. Global Mobile CSS Fixes (`client/src/index.css`)
Added comprehensive mobile-responsive CSS at the end of the file to prevent horizontal overflow and ensure proper mobile display:

- Prevents horizontal scrolling on mobile devices
- Ensures all containers respect viewport width
- Fixes grid and flex layouts for mobile
- Responsive input fields and images
- Reduces section padding on mobile screens

#### B. Mobile Menu Component (`client/src/components/MobileMenu.tsx`)
Created a new slide-out navigation menu using the shadcn/ui Sheet component:

- **Hamburger icon** - Visible only on mobile (`md:hidden`)
- **Left-side slide-out panel** - Contains navigation links, contact info, and CTA
- **Smooth scroll navigation** - Links scroll to sections on the same page
- **Branded design** - Matches Alltaxi's green/yellow color scheme

#### C. Updated Navigation (`client/src/pages/Home.tsx`)
Modified the header navigation to be mobile-friendly:

- **Mobile**: Shows hamburger menu + logo + phone button
- **Desktop**: Shows full navigation links + logo + phone button
- Responsive text sizes and padding
- Hidden desktop nav links on mobile (`hidden md:flex`)

#### D. Responsive Design Throughout
Updated all sections with mobile-first responsive classes:

- Hero section: `text-3xl sm:text-4xl md:text-6xl`
- Grids: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- Buttons: Responsive padding and text sizes
- Images: `w-full` to prevent overflow

---

## 2. Contact Form with Email Integration

### Frontend Changes (`client/src/pages/Home.tsx`)

#### State Management
Added React state for form handling:
- `formData` - Stores name, phone, address, message
- `formError` - Displays validation or server errors
- `formSuccess` - Shows success confirmation screen
- `formLoading` - Displays loading spinner during submission

#### Form Features
- **Client-side validation** - Required fields (name, phone)
- **Loading state** - Spinner and disabled button during submission
- **Success screen** - Green checkmark confirmation after successful submission
- **Error handling** - User-friendly error messages with fallback to phone number
- **Controlled inputs** - All form fields are controlled by React state

### Backend Implementation

#### New Files Created

**1. `server/routes/contact.ts`**
Express route handler for contact form submissions:
- POST `/api/contact` - Handles form submissions
- GET `/api/contact/test` - Test endpoint to verify API is working
- Uses Nodemailer with Gmail SMTP
- Sends HTML-formatted emails with Alltaxi branding
- Validates required fields server-side

**2. `server/index.ts` (Updated)**
- Added `express.json()` middleware for parsing JSON requests
- Mounted contact router at `/api` path
- Logs email configuration status on startup

**3. `.env` and `.env.example`**
Environment variables for email configuration:
```
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-gmail-app-password
EMAIL_RECIPIENT=oliver12doce@gmail.com
```

#### Dependencies Added (`package.json`)
- `nodemailer` - For sending emails via Gmail SMTP
- `dotenv` - For loading environment variables (already included in Node.js 20+)
- `@types/nodemailer` - TypeScript types

#### Vite Configuration (`vite.config.ts`)
Added proxy configuration for development mode:
```typescript
proxy: {
  "/api": {
    target: "http://localhost:3001",
    changeOrigin: true,
  },
}
```

---

## Setup Instructions

### 1. Install Dependencies

```bash
cd alltaxi
npm install --legacy-peer-deps
```

### 2. Configure Email (REQUIRED for contact form)

The contact form sends emails via Gmail. You need to set up a Gmail App Password:

#### Step-by-Step:

1. **Go to your Google Account**: https://myaccount.google.com/
2. **Enable 2-Step Verification** (if not already enabled)
3. **Create an App Password**:
   - Go to Security > 2-Step Verification > App Passwords
   - Select "Mail" and "Other (Custom name)"
   - Name it "Alltaxi Website"
   - Copy the 16-character password

4. **Update `.env` file**:
```env
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=abcd efgh ijkl mnop  # Your 16-char App Password
EMAIL_RECIPIENT=oliver12doce@gmail.com
```

⚠️ **Important**: Never commit the `.env` file to version control!

### 3. Development Mode

For development, you need to run both the frontend and backend:

**Option A: Two terminals**
```bash
# Terminal 1 - Frontend (Vite dev server on port 3000)
npm run dev

# Terminal 2 - Backend (Express server on port 3001)
npm run dev:server
```

**Option B: Single command (requires concurrently)**
```bash
npm run dev:full
```

The Vite dev server will proxy `/api` requests to the backend server.

### 4. Production Build & Deploy

```bash
# Build both frontend and backend
npm run build

# Start production server
npm start
```

The production server serves both the static frontend and API routes on the same port (3000).

---

## Testing the Contact Form

### 1. Test the API Endpoint

```bash
curl http://localhost:3000/api/contact/test
```

Expected response:
```json
{
  "message": "Contact API fungerar!",
  "timestamp": "2026-02-08T13:41:10.479Z",
  "emailConfigured": true
}
```

If `emailConfigured` is `false`, check your `.env` file.

### 2. Test Form Submission

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "phone": "070-1234567",
    "address": "Testgatan 1, Örebro",
    "message": "Jag behöver hjälp med bortforsling av en soffa"
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "Meddelandet har skickats!"
}
```

Check `oliver12doce@gmail.com` for the email.

### 3. Test in Browser

1. Open http://localhost:3000
2. Scroll to the contact section
3. Fill in the form:
   - Name: Your name
   - Phone: Your phone number
   - Address (optional): Pickup address
   - Message (optional): Description of items
4. Click "Skicka förfrågan"
5. You should see a success screen
6. Check the recipient email inbox

---

## Mobile Testing

### Test the Mobile Menu

1. **Resize browser** to mobile width (< 768px) or use DevTools device emulation
2. **Hamburger icon** should appear in the top-left
3. **Click hamburger** - Slide-out menu should appear from the left
4. **Click any menu item** - Should scroll to that section and close the menu
5. **Test on real device** - Best way to verify touch interactions

### Test Responsive Layout

Check these breakpoints:
- **Mobile** (< 640px): Single column, stacked elements
- **Tablet** (640px - 1024px): 2-column grids
- **Desktop** (> 1024px): Full 4-column grids, desktop nav

---

## File Structure

```
alltaxi/
├── client/
│   └── src/
│       ├── components/
│       │   ├── MobileMenu.tsx          # NEW: Mobile hamburger menu
│       │   └── ui/
│       │       └── sheet.tsx           # Existing: Sheet component for slide-out
│       ├── pages/
│       │   └── Home.tsx                # UPDATED: Mobile responsive + functional form
│       └── index.css                   # UPDATED: Mobile CSS fixes
├── server/
│   ├── index.ts                        # UPDATED: Added contact route
│   └── routes/
│       └── contact.ts                  # NEW: Contact form email handler
├── .env                                # NEW: Email configuration (DO NOT COMMIT)
├── .env.example                        # NEW: Example env file
├── package.json                        # UPDATED: Added nodemailer, new scripts
├── vite.config.ts                      # UPDATED: Added API proxy
└── IMPLEMENTATION_GUIDE.md             # This file
```

---

## Troubleshooting

### Contact Form Issues

**Problem**: "Det uppstod ett fel" error message

**Solutions**:
1. Check `.env` file exists and has correct Gmail credentials
2. Verify Gmail App Password is correct (16 characters, no spaces)
3. Check server logs for detailed error messages
4. Test the `/api/contact/test` endpoint

**Problem**: Email not received

**Solutions**:
1. Check spam folder in recipient inbox
2. Verify `EMAIL_RECIPIENT` is set correctly in `.env`
3. Check Gmail account hasn't blocked the app password
4. Look for error logs in the server console

### Mobile Menu Issues

**Problem**: Hamburger menu not showing

**Solutions**:
1. Check browser width is < 768px
2. Verify `MobileMenu` component is imported in `Home.tsx`
3. Check for CSS conflicts

**Problem**: Menu doesn't close after clicking link

**Solutions**:
1. This is expected behavior - the menu closes after navigation
2. If it doesn't close, check the `handleNavigation` function in `MobileMenu.tsx`

### Build Issues

**Problem**: `npm install` fails with peer dependency errors

**Solution**: Use `npm install --legacy-peer-deps`

**Problem**: TypeScript errors

**Solution**: Run `npm run check` to see detailed errors

---

## Email Template

The contact form sends a branded HTML email with:

- **Header**: Green gradient with Alltaxi logo
- **Contact Info Box**: Name, phone, address, timestamp
- **Message Box**: Customer's description (if provided)
- **Footer**: Branding and source information

The email is also sent in plain text format for email clients that don't support HTML.

---

## Next Steps

### Recommended Enhancements

1. **Add form rate limiting** - Prevent spam submissions
2. **Add CAPTCHA** - Google reCAPTCHA for bot protection
3. **Email confirmation** - Send auto-reply to customer
4. **Admin dashboard** - View all submissions in a database
5. **SMS notifications** - Send SMS to business owner for urgent requests

### Deployment Checklist

- [ ] Set up production `.env` file on server
- [ ] Configure Gmail App Password for production email account
- [ ] Test email delivery in production environment
- [ ] Set up SSL certificate (HTTPS)
- [ ] Configure domain DNS
- [ ] Test mobile menu on real devices
- [ ] Monitor email delivery logs

---

## Support

For questions or issues with this implementation:

1. Check this guide first
2. Review the code comments in the modified files
3. Test the API endpoints directly with curl
4. Check browser console and server logs for errors

---

**Last Updated**: February 8, 2026
**Implemented By**: Manus AI
**Based On**: Buldak Marketplace mobile patterns


npm install --legacy-peer-deps
npm run dev:full

fly secrets set EMAIL_USER="itkonsulten2000@gmail.com" EMAIL_PASS="tnandbtzqpxmponl" EMAIL_RECIPIENT="oliver12doce@gmail.com" --app alltaxi-se-app
