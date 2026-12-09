# Population map

## What it does

Interactive **美国华裔人口** explorer (`#population-map`):

- SVG / canvas state map with population coloring
- State `<select>` fallback (`#state-select`)
- Detail panel for state name, count, source notes (`#state-name`, `#state-number`, `#state-info`, `#state-source`)
- New York deep-dive toggle (`#ny-toggle`, `#ny-explore`)
- Loading state (`#map-loading`) when external data is slow or missing

## Behavior

Visitors pick a state on the map or from the dropdown to see Chinese-population figures and short context. Numbers are not claimed to be complete when remote data fails to load.

## Dependencies / risks

- Some census-related payloads are embedded or fetched; failed loads must degrade gracefully.
- Treat map figures as orientation, not an authoritative live census product.
