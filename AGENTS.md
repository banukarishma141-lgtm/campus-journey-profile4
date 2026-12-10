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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Portfolio copy and the portrait URL live in `src/content/portfolio.server.ts` and reach the page only through the gated `getPortfolio` server function in `src/lib/gate.functions.ts`; never import them into a route, component or head(). Why: the site is password-locked, and anything imported client-side ships to locked visitors.
- Only `src/content/site.ts` (the owner's name) is public copy. The lock uses the `SITE_PASSWORD` and `SESSION_SECRET` secrets; password comparison stays in `src/lib/gate.server.ts`. Why: one shared password gate, no accounts.
- The accent color is the `brand` / `brand-soft` tokens in `src/styles.css`; shadcn's `accent` stays a neutral hover surface. Why: shadcn components use `accent` for hover backgrounds.
- The site is dark-only: `className="dark"` on `<html>` in `src/routes/__root.tsx`, colors from the `.dark` block in `src/styles.css`. Why: the owner asked for a dark theme; no theme switch exists.
- The resume PDF is a CDN asset (`src/assets/karishma-resume.pdf.asset.json`) whose URL is exported from `src/content/portfolio.server.ts` and sent only by `getPortfolio`; replace the file by uploading a new asset and swapping the pointer. Why: same gating as the portrait, and a same-origin URL lets the `download` attribute save it.
