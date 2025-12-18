# 🎅 Google API Setup Instructions 🎅

To enable Google Sign-In on your Christmas website, you need to set up a Google Cloud project and get a Client ID.

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google Identity** API

## Step 2: Configure OAuth Consent Screen

1. Go to **APIs & Services** > **OAuth consent screen**
2. Choose **External** user type
3. Fill in required fields:
   - App name: "Worst Christmas Website"
   - User support email: Your email
   - Developer contact: Your email
4. Add scopes: `email`, `profile`, `openid`
5. Add test users (optional for development)

## Step 3: Create OAuth 2.0 Credentials

1. Go to **APIs & Services** > **Credentials**
2. Click **Create Credentials** > **OAuth 2.0 Client IDs**
3. Choose **Web application**
4. Add authorized origins:
   - `http://localhost:3000` (for local development)
   - `https://your-vercel-domain.vercel.app` (for production)
5. Copy the **Client ID**

## Step 4: Update Your Code

Replace `YOUR_GOOGLE_CLIENT_ID` in `script.js` with your actual Client ID:

```javascript
const GOOGLE_CLIENT_ID = 'your-actual-client-id-here.apps.googleusercontent.com';
```

## Step 5: Test Locally

1. Run your website locally: `python3 -m http.server 3000`
2. Open `http://localhost:3000`
3. Click the Google Sign-In button
4. Complete the OAuth flow

## Step 6: Deploy to Vercel

1. Update the authorized origins in Google Cloud Console to include your Vercel domain
2. Deploy your updated code to Vercel
3. Test the Google Sign-In on the live site

## Security Notes

- Never commit your Client ID to public repositories if it's sensitive
- Use environment variables for production deployments
- The current implementation is for demonstration - add proper error handling for production use

## What the Integration Does

- **Detects Login**: Shows which Google account is signed in
- **Displays Email**: Shows the user's email address on the page
- **Christmas Greeting**: Welcomes users with their email
- **Sign Out**: Allows users to sign out with a Grinch message

The Google API integration adds a fun personalized element to your terrible Christmas website! 🎄💥
