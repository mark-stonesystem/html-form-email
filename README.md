# Enquiry Form — Backend

A lightweight Node.js server that receives form submissions and forwards them to an administrator's email address via Gmail.

---

## Prerequisites

- [Node.js](https://nodejs.org) installed
- A Gmail account with 2-Step Verification enabled
- A Gmail App Password (see instructions below)

---

## Setting Up a Gmail App Password

The server uses Gmail's SMTP service to send email. You must use a Gmail **App Password** — not your regular Gmail password.

1. Make sure **2-Step Verification** is enabled on your Google account:
   - Go to [myaccount.google.com/security](https://myaccount.google.com/security)
   - Find **2-Step Verification** and turn it on if it isn't already

2. Generate an App Password:
   - Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
   - Type a name (e.g. `Enquiry Form`) and click **Create**
   - Google will show a **16-character password** — copy it immediately, it won't be shown again

---

## Configuring the .env File

Create a file named `.env` in the same folder as `server.js` with the following contents:

```
GMAIL_USER=your-gmail-address@gmail.com
GMAIL_PASS=abcdefghijklmnop
ADMIN_EMAIL=admin@yourcompany.com
```

| Variable      | Description                                  |
| ------------- | -------------------------------------------- |
| `GMAIL_USER`  | The Gmail address used to **send** the email |
| `GMAIL_PASS`  | The 16-character App Password (no spaces)    |
| `ADMIN_EMAIL` | The address that **receives** the enquiry    |

> ⚠️ Never share or commit the `.env` file — it contains your credentials. A `.gitignore` file is included to prevent it being accidentally uploaded to Git.

---

## Installing Dependencies

In your terminal, navigate to the folder containing `server.js` and run:

```bash
npm install express nodemailer cors dotenv
```

This only needs to be done once.

---

## Running the Server

```bash
node server.js
```

You should see:

```
Enquiry server running at http://localhost:3000
```

If any environment variables are missing from `.env`, the server will print an error message and exit rather than running with broken configuration.

---

## Stopping the Server

Press `Ctrl + C` in the terminal to stop.
