/**
 * Where a detailing page's pictures live.
 *
 * Data files name each picture by file ("tier-gold.webp"). A hand-built page
 * keeps them next to itself in public/<slug>/; a site the Replymint site
 * maker built keeps them in Replymint's file store and sets `assets` to that
 * folder's address. A name that is already a full address ("https://..." or
 * "/shared/...", or a data: picture) is left alone, so a site can mix them.
 *
 * Returns a copy of the data with every picture field made a full path, plus
 * `asset.icon` and `asset.icon96` for the tab icon and the header logo.
 */

const full = (base, v) => (typeof v !== "string" || !v || /^(https?:)?\/\//.test(v) || /^data:image\//.test(v) || v.startsWith("/") ? v : base + v);

export function resolveAssets(data) {
  const d = structuredClone(data);
  const base = typeof d.assets === "string" && d.assets ? (d.assets.endsWith("/") ? d.assets : d.assets + "/") : `/${d.slug}/`;
  d.asset = { icon: full(base, d.icons?.png ?? "icon.png"), icon96: full(base, d.icons?.small ?? "icon-96.webp") };
  // every named picture (heroLogo, about, hero, and the landscaping page's about2)
  for (const k of Object.keys(d.images ?? {})) if (d.images[k]?.file) d.images[k].file = full(base, d.images[k].file);
  for (const s of [...(d.services?.items ?? []), ...(d.services?.groups ?? []).flatMap((g) => g?.items ?? [])]) if (s.photo) s.photo = full(base, s.photo);
  // the handyman page's rooms, where one has a photo of theirs
  for (const r of d.rooms?.items ?? []) if (r.photo) r.photo = full(base, r.photo);
  // the photo-first handyman page: the wall of jobs
  for (const j of d.jobs?.items ?? []) if (j.photo) j.photo = full(base, j.photo);
  // the remodeler's page: its rooms, its steps, and a pair of the same spot
  for (const i of [...(d.plan?.items ?? []), d.plan?.whole, ...(d.steps?.items ?? [])]) if (i?.photo) i.photo = full(base, i.photo);
  if (d.reveal?.before) Object.assign(d.reveal, { before: full(base, d.reveal.before), after: full(base, d.reveal.after) });
  // and the owner's face on its hero, a broken and a fixed thing of theirs in its steps (the tree page: the tree asked about and the job done)
  for (const o of [d.hero?.face, d.steps?.broken, d.steps?.fixed, d.steps?.ask, d.steps?.done]) if (o?.file) o.file = full(base, o.file);
  // the painting page's photo panel beside the service rows
  if (d.services?.panel?.file) d.services.panel.file = full(base, d.services.panel.file);
  for (const k of ["why", "band", "claim"]) if (d[k]?.photo?.file) d[k].photo.file = full(base, d[k].photo.file);
  for (const p of d.results?.photos ?? []) {
    p.before = full(base, p.before);
    p.after = full(base, p.after);
  }
  for (const t of d.packages?.tiers ?? []) {
    if (t.image) t.image = full(base, t.image);
    if (t.photo) t.photo = full(base, t.photo);
  }
  for (const v of d.social?.tiktok?.videos ?? []) v.file = full(base, v.file);
  for (const g of d.gallery?.photos ?? []) g.file = full(base, g.file);
  // the photo under "How it works" (landscaping)
  for (const s of d.season?.tabs ?? []) if (s?.photo?.file) s.photo.file = full(base, s.photo.file);
  if (d.steps?.photo?.file) d.steps.photo.file = full(base, d.steps.photo.file);
  for (const st of d.steps?.items ?? []) if (st?.photo?.file) st.photo.file = full(base, st.photo.file);
  // the landscapers' page: a before and after, one bed in several mulch colours
  for (const k of ["before", "after"]) if (typeof d.pair?.[k] === "string") d.pair[k] = full(base, d.pair[k]);
  for (const m of d.mulch?.items ?? []) for (const k of ["photo", "chip"]) if (m?.[k]) m[k] = full(base, m[k]);
  for (const c of d.papers?.items ?? []) if (c?.file) c.file = full(base, c.file);
  // the fresh pressure washing page: a before and after beside the story, and step photos by file name
  for (const p of [d.hero?.pair, d.intro?.pair]) for (const k of ["before", "after"]) if (p?.[k]) p[k] = full(base, p[k]);
  for (const st of d.steps?.items ?? []) if (typeof st?.photo === "string" && st.photo) st.photo = full(base, st.photo);
  // a full site's other pages (scripts/site-pages.mjs): more work photos, page heads, service pages
  for (const g of d.gallery?.more ?? []) g.file = full(base, g.file);
  for (const h of Object.values(d.pageHeads ?? {})) if (h?.photo?.file) h.photo.file = full(base, h.photo.file);
  // the home page's before/after pairs (pressure-washing `proof`)
  for (const it of d.proof?.items ?? []) for (const k of ["before", "after"]) if (it?.pair?.[k]?.file) it.pair[k].file = full(base, it.pair[k].file);
  // the big before and after photo (pressure-washing `wash`)
  for (const w of [d.wash?.first, ...(d.wash?.items ?? [])]) for (const k of ["before", "after", "thumb"]) if (w?.[k]) w[k] = full(base, w[k]);
  for (const g of d.gallery?.groups ?? []) for (const ph of g.photos ?? []) ph.file = full(base, ph.file);
  // the remodelers' page (works): photos that go round, the projects, how one goes
  for (const x of [...(Array.isArray(d.strip) ? d.strip : []), ...(d.goes?.items ?? []), ...(d.projects?.items ?? [])]) for (const ph of [x?.photo, ...(x?.photos ?? [])]) if (ph?.file) ph.file = full(base, ph.file);
  if (d.area?.map?.file) d.area.map.file = full(base, d.area.map.file);
  for (const c of d.creds ?? []) if (c?.file) c.file = full(base, c.file);
  for (const b of d.badges?.items ?? []) if (b?.file) b.file = full(base, b.file);
  // a standard page's own sections (pageHeads[key].top / .sections / .after) carry photos like extra pages' sections
  const headSections = Object.values(d.pageHeads ?? {}).flatMap((h) => [...(h?.top ?? []), ...(h?.sections ?? []), ...(h?.after ?? [])]);
  for (const x of [...(d.extraPages ?? []), ...(d.area?.pages ?? []), { sections: headSections }]) {
    if (x?.photo?.file) x.photo.file = full(base, x.photo.file);
    for (const s of x?.sections ?? []) {
      if (s?.photo?.file) s.photo.file = full(base, s.photo.file);
      for (const ph of s?.photos ?? []) ph.file = full(base, ph.file);
      // a before/after pair in a section (pressure-washing)
      for (const k of ["before", "after"]) if (s?.pair?.[k]?.file) s.pair[k].file = full(base, s.pair[k].file);
    }
  }
  for (const s of d.services?.items ?? []) {
    const pg = s.page;
    if (!pg) continue;
    for (const k of ["photo", "hero"]) if (pg[k]?.file) pg[k].file = full(base, pg[k].file);
    for (const ph of pg.photos ?? []) ph.file = full(base, ph.file);
  }
  if (d.hero?.side?.car) d.hero.side.car = full(base, d.hero.side.car);
  return d;
}
