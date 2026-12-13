# Quick Fix: API Proxy Error

## The Problem

You're seeing this error:
```
[vite] http proxy error: /api/contact
AggregateError [ENOBUFS]
```

And in the browser console:
```
Failed to load resource: the server responded with a status of 500 (Internal Server Error)
:3001/api/contact:1
```

**Root Cause**: The frontend Vite server is running, but the **backend server is not running**. The contact form tries to send data to `/api/contact`, which Vite proxies to `http://localhost:3001`, but nothing is listening on that port.

---

## The Solution

You need to run **BOTH** the frontend and backend servers simultaneously.

### Option 1: Two Separate Terminals (Easiest)

**Terminal 1 - Start the Frontend (Vite)**
```bash
npm run dev
```
This will start on `http://localhost:3000` (or 3001 if 3000 is busy)

**Terminal 2 - Start the Backend (Express)**
```bash
npm run dev:server
```
This will start the API server on `http://localhost:3001`

Now refresh your browser and the contact form should work!

---

### Option 2: Single Command (Recommended)

First, install the missing dependency:
```bash
npm install
```

Then run both servers with one command:
```bash
npm run dev:full
```

This uses `concurrently` to run both servers in a single terminal window.

---

## How to Test It's Working

### 1. Check the Backend is Running

Open a new terminal and run:
```bash
curl http://localhost:3001/api/contact/test
```

You should see:
```json
{
  "message": "Contact API fungerar!",
  "timestamp": "2026-02-08T...",
  "emailConfigured": false
}
```

If `emailConfigured` is `false`, you need to set up your `.env` file (see IMPLEMENTATION_GUIDE.md).

### 2. Test the Contact Form

1. Open `http://localhost:3000` in your browser
2. Scroll to the contact form
3. Fill in name and phone (required fields)
4. Click "Skicka förfrågan"
5. You should see a success message

---

## Common Issues

### "Port 3000 is in use"

This is normal. Vite will automatically use port 3001 instead. Just make sure you access the correct URL shown in the terminal.

### "Failed to load resource: 404"

The backend server is not running. Start it with `npm run dev:server` in a second terminal.

### "Failed to load resource: 500"

The backend is running but there's an error. Check:
1. Is your `.env` file configured correctly?
2. Look at the backend server terminal for error messages

### Email not sending

The contact form will work and show success, but emails won't send until you configure Gmail credentials in `.env`:

```env
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-16-char-app-password
EMAIL_RECIPIENT=oliver12doce@gmail.com
```

See IMPLEMENTATION_GUIDE.md for detailed Gmail App Password setup instructions.

---

## Production Mode

For production, you only need to run ONE command:

```bash
npm run build
npm start
```

This builds both frontend and backend, then runs them together on the same port.

---

## Summary

**Development**: Run `npm run dev` AND `npm run dev:server` (or `npm run dev:full`)
**Production**: Run `npm run build` then `npm start`

The error you're seeing is simply because the backend wasn't running. Start it and everything will work! 🚀
