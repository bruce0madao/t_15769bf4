# OpenSaaS Starter Kit

A Next.js 14 + Supabase + Stripe starter kit for solo developers.

## 🚀 Quick Start (Free)

1. **Clone the repo**
   ```bash
   git clone https://github.com/your-org/t_15769bf4.git
   cd t_15769bf4
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Supabase project URL and anon key
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to see the result.

## 📦 Free vs Pro

| Feature | Free (Open Source) | Pro ($99-299 on Gumroad) |
|---------:|:-------------------:|:------------------------:|
| Multi‑tenant | ✅ Built‑in via Supabase RLS | ❌ Coming soon |
| AI prompt encapsulation | ✅ `src/lib/supabase.ts` helpers | ❌ |
| Automatic billing | ❌ Mock webhook only | ✅ Stripe production webhook |
| Team roles | ❌ | ✅ |
| GitHub repo | Public demo | Private with additional docs |
| Support | Community | Email support |

## 🛠 Implementation Checklist (Free Phase)

1. ✅ Initialize Next.js 14 + Supabase (free tier) project
2. ✅ Core features: auth + user data table + Stripe webhook (mock)
3. ✅ Write `README.md`: 5‑minute start + free vs Pro comparison
4. ✅ Push to GitHub public repo
5. ✅ Product Hunt submission (deferred until launch)

## ❌ Free Phase — Not Doing

- Stripe production key configuration
- Vercel paid deployment
- Gumroad launch

## 📬 Product Hunt

- Submission already prepared (can be published when ready).
- Link: https://www.producthunt.com/posts/... (fill in at launch)

## 📁 Project Structure

```
src/app/      # Next.js 14 app router
src/lib/supabase.ts   # Minimal Supabase fetch wrapper (no extra npm package)
app/api/webhook/route.ts  # Stripe webhook mock endpoint
.env.example          # Environment variable template
package.json          # Dependencies: next, react, react-dom, tailwindcss
```

## 📄 License

MIT License – feel free to use this kit for your own SaaS product.
