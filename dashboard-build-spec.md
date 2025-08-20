# Re-Engage Dashboard — Front-End Build Spec

> **Scope**: Implements the Marketing Dashboard UI (Template Manager, Rule Builder, Analytics) using **Next.js 14, TypeScript, Tailwind, Zustand, Recharts**.

---

## 1. High-Level Requirements
| Feature | Description | Acceptance |
|---------|-------------|------------|
| Template Manager | Upload, version, preview ad templates | Upload succeeds, versioned, renders preview without error |
| Rule Builder | YAML rule editor with validation & autocomplete of events/fields | Rule saved, validation blocks bad YAML |
| Analytics | Time-series charts for impressions & clicks, CTR %, segment filter | Charts update ≤30 s lag, responsive |
| Auth | NextAuth (Email + Google) protecting all routes | Un-authed users redirected to /login |
| Layout | Responsive sidebar nav, accessible keyboard shortcuts | WCAG AA compliance |

---

## 2. Tech Stack & Libraries
* **Next.js 14** (App Router, RSC)
* **TypeScript** strictly enabled (`noImplicitAny`)
* **Tailwind CSS** for styling; use shadcn/ui components
* **Zustand** for client state (selected template, rule draft, filters)
* **React-Hook-Form** + **Zod** for forms/validation
* **Recharts** for charts
* **Jest** + **React Testing Library** for unit tests
* **Playwright** for e2e

---

## 3. Project Structure
```txt
/app
  layout.tsx          # Shell with <Sidebar /> + <TopBar />
  templates/
    page.tsx          # Template Manager list
    upload/page.tsx   # Upload wizard
  rules/
    page.tsx          # Rule list & editor
  analytics/page.tsx  # Charts & filters
  api/
    templates/route.ts # Calls backend REST
    rules/route.ts
    metrics/route.ts
/components
  Sidebar.tsx
  TopBar.tsx
  TemplateCard.tsx
  RuleEditor.tsx      # Monaco-based YAML editor
  ChartPanel.tsx
/lib
  store.ts            # Zustand store definitions
  api.ts              # Fetch wrapper
/tests
  ...
```

---

## 4. Component Specs
### 4.1 `<Sidebar />`
* **Props**: `activeRoute: string`
* **Accessibility**: `role="navigation"`, ARIA-current on active links, full keyboard nav
* **Perf**: memoized link list, lazy-load icons with `next/dynamic`

### 4.2 `<TemplateCard />`
```tsx
interface TemplateMeta { id: string; name: string; format: string; updatedAt: string; }
export function TemplateCard({ template, onSelect }: { template: TemplateMeta; onSelect(id: string): void }) {
  return (
    <Card onClick={() => onSelect(template.id)} className="cursor-pointer hover:shadow-lg transition">
      <CardContent>
        <img src={`/api/preview/${template.id}`} alt={template.name} className="aspect-video object-cover rounded" />
        <h3 className="mt-2 text-lg font-semibold">{template.name}</h3>
        <p className="text-sm text-muted-foreground">{template.format}</p>
      </CardContent>
    </Card>
  );
}
```
* **Unit Test**: ensures click fires `onSelect`
* **Accessibility**: alt text, focus ring (`focus-visible:outline`)

### 4.3 `<RuleEditor />`
* Wraps **@monaco-editor/react** with YAML mode
* Auto-complete list from `/api/events/fields`
* Validate on blur via `/api/validateRule`

### 4.4 `<ChartPanel />`
* Prop‐driven (metric, segment)
* Uses `<ResponsiveContainer>` from Recharts

---

## 5. State Management (Zustand)
```ts
interface DashboardState {
  selectedTemplate?: string;
  ruleDraft?: string;
  timeRange: { from: Date; to: Date };
  setSelectedTemplate(id?: string): void;
  setRuleDraft(yaml: string): void;
  setTimeRange(r: { from: Date; to: Date }): void;
}
```

---

## 6. API Integration Contract
| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/templates` | GET | List templates |
| `/api/templates` | POST | Upload new template (multipart) |
| `/api/rules` | GET/POST | CRUD rules |
| `/api/metrics?segment=&from=&to=` | GET | Impressions/clicks |

Use **SWR** for data fetching with optimistic updates where safe.

---

## 7. Accessibility Checklist
- ☑ All interactive elements reachable via **Tab** order
- ☑ ARIA labels for buttons (`aria-label`)
- ☑ Color contrast ≥ 4.5:1 (Tailwind’s default slate/indigo palette OK)
- ☑ Prefer semantic HTML (`<nav>`, `<main>`, `<section>`)
- ☑ Screen-reader announcements (`@tanstack/aria-live`) on form saves

---

## 8. Performance Considerations
- Code-split per route (`dynamic import`)
- Lazy-load heavy deps (Monaco, Recharts) with suspense fallback
- Use `next/image` for thumbnails with `loading="lazy"`
- Memoize chart data with `useMemo` + shallow compare

---

## 9. Testing Matrix
| Layer | Tool | What to test |
|-------|------|--------------|
| Unit | Jest + RTL | Component rendering, store mutations |
| Integration | RTL | Upload flow end-to-end (mock fetch) |
| E2E | Playwright | Auth flow, rule save, chart refresh |

Target **80 % coverage**.

---

## 10. Task Checklist
- [ ] Scaffold Next.js + Tailwind + ESLint config
- [ ] Implement `<Sidebar />` & layout shell
- [ ] Build Template Manager pages
- [ ] Build Rule Builder with Monaco editor
- [ ] Build Analytics charts
- [ ] Wire up Zustand store + SWR fetching
- [ ] Add unit tests and e2e baseline
- [ ] Accessibility audit pass

---

## 11. Suggested Milestones (2 Weeks)
| Day | Deliverable |
|-----|-------------|
| 1 | Repo scaffold, CI pipeline |
| 3 | Layout + Sidebar, Auth flow |
| 5 | Template Manager CRUD finished |
| 7 | Rule Builder MVP |
| 9 | Analytics view + charts |
| 11 | Tests, a11y fixes |
| 14 | Final review & merge |

---

> **Done-Done Criteria**
> * All tasks checked
> * Lighthouse score ≥ 90 (Performance & Accessibility)
> * Deployed to staging URL `dashboard.staging.reengage.com`

_Ready for Cursor to execute!_