# Netrapal website

Plain HTML, CSS and JavaScript. No build step, libraries, trackers or cookies.

## Publish on GitHub Pages

1. Create a GitHub repository. On a free plan it must be public.
2. Upload everything in this folder so that `index.html` is at the top level.
3. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`.
4. On the same page, set **Custom domain** to `www.netrapal.com`. Do this before changing DNS.
5. At your domain registrar, add these records. Leave any MX and TXT records alone, because they run your email.

   | Type  | Name  | Value                     |
   |-------|-------|---------------------------|
   | CNAME | `www` | `YOUR-USERNAME.github.io` |
   | A     | `@`   | `185.199.108.153`         |
   | A     | `@`   | `185.199.109.153`         |
   | A     | `@`   | `185.199.110.153`         |
   | A     | `@`   | `185.199.111.153`         |

6. When GitHub finishes its DNS check, turn on **Enforce HTTPS**. DNS and the certificate can take up to a day.

## Preview on your computer

Run `python3 -m http.server` in this folder and open http://localhost:8000.

## Contact form

GitHub Pages can't receive or send messages. The form therefore writes an email in the visitor's own email app, and the visitor presses send. "Open in Gmail" and "Copy message" cover people with no email app set up.

To change the address, replace `info@netrapal.com` in `index.html` and `contact.js`.

### Switching to a form service later

Pick a service that accepts JSON posts from a browser, then:

1. In `contact.js`, set `FORM_ENDPOINT` to the URL the service gives you.
2. In the `Content-Security-Policy` line of `index.html`, change `connect-src 'none'` to the service's origin, such as `connect-src https://forms.example.com`.

The button becomes "Send message". If sending fails, visitors still get the email options.

## Security

- The Content-Security-Policy line allows only this site's own files. Inline scripts, inline styles and outside resources are blocked.
- GitHub Pages doesn't let you set HTTP headers, so protections that need one (such as blocking other sites from framing this page) aren't available there.
- Turn on two-factor authentication for GitHub and your domain registrar.

## Font

Schibsted Grotesk, served from this site under the SIL Open Font License (`fonts/LICENSE.txt`).
