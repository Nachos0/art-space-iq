# Art Space IQ

[Visit the café site](https://art-space-iq-demo.vercel.app/)

Art Space is a café and gallery website. You can check what's on, browse the artwork and look at the menu. Try switching languages to see how the layout changes for Arabic.

I started with a [UI prototype](https://github.com/Nachos0/art-space-ui-prototype). This version adds Supabase so the café can update its listings from the admin page.

## Local setup

Run `pnpm install` and follow the [Supabase setup notes](SUPABASE_SETUP.md) for a project of your own. Put these two values in `.env.local`.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Run `pnpm dev` and open [localhost:3000](http://localhost:3000).
