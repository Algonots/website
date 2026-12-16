# algonots.com

The Algonots website: Home, Work, Engagement and Connect. Built with Next.js 16 (App Router).

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY
npm run dev                  # http://localhost:3000
```

`npm run build` makes a production build; `npm run lint` checks the code.

## Change the words

All copy and project data live in [`content/site.ts`](content/site.ts): the home headline, the 13 projects, the three engagement models and the Connect form. Edit there; the pages update on their own.

- A project with `placeholder: true` shows "Details coming" until it has a write-up.
- Text marked `confirm: true` gets a brown highlight so it stands out until it is signed off.
- Add `quote: "..."` to a project to replace the "Client quote coming." placeholder.

Styles are in [`app/globals.css`](app/globals.css), with the colours as variables at the top. The favicon and app icons are the existing ones in `public/`.

## Pages

| URL | What it is |
| --- | --- |
| `/` | One-screen home with the moving wall of project names |
| `/work`, `/work/<project>` | Project explorer; every project has its own link, e.g. `/work/xylo` |
| `/engagement` | The three ways to work with us |
| `/connect` | Contact form |


## Contact form email

The form posts to `/api/contact`, which emails the enquiry through [Resend](https://resend.com). Replying to that email goes straight to the person who wrote in.

1. Create a Resend account and an API key.
2. Set these in the hosting dashboard (and in `.env.local` for local work):
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`: where enquiries go (default `akshaya@algonots.com`)
   - `CONTACT_FROM_EMAIL`: the sender
3. To send from an `@algonots.com` address, add the domain in Resend and copy the DNS records it gives you into GoDaddy (Domain → DNS). Until then, leave the sender as `onboarding@resend.dev`; Resend only delivers those to the email that owns the Resend account, so sign up with the address in `CONTACT_TO_EMAIL`.

If the key is missing, the form tells visitors to email akshaya@algonots.com instead of failing silently.

## Deploy

Works as-is on Vercel or Netlify: import the repo, keep the default Next.js settings, add the environment variables above, then point the GoDaddy domain at the host using the DNS records the host shows you.
