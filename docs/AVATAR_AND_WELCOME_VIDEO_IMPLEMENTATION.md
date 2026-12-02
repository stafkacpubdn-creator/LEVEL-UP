# Avatar Identity & Welcome Video — Implementation Notes

## Agreed identity choices

- EXPLORER — The Discoverer
- SCHOLAR — The Thinker
- COMMUNICATOR — The Connector
- CREATOR — The Maker
- STRATEGIST — The Planner

Avatar choice is separate from assessment archetype results.

## Realistic 3D direction

The approved art direction is Realistic 3D Human with consistent facial identity and body proportions across customization. Modular options include hair, mustache, beard, stubble/goatee, glasses, earrings, headwear, outfits, and expressions. Accessories and outfits do not affect assessment results.

Current code contains identity/customization choices and the welcome flow scaffolding. It does not yet contain finished realistic 3D character models, rigs, or rendered assets.

## Welcome video slots

The code prepares ten local MP4 slots (five archetypes x male/female presentation). Files are expected under `public/assets/welcome/`; posters under `public/assets/welcome/posters/`. The initial status is `coming_soon`. Do not autoplay. Nickname is displayed in the UI and does not require a personalized video render.

Produce each video once. Do not create separate clips for every outfit or accessory combination.
