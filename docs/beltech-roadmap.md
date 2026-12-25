# BelTech Website Roadmap

**Goal:** deliver in 10 days, with days 11–12 as a buffer.
**Daily review:** 2 o’clock in the morning. Deploy the evening before.

## 1. What is in the design

Desktop only. No mobile or tablet frames were found on the design page.

**Home, top to bottom:** header, hero, client logos, solutions (4 cards), why Odoo and ERPNext, enterprise platforms, corporate training, flagship products, industries (tabs), BelTech impact, automation diagram, testimonials, FAQ (accordion), demo call-to-action, footer.

**Services, top to bottom:** header, hero, operations/compliance/adoption, platforms, delivery value cards, ERPNext, Odoo, custom software, automation diagram, corporate training, FAQ (columns), contact banner, footer.

### Design tokens (from the file)

| Token | Value | Likely use |
|---|---|---|
| `--primary` | `#0078B7` | Buttons, headings, footer |
| `--navy` | `#101F38` | Dark text and banners |
| `--text` | `#3B3B3B` | Body text |
| `--muted` | `#4A5567` | Secondary text |
| `--white` | `#FFFFFF` | Backgrounds |

**Fonts:** mostly Inter, plus Open Sans, Roboto, Poppins, Plus Jakarta Sans, Manrope and Noto Sans. Ask to standardise on Inter (and at most one more). Common sizes: 14, 16, 18, 30 and 48 px.

## 2. Languages and tools

| Need | Use |
|---|---|
| Language | TypeScript (frontend and backend), SQL, HTML, CSS |
| Frontend | Next.js (App Router), React, Tailwind CSS |
| Icons and motion | lucide-react, Motion |
| Forms and validation | React Hook Form, Zod |
| Backend | Node.js, Express |
| Database | PostgreSQL (Neon), Prisma |
| Email | Nodemailer with the client’s SMTP |
| Security | helmet, cors, express-rate-limit |
| Editor | VS Code with ESLint, Prettier, Tailwind IntelliSense, Prisma |
| Design | Figma (inspect spacing, export SVG/WebP) |
| Version control | Git, GitHub |
| API testing | Postman or Thunder Client |
| Testing | Chrome DevTools, Lighthouse, a real phone |
| Task tracking | GitHub Projects or Trello |
| Hosting | cPanel (confirm Node version) or Vercel for previews |

## 3. Setup

```bash
mkdir beltech && cd beltech
git init
npx create-next-app@latest client --typescript --tailwind --eslint --app --src-dir

mkdir server && cd server
npm init -y
npm i express cors helmet express-rate-limit zod nodemailer dotenv @prisma/client
npm i -D typescript tsx prisma @types/node @types/express @types/cors @types/nodemailer
npx tsc --init
npx prisma init
```

```text
beltech/
├── client/src/
│   ├── app/            # page.tsx, services/page.tsx
│   ├── components/     # layout/, ui/, home/, services/
│   ├── data/           # section text, industries, FAQs
│   └── lib/            # API helpers
└── server/
    ├── prisma/         # schema.prisma
    └── src/            # routes/, controllers/, middleware/, index.ts
```

## 4. Phases

### Phase 1: Plan and set up (Day 1)
- [ ] Confirm pages, content, hosting and whether an admin panel is needed
- [ ] Decide whether to reuse the earlier React + Vite site’s Express backend and database
- [ ] Set up the repository and deploy an empty page
- **Tools:** Figma, GitHub, hosting panel
- **Done when:** the client has a live link and a written scope

### Phase 2: Design system (Day 2)
- [ ] Add colors and fonts to Tailwind
- [ ] Build `Button`, `SectionHeading`, `Card`, `Header`, `Footer`
- [ ] Add the mobile menu
- **Done when:** the layout works at 360, 768 and 1440 px

### Phase 3: Home page (Days 3–5)
- [ ] Day 3: hero, logos, solutions, platforms
- [ ] Day 4: training, products, industry tabs
- [ ] Day 5: impact, automation, testimonials, FAQ, call-to-action
- **Tools:** `next/image`, `next/font`, Motion
- **Done when:** all sections match Figma and stack well on a phone

### Phase 4: Services page (Day 6)
- [ ] Reuse header, footer, FAQ, automation and training components
- [ ] Build the platform and implementation sections
- **Done when:** all internal links work

### Phase 5: Backend and database (Days 7–8)
- [ ] Tables: `consultation_requests` (id, name, email, phone, company, message, status, created_at)
- [ ] `POST /api/consultations` and `GET /api/health`
- [ ] Zod validation, rate limit, CORS, error handling
- [ ] Email notification and success/error states in the form
- [ ] Keep secrets in `.env`, never in Git
- **Done when:** a submission is saved and the email arrives

