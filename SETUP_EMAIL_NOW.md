# 🚀 Quick Email Setup - 2 Minutes

Your contact form is working but needs the Web3Forms access key to send emails!

## Step-by-Step (2 Minutes):

### 1. Get Your Free Access Key

1. Open your browser and go to: **https://web3forms.com/**
2. Click the big **"Create Your Access Key"** button
3. Enter your email: **tripthee.k.dev@gmail.com**
4. Click **"Create Access Key"**
5. Check your email inbox for verification
6. Click the verification link in the email
7. You'll see your access key (looks like: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)
8. **Copy the access key**

### 2. Add the Key to Your Project

Open your terminal in the `portfolio-website` folder and run:

```bash
# Create .env.local file with your access key
echo "NEXT_PUBLIC_WEB3FORMS_KEY=paste-your-key-here" > .env.local
```

Or manually:
1. Create a new file named `.env.local` in the `portfolio-website` folder
2. Add this line (replace with your actual key):
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-actual-access-key-here
   ```
3. Save the file

### 3. Restart Your Dev Server

```bash
# Press Ctrl+C to stop the current server
# Then start it again:
npm run dev
```

### 4. Test It!

1. Go to http://localhost:3000/#contact
2. Fill out the contact form
3. Click "Send Message"
4. Check **tripthee.k.dev@gmail.com** - you should see the email!

---

## That's It! 🎉

Your contact form will now send emails directly to your Gmail inbox!

---

## Troubleshooting

**Still not receiving emails?**

1. Check your **spam folder** in Gmail
2. Make sure you **verified your email** on Web3Forms
3. Check that the `.env.local` file is in the **portfolio-website** folder (not inside app or components)
4. Make sure you **restarted the dev server** after creating .env.local
5. Check the access key has **no extra spaces** before or after it

**File location should be:**
```
portfolio-website/
├── .env.local          ← File should be here!
├── app/
├── components/
├── package.json
└── ...
```

---

## Alternative: Quick Test with Mailto

If you want to test immediately without setup, the form will also open your email client automatically if Web3Forms isn't configured. Just try submitting the form - your email app will open with everything pre-filled!
