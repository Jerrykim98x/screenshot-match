<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Domain types live in `src/types/saju.ts`; pages and components import them from there. Why: one contract for the future engine, AI and database.
- Pages get analysis content only through `src/lib/saju/saju-service.ts`. No saju calculation, AI call or payment logic inside UI components. Why: the service bodies will be swapped for server calls later.
- Form rules are pure functions in `src/lib/saju/birth-form.ts`, tested in `src/test/birth-form.test.ts`. Why: reusable on a server and testable without React.
- Visitor birth info is read and written only through `useBirthInfo` (`src/lib/saju/birth-store.tsx`). Why: storage can move from sessionStorage to accounts without touching pages.
- Copy and sample content live in `src/data/`; sample payloads carry `isSample: true` and screens showing them render `SampleNotice` or `SampleBadge`. Why: samples must never read as real results.
- Components: `components/brand` (mascot, ornaments, notices), `components/layout` (header, footer, containers), `components/saju` (form and report pieces); routes only compose them. Why: reuse and consistent look.
- Mascot images go through `<Fox pose>`; add new poses there as assets. Why: one consistent character.
- Colors, shadows and fonts are tokens in `src/styles.css`; use `variant="brand" | "gold" | "soft"` and `size="xl" | "touch"` buttons for primary actions. Why: 48px+ touch targets and one palette.
- No API keys or other secrets in browser code. Why: owner requirement.
