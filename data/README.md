# Adding a solar provider

Edit `data/providers.json`. Copy an existing object and give it a new `id` and `slug`.

Rules:

- Use a phone number you have checked on the company's own site, a public register, or a listing the business confirmed. Do not invent a number.
- Set `epraVerified` to `true` only after the company appears on the live EPRA solar contractor register, and copy the class and licence number from that register.
- If the class is not confirmed, leave `epraVerified` false and `epraClasses` empty. The site will show "Unverified — Claim to Add EPRA #".
- `services` must use these ids: `installation`, `inverter-repair`, `maintenance`, `water-heaters`, `pumps`, `commercial`.
- `countiesServed` should use any of Kenya's 47 county names, such as `Nairobi`, `Turkana`, or `Kisumu`, or `Nationwide` if the firm serves the whole country.
- `phone` and `whatsapp` are digits only, starting with `254`.

The app loads this file into its database the first time it starts, and adds any new `id` that is not already stored. To refresh a starter listing after the database already exists locally, stop the dev server and delete the `.pglite` folder.
