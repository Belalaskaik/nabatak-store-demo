# Nabatak store design demo

A clickable design demo of [nabatak.sa](https://nabatak.sa/) built only from features that can be
published on the store's current Zid plan: theme sections, Google Tag Manager blocks, a custom page
for the «اختر بذرتك» seed finder, and product content.

- Products, prices and photos: snapshot of nabatak.sa on 26 Oct 2026 (167 products).
- The cart is a demo kept in your browser; orders are placed on [nabatak.sa](https://nabatak.sa/).
- Finder recommendations are a demo until the agronomist-approved planting calendar is ready.
- `finder-season.html` («اختر بذرتك», the only product finder; `finder.html` forwards here): asks the region (13 regions; Makkah, Asir and Al-Baha split into
  lowland/mountain), where exactly (balcony, roof, garden, greenhouse, farm, nursery), sun and timing, then only offers
  crops whose sowing window is open in that climate zone this month. Windows come from `assets/js/season-kb.js`, a copy of
  the DRAFT `finder/data/kb.json` in the Nabatak repo. Add `?date=2027-03-15` to preview another month.
- Pages are marked `noindex` so the demo doesn't compete with the real store in search.