### Phase 6: Quality (Day 9)
- [ ] Mobile and tablet fixes
- [ ] Keyboard navigation, contrast, image alt text
- [ ] Test Chrome, Firefox and a real phone

### Phase 7: Launch (Day 10)
- [ ] Page titles, descriptions, sitemap, robots, social preview
- [ ] Lighthouse check, aiming for 90+
- [ ] Production deploy with HTTPS and database backup

### Phase 8: Handover (Days 11–12)
- [ ] Apply client feedback
- [ ] Write a README and short user guide
- [ ] Propose phase two: blog or admin dashboard

## 5. Fix in the design before launch
- Replace lorem ipsum testimonials
- Give the three “API & Payment Sync” chips on Services their correct labels
- Match header and footer navigation (“Learn”; “Our Works” vs “Projects”)
- Get designs for menu pages beyond Home and Services, if they are in scope
- Isolate the public demo account and keep real data out of it

## 6. Daily routine
1. Pick the day’s tasks.
2. Build in small parts and commit often.
3. Check mobile.
4. Deploy and test the live link.
5. Write the report:

```text
Day __ of 10
Done:
Live link:
Next:
Need from you:
```

## 7. Using Antigravity with the Figma design

Give the agent **both**: the Figma link for exact values and screenshots for the visual check. A pasted link alone is not enough; the agent needs the Figma MCP connection to read it.

### Connect Figma
1. Open `~/.gemini/config/mcp_config.json` (Windows: `%USERPROFILE%\.gemini\config\mcp_config.json`), or use **Manage MCP Servers → View raw config**.
2. Add this entry (keep any servers already there):

```json
{
  "mcpServers": {
    "figma": { "serverUrl": "https://mcp.figma.com/mcp" }
  }
}
```

3. Refresh, choose **Authenticate**, and sign in with the Figma account that can open the client’s file.

### Watch the call limit
Starter plans and View or Collab seats get only about **20 tool calls a month**. Dev or Full seats on paid plans get far more. Check which plan applies before relying on it.

### Screenshot workflow (works without MCP)
- Export one section at a time as PNG (2x) into `docs/design/`, for example `home-01-hero.png`. A whole-page image is too small to read.
- Export logos and icons as SVG, photos as PNG or JPG, into `client/public/`.
- Note the width, fonts, colors and spacing from Figma.

### Prompt for each section
```text
Read AGENTS.md first.
Build only the Home hero section.
Figma frame: <link to that frame>
Screenshot: docs/design/home-01-hero.png
Use Next.js, TypeScript and Tailwind with our design tokens.
Reuse components in src/components. Make it work at 360, 768 and 1440 px.
Show me your plan before editing. Do not commit or push.
```
To copy a frame link: right-click the frame → **Copy link to selection**.

### AGENTS.md (put in the repository root)
```text
- Stack: Next.js, TypeScript, Tailwind, Express, PostgreSQL, Prisma
- Work on one task at a time; change only related files
- No new packages without asking
- Never read out, print or commit secrets
- Never commit, push or merge without my approval
- Run lint and build before saying a task is done
```

## 8. Git and GitHub workflow

**Repository:** private, with the client’s permission for who can see it.

**Branches:** `main` (live), `develop` (tested work), `feature/<task>` (one section or fix).

**`.gitignore` before the first commit:**
```text
node_modules/
.next/
dist/
.env
.env.*
!.env.example
```

**First push** (create an empty GitHub repository first):
```bash
git add .
git commit -m "chore: initial project setup"
git branch -M main
git remote add origin https://github.com/beltechsolns/BelTech-Website-FS.git
git push -u origin main
git switch -c develop
git push -u origin develop
```

**Every task:**
```bash
git switch develop
git pull
git switch -c feature/home-hero
# build and test
git status
git diff
git add <files>
git commit -m "feat(home): add hero section"
git push -u origin feature/home-hero
```
Then open a pull request into `develop`, read every changed line (especially AI-written code), check lint and build, and merge.

**Release:** open a pull request from `develop` into `main`, merge, then tag:
```bash
git switch main
git pull
git tag -a v1.0.0 -m "First release"
git push origin v1.0.0
```

**Commit types:** `feat`, `fix`, `style`, `refactor`, `docs`, `chore`.

**Safety rules**
- Never force-push `main` or `develop`.
- If a secret is pushed, change the secret immediately; deleting the file is not enough.
- Undo a shared commit with `git revert <hash>`.
- Turn on branch protection if your GitHub plan allows it for private repositories.
- Track each task as a GitHub Issue and write `Closes #3` in the pull request (it closes on merge to the default branch, so set that to `develop`).
- Later, add GitHub Actions to run lint and build on each pull request.
