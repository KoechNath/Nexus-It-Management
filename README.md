# NEXUS IT

NEXUS IT is a portfolio frontend for IT operations workflows. It uses Next.js App Router, TypeScript, Tailwind CSS, shadcn-style UI components, Radix UI Slot, Lucide icons, Recharts, React Hook Form and Zod. The dashboard sections are client-side views within the root route; the app does not connect to a backend or shared database.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use `npm run build` to create a production build, `npm run start` to serve it, `npm run typecheck` for TypeScript validation, and `npm run lint` for ESLint.

## Verify workflows

```bash
npm run test:e2e
```

The Playwright suite checks ticket, asset and employee workflows, local storage persistence, analytics export, knowledge base article creation, settings, responsive navigation and the not-found route. It uses Microsoft Edge when installed at its standard Windows location; otherwise install Playwright Chromium with `npx playwright install chromium`.

## Included workflows

- Dashboard with ticket summaries, trend charts, activity and support team views.
- Searchable and filterable tickets with validated create/edit forms, details, assignment, status changes and deletion.
- Asset inventory with search, filters, validated registration/edit forms, assignment, warranty information and deletion.
- Employee directory with profiles, assigned equipment and ticket history, plus validated add/edit and delete actions.
- Analytics with performance charts, report filters and CSV export.
- Profile, appearance and notification preferences.
- Searchable knowledge base with article previews and local article creation.

Application records, knowledge base additions and preferences are stored in the current browser's local storage. Data is local to that browser and is not shared across users or devices.
