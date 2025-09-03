import React, { useEffect } from 'react';
import { Button, Typography, Container, Box, Paper } from '@mui/material';

/*
  File: TermsPrivacyComponents.jsx
  Purpose: Two simple standalone pages (Terms and Privacy) and an example LoginCard
  which opens them in a new tab/window and listens for the "agree" message.

  How it works:
  - The LoginCard opens a new tab using window.open(...).
  - The opened page (TermsPage / PrivacyPage) will send a postMessage back to the opener
    when the user clicks "Agree & Confirm", then attempt to close itself.
  - The LoginCard listens for that postMessage and can react (e.g. show a toast,
    update state, or navigate). This keeps the original page in control of what
    happens after the user agreed.

  Note: Some browsers may block window.close() on tabs not opened by window.open.
  Because LoginCard uses window.open, the close() call should succeed. If the
  page is opened directly (no opener) the Agree button will fall back to
  navigating back (history.back()).
*/

/***********************
 * Terms / Privacy Pages
 ***********************/

function sendAgreeToOpener(kind = 'terms') {
  try {
    if (window.opener && !window.opener.closed) {
      // Structured message so opener can identify the response
      window.opener.postMessage({ type: 'AGREE_CONFIRM', page: kind }, '*');
      // Try to close this tab/window (works when opened by window.open)
      window.close();
    } else {
      // No opener (user opened directly) — go back in history as a fallback
      if (window.history && window.history.length > 1) {
        window.history.back();
      } else {
        // Last fallback: navigate to the site's root
        window.location.href = '/';
      }
    }
  } catch (e) {
    console.error('Failed to send message to opener or close window', e);
    // fallback navigation
    window.location.href = '/';
  }
}

export function TermsPage() {
  React.useEffect(() => {
    document.title = "Resturant-Terms of Service"; 
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Terms of Service
        </Typography>

        <Typography variant="body1" paragraph>
          Welcome to our Terms of Service. Please read carefully. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit. Integer posuere erat a ante.
        </Typography>

        <Box textAlign="center" sx={{ mt: 4 , color:'white'}}>
          <Button variant="contained" onClick={() => sendAgreeToOpener('terms')} sx={{color:'white' , textTransform:'none'}}>
            Agree & Confirm
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export function PrivacyPage() {
  React.useEffect(() => {
    document.title = "Resturant-Privacy Policy"; 
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Privacy Policy
        </Typography>

        <Typography variant="body1" paragraph>
          This Privacy Policy explains how we collect and use personal information. Lorem ipsum dolor
          sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.
        </Typography>

        <Box textAlign="center" sx={{ mt: 4 ,color:'white'}}>
          <Button variant="contained" onClick={() => sendAgreeToOpener('privacy')} sx={{color:'white' , textTransform:'none'}}>
            Agree & Confirm
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}


/***********************
 * Example LoginCard
 ***********************/

export default function LoginCard() {
  useEffect(() => {
    // Listen to messages from the terms/privacy pages.
    const handler = (event) => {
      // IMPORTANT: In production, check event.origin to be sure the message comes from
      // a trusted origin. For demo purposes we accept any origin.
      const data = event.data || {};
      if (data && data.type === 'AGREE_CONFIRM') {
        // data.page === 'terms' or 'privacy'
        const page = data.page || 'unknown';
        // Do whatever you need when user agreed: update state, show toast, close dialog, etc.
        // Example: simple alert (replace with MUI Snackbar or app-level handler)
        alert(`User agreed to ${page === 'terms' ? 'Terms of Service' : 'Privacy Policy'}`);
      }
    };

    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  // Helper that opens a new tab (ensures opener exists)
  function openInNewTab(path, name) {
    // If your app uses router paths (e.g. /terms), build a full URL. Here we create
    // a URL relative to current origin so the opened page belongs to the same origin
    const url = new URL(path, window.location.href).toString();
    // Use window.open (not anchor target="_blank") so the new tab has window.opener
    window.open(url, name, 'noopener=false');
  }

  return (
    <Paper elevation={2} sx={{ p: 4, maxWidth: 420, margin: '40px auto' }}>
      <Typography variant="h6" textAlign="center" gutterBottom>
        {/* Login title */}
        Sign in
      </Typography>

      {/* Your existing Terms text (you provided earlier) */}
      <Typography
        variant="caption"
        sx={{ fontSize: '14px', textAlign: 'center', color: '#969BA7', pt: 5 }}
      >
        By logging in, I agree to the{' '}
        <Box component="span" sx={{ color: '#2261FF', cursor: 'pointer', textDecoration: 'none' }} onClick={() => openInNewTab('/terms', 'TermsOfService')}>
          Terms of Service
        </Box>{' '}
        and{' '}
        <Box component="span" sx={{ color: '#2261FF', cursor: 'pointer', textDecoration: 'none' }} onClick={() => openInNewTab('/privacy', 'PrivacyPolicy')}>
          Privacy Policy
        </Box>
        .
      </Typography>

      {/* The rest of your login UI goes here (inputs, submit, etc.) */}

    </Paper>
  );
}

/*
  Usage notes:
  - If you're using a router (react-router), create routes for /terms and /privacy
    that render <TermsPage /> and <PrivacyPage /> respectively.

  Example (react-router v6):

  import { BrowserRouter, Routes, Route } from 'react-router-dom';
  import LoginCard, { TermsPage, PrivacyPage } from './TermsPrivacyComponents';

  function App() {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginCard />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
        </Routes>
      </BrowserRouter>
    );
  }

  export default App;

  Security reminder: validate event.origin in the message handler in production.
*/
