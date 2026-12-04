# Security Policy — सुरक्षा नीति

## Scope

Kaun Kab (kaunkab.com) is a fully static website built with Astro and hosted on GitHub Pages. It has no server, no database, no login, and stores no personal data; reading progress is kept only in the visitor's own browser.

Security issues that are in scope:

- Cross-site scripting (XSS) or HTML/script injection through article content, front matter, or site code
- Problems in the build or deploy pipeline (`.github/workflows/`, build scripts) that could let a pull request run untrusted code or alter the published site
- Leaked secrets or credentials in the repository or its history
- Vulnerable dependencies that actually affect the built site or the build process

Out of scope:

- Factual mistakes, typos, or broken links in articles — please open a normal issue or pull request for these
- Issues in GitHub Pages itself or in third-party services
- Reports that only come from automated scanners with no demonstrated impact

## Supported Versions

Only the latest version on the `master` branch — the one deployed at kaunkab.com — is supported.

## Reporting a Vulnerability

**Please do not open a public issue for a security problem.**

Report it privately through GitHub's private vulnerability reporting:

<https://github.com/iamakshaykumar/kaunkab/security/advisories/new>

Please include:

- What the problem is and where it is (page URL, file, or workflow)
- Steps to reproduce it
- What an attacker could do with it

## What to Expect

- We aim to acknowledge a report within 7 days.
- If the issue is confirmed, we will fix it as soon as we reasonably can and credit you in the fix, unless you prefer to stay anonymous.
- If we decide the report is not a security issue, we will tell you why.

## हिंदी में

अगर आपको साइट या इसके कोड में कोई सुरक्षा संबंधी कमी मिले, तो कृपया उसे सार्वजनिक issue में न लिखें। ऊपर दिए लिंक से निजी रिपोर्ट भेजें और बताएँ कि समस्या क्या है, कहाँ है, और उसे दोबारा कैसे देखा जा सकता है। हम 7 दिन के भीतर जवाब देने की कोशिश करेंगे।

लेख में तथ्य की गलती या वर्तनी की भूल सुरक्षा समस्या नहीं है — उसके लिए सामान्य issue या pull request बनाएँ।
