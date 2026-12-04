# Trading Card Collector Simulator — design conversation & engineering brief

Status: discovery / proposed new game, not an implementation commitment.  
Existing project: Jugendklub Lieberose / The Fightzone. Keep this concept separate from the existing game's mechanics and deployment until a decision is made.

## 1. Original idea (German, from the supplied voice-message transcription)

The following is the original source for the design discussion. It is an automated transcription, not a verified verbatim recording. The audio itself and private transcription-service links are intentionally not included in this public repository.

> Ja gut, okay, dann ist ja gar nicht schlimm. War ja nur eine Frage. Und halt wie gesagt, das, also ich habe mir das halt schon so ausgedacht, aber ich weiß halt nicht, so ob, also es sollen ja Karten sein und ob das Spiel dann eventuell halt direkt die Karten regenerier, äh, generieren kann oder ob wir da wirklich für jede einzelne Karte ein einzelnes Design reinsetzen müssen.
>
> Auf jeden Fall soll halt so ein Spiel sein, wo man entweder, das weiß ich noch nicht, einen Shop hat, wo man die Karten wiederum verkaufen kann oder wo man einfach nur einen Tisch hat, wo man sich ransetzt und dann kann man halt entweder ein Menü öffnen, wo man Packs kauft. Desto besser das Pack, desto bessere Karten und desto teurer natürlich.
>
> Oder und dann soll es halt noch ein Menü geben, wo man seinen eigenen Hefter hat und diesen Hefter kannst du halt öffnen und dort kannst du deine Karten, die du halt gezogen hast, reinpacken. Und, äh, wenn du Packs gekauft hast, wenn du gerade Packs im Besitz hast, sollen die so auf deinem Tisch an der Seite liegen und du sollst immer auf ein Pack draufklicken können.
>
> Dann sollst du es in die Hand nehmen können oder ha, halt in der Hand haben. Dann sollst du noch mal klicken können, dann hast du es geöffnet und dann kannst du halt pro Klick immer eine Karte sehen, ziehst die halt raus und diese Karten hast du am Ende im Inventar. Die kannst du dann in deinen Hefter packen und dann sind deine Karten drinnen.
>
> Und wie gesagt, entweder wir machen auch so, dass halt man, dass man einen Laden hat, wo man diese Karten wiederum verkaufen kann, um Geld zu verdienen. Oder wir machen halt so, dass man halt einfach nur so einen Tisch hat, wo man dann die Karten maybe vielleicht online reinstellen kann so und da verkaufen kann, so in der Art wie so ein Shopping, wie halt so eine Shopping-Website bloß im Spiel.
>
> Oder halt, ähm, dass die einfach Geld pro Sekunde machen.

## 2. Interpretation and scope

The central hypothesis is that **the economy itself is the game**: collecting, discovering, keeping, selling, reinvesting and progressing. The latest description does not specify card battles, decks, opponents, or tournaments. Earlier brainstorming about fantasy creatures, plants, teleportation, time travel and physical cards remains possible content, not mandatory gameplay.

Source requirements:
- Buy booster packs; better packs cost more and offer better cards.
- Unopened packs are visible on the desk.
- Click to pick up, click to open, then reveal one card per interaction.
- Revealed cards enter the inventory.
- A personal binder can be opened and cards placed inside it.
- A way to generate/render cards without designing each one manually is desired.
- Selling through a shop or an in-game marketplace, or earning money per second, are alternative ideas, not settled rules.

Initial project constraints from the subsequent discussion:
- Single-player; browser-first and offline-first, with no login.
- Fictional currency only, no real-money purchases or cash-outs, NFTs or crypto.
- No actual multiplayer marketplace. A website-like marketplace is a simulated interface with clearly labeled NPC participants.
- No mandatory server, external LLM, or AI API during play.
- Do not require combat or alter The Fightzone.
- Original or appropriately licensed assets. Do not copy Pokémon/Yu-Gi-Oh! artwork or branding.
- Keep the scope small and workshop-friendly; the young designer controls creative choices.
- Avoid monetization, pressure timers and gambling-style retention tactics; make odds understandable and play enjoyable without real money.

## 3. Experience and gameplay loop

1. Player begins with virtual starting money or a starter pack (decision pending).
2. Buy a booster; add it to desk storage.
3. Select and pick up the pack.
4. Open it; reveal its cards one at a time.
5. Inspect cards and add them to inventory.
6. Arrange cards in a binder; inspect rarity and collection progress.
7. Keep selected cards or sell to a virtual buyer.
8. Receive virtual money through selling and/or optional other income.
9. Reinvest in packs or save for collections.

The primary scene is the player's desk, with unopened packs at the side, an inspection area, the binder, shop and wallet. 2D or 2.5D is acceptable for the first playable; 3D is a presentation choice, not a prerequisite. Mobile interaction, keyboard accessibility and reduced-motion alternatives matter for youth-club workshops.

### Booster lifecycle

`PURCHASED → STORED → SELECTED → OPENED → REVEALING → COMPLETED`

- Configurable price, number of cards, eligible editions, rarity weights, guaranteed slots, packaging and unlocks.
- More expensive should generally mean better opportunities, not guaranteed profit.
- Generate and persist the outcome once before reveal; restoring a save must resume the same cards rather than rerolling or duplicating rewards.
- A reveal cursor and persisted pack ID keep the process resumable.
- Separate game commands (purchase, open, reveal, finish) from animation events.

### Cards and content

Separate immutable **CardDefinition** from **CardInstance** owned by a player. A definition has stable ID, name, creature/element, edition, rarity, artwork reference, lore, base value and optional income properties. An instance has unique ID, definition reference, finish, originating pack and acquisition information. Stable identifiers and catalog versions are required for save compatibility.

Use data-driven templates, frame colors, reusable art, foil effects, and optional alternate illustrations. A seedable PRNG is useful for reproducible simulation, not a substitute for persisting authoritative outcomes. Example combinatorics: 50 creatures × 6 elements × 5 rarities × 4 finishes = 6,000 possible variants if all combinations are valid; no need to draw 6,000 separate images. In a curated catalog, not every combination must be legal.

Store card definitions and artwork together as the source of truth. Render them digitally and optionally export print-ready cards for physical youth-club workshops. No AI generation required at reveal time. Support a child-friendly content editor or external authoring tool later.

### Binder and inventory

- Open/close binder, flip pages, inspect cards, drag/move cards into or out of slots, distinguish duplicates.
- A card in a binder remains the same instance; moving it never clones it.
- Optional empty slots, set completion, filters, sorting and rewards.
- Decide whether binder entries are collection references or inventory locations; maintain one authoritative ownership record either way.
- Handle selling a binder card explicitly (remove it from the slot or require moving it out first).

## 4. Economy design

Two marketplace interfaces can use the same domain engine: an in-game physical card shop and a locally simulated shopping website. Start with fixed NPC buyback prices. Later, simulated buyers may have wallets, tastes, collection objectives, maximum prices, offers and bounded market demand. Avoid pretending NPCs are actual humans.

Optional alternative/additional mechanic: cards generate virtual currency per second. Example decision: sell a legendary for 5,000 G now or keep it earning 2 G/sec (7,200 G/hour). These illustrative values are NOT balanced; such high passive income would inflate the game quickly. Income caps, diminishing returns, collection bonuses and offline earnings are design options, not requirements. A deterministic/injectable clock helps test progression.

Core responsibilities:
- Wallet, booster purchases, holdings, card valuation and sales.
- Optional income, transaction journal, validation and atomic saves.
- Non-negative integer currency, unique card IDs, idempotent purchases/reveals and no double sales.
- Configurable price rules, supply and demand, and recovery if a player has insufficient money.
- Test economic behavior independently of the rendering layer.

### Balancing and simulation

For independent draws, expected pack resale value is:
`EV = cardsPerPack × Σ(p_rarity × resaleValue_rarity)`.
The chance of at least one legendary is `1 − (1 − p_legendary)^cardsPerPack`.
Guaranteed slots and correlated draws require the corresponding model, not this simplified formula.

Example only: five cards, probabilities 74% common / 20% rare / 5% epic / 1% legendary and values 10 / 50 / 180 / 1,000 G. Expected resale value = 182 G, legendary probability per pack ≈ 4.90%. At a 100 G price, repeat opening and selling creates positive expected currency flow; do not treat these values as a balanced design.

Run Monte Carlo experiments with reproducible seeds across collector, trader, passive-income and sell-all policies. Measure currency supply/sinks, expected progression, variance, insolvency/recovery, rarity distribution, collection completion, duplicate frequency and runaway inflation. Track both average outcomes and unlucky trajectories. A source/sink graph can be used to explore designs before implementation.

## 5. Proposed architecture (not an approved stack)

Keep pure domain logic independent of rendering and storage:

- `domain/cards`, `domain/boosters`, `domain/inventory`, `domain/collection`
- `domain/economy`, `domain/marketplace`, `domain/progression`
- application commands and shared TypeScript contracts
- persistence adapter and versioned save schema
- features/desk, pack-opening, binder, shop and marketplace
- config, assets and tests

Candidate stack: React + TypeScript + Vite; Zustand; Motion/Framer Motion; dnd-kit; IndexedDB/Dexie; Zod; Vitest, fast-check, Playwright. Optional Three.js/React Three Fiber + Drei for 3D. Rapier only if physics is actually necessary. Existing Jugendklub code is a mobile HTML5 game; do not migrate it or impose this stack on The Fightzone. Evaluate a separate route/app or prototype based on repository conventions.

## 6. Prior art and reusable puzzle pieces

**Discovery-level research, not a validated dependency audit.** These links were collected in the conversation. Feature descriptions are leads from published project documentation or previous research, not results from running every project. Verify URLs, maintenance, actual license texts, third-party assets, API compatibility, and integration costs before reuse. No code has been imported or installed. Public GitHub availability alone is not a reuse license.

### Complete or near-complete game references

| Project | Potential use |
|---|---|
| [Unsealed](https://github.com/MrGrabazu/unsealed) | Closest single-player card-collector reference: packs, 3D opening, collection, sales, passive income, progression, probability simulations. GPL-3.0-or-later was reported in prior research; verify before reuse and separately verify assets. |
| [Card Shop Simulator Kit](https://shapita.itch.io/card-shop-simulator-kit) | Godot 4 starter kit; evaluate free Lite version, licensing, export and suitability. |
| [CardShopTycoon](https://github.com/zzaitama/CardShopTycoon) | Lightweight mobile/browser economy reference; inspect implementation and license. |
| [Pokebooster Simulator](https://github.com/vitorwtavares/pokebooster-sim) | React/TypeScript pack reveal, swipe, inspection reference; verify rights. |
| [Card Pack Opener Simulator](https://github.com/BrutalBotX/card-pack-opener-sim) | 3D opening, inventory and card database reference; verify rights. |

Unsealed documentation leads: [Opening Boosters](https://github.com/MrGrabazu/unsealed/wiki/Opening-Boosters), [Seals and Economy](https://github.com/MrGrabazu/unsealed/wiki/Seals-and-Economy), [Collection and Binders](https://github.com/MrGrabazu/unsealed/wiki/Collection-and-Binders), [Booster Kinds](https://github.com/MrGrabazu/unsealed/wiki/Booster-Kinds), [The Boosterium](https://github.com/MrGrabazu/unsealed/wiki/The-Boosterium).

### Economy and simulation

| Project | Potential use |
|---|---|
| [Machinations](https://machinations.io/) | Visual sources/sinks/resource-flow modelling and balancing; evaluate access, export, cost and offline limitations. |
| [Mechflow](https://github.com/Yalton/mechflow) | Machinations-inspired local simulation and reportedly MCP integration for coding agents; verify availability, MIT license claim and workflow. |
| [Automata](https://github.com/kubilayege/automata) | Resource-flow modelling candidate. |
| [Flocc](https://docs.flocc.net/) | Agent-based NPC buyers, wallets, tastes and behavior. |
| [AgentScript](https://agentscript.org/) | Browser multi-agent simulation. |
| [EconGames](https://github.com/ihelfrich/EconGames) | TypeScript market simulation examples. |
| [libreconomy](https://github.com/Kolomona/libreconomy) | Rust/WASM economy experiment; avoid core dependency until maturity confirmed. |

Rule-based NPCs are sufficient. Start with simple deterministic rules before integrating an agent simulation framework. The economy engine should remain independently testable; external models can be development tools rather than runtime dependencies.

### Pack opening, binder, rendering

| Project | Potential use |
|---|---|
| [React Cards Opening](https://github.com/BetterTyped/react-cards-opening) / [demos](https://bettertyped.github.io/react-cards-opening/docs/components/) | Evaluate reveal, queue, seeded selection, foil effects, persistence and animations. Prior conversation suggested @react-cards-opening/ui and @react-cards-opening/core with GSAP; verify published package names and licenses before installation. Domain engine must own rewards. |
| [Pokémon Cards CSS](https://github.com/simeydotme/pokemon-cards-css) / [demo](https://poke-holo.simey.me/) | Holographic visual reference; reported GPL-3.0, artwork rights separate. |
| [StPageFlip](https://github.com/Nodlik/StPageFlip) | Page turn animation; reported MIT. Assess React integration, mobile and accessible fallback. |
| [Card Renderer](https://github.com/BrannySG/card-renderer) | 3D foil and card flip reference. |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber), [Drei](https://github.com/pmndrs/drei) | Optional 3D scene, interaction and asset helpers. |
| [React Three Rapier](https://pmndrs.github.io/react-three-rapier/index.html) | Optional physics, not necessary for MVP. |
| [Kenney Furniture Kit](https://kenney.nl/assets/furniture-kit) | Stylized CC0 furniture candidate; verify asset-specific terms. |
| [Poly Haven](https://polyhaven.com/) | CC0 realistic materials, models and HDRIs; check specific assets. |

### Content creation and physical printing

| Project | Potential use |
|---|---|
| [Card Maker](https://dangerblack.github.io/card_maker) / [repository](https://github.com/DangerBlack/card_maker) | Template-based editor and JSON/CSV/image exports; reported MIT, verify. |
| [Geckos](https://github.com/Gulix/geckos) | Open-source card template editor. |
| [Yugilife](https://github.com/alixsep/yugilife) | SVG/image template rendering reference, not a license to use branded artwork. |
| [nanDECK](https://nandeck.com/features) | Spreadsheet-driven card rendering and printing; external authoring tool candidate. |
| [CARDFORGE](https://github.com/maxlirio/CARDFORGE) | Visual editor/printing candidate. |

### General infrastructure

[Dexie](https://dexie.org/) for IndexedDB transaction/persistence workflows, [fast-check](https://fast-check.dev/) for property-based tests. Evaluate bundle cost and version compatibility. Do not install every candidate.

## 7. Recommended evaluation order

First investigate **Unsealed, Mechflow/Machinations, React Cards Opening and Card Maker**. These address the distinctive game, economy, pack presentation and authoring respectively. Then evaluate StPageFlip and ready-made assets. Prefer a small coherent stack, not a research platform.

For each serious candidate return:
1. Repository, demo and working installation path.
2. Actual license and separate asset/data licenses.
3. Latest commit/release and maintenance status.
4. Verified features versus claimed features.
5. Dependencies, compatibility, browser/mobile/offline support.
6. Integration complexity, bundle size/performance, limitations.
7. Minimal proof of concept and adopt/adapt/reference/reject recommendation.

Do not directly copy GPL code into a differently licensed distributed game without resolving obligations. Reuse concepts independently if code is unsuitable. Preserve attribution and review dependency transitive licenses.

## 8. Coding-agent work packages

**Agent 1 — Prior art and domain contracts:** inspect Unsealed and starter games, inventory and pack lifecycle, economy, persistence and licensing. Recommend adapting an existing game versus a small original application. Establish CardDefinition, CardInstance, PackInstance, wallet, transactions and save contracts.

**Agent 2 — Economy:** evaluate Machinations, Mechflow/MCP, Flocc and other simulations; prepare reproducible probability and Monte Carlo tests. Compare simple fixed shop, simulated dynamic marketplace and optional passive income. Provide configurable sources, sinks, progression and anti-soft-lock mechanics.

**Agent 3 — Visual experience:** evaluate React Cards Opening, StPageFlip, card effects, Kenney/Poly Haven assets and 2D/2.5D/3D options. Prototype desk → pick up → open → sequential reveal → inspect → binder. Avoid hand-modelling furniture and complex physics.

**Agent 4 — Content, testing and printing:** evaluate Card Maker, Geckos, nanDECK, CARDFORGE and common JSON schema. Provide a designer-friendly content path and print/export feasibility. Cover persistence recovery, duplicates, transactions, odds, mobile UX and browser tests.

All agents share contracts; coordinate before implementing, use small reviewable changes and record decisions. No backend, multiplayer, real-money mechanics or changes to The Fightzone without approval.

## 9. Milestones and acceptance

Proposed starter defaults (not final): 20–30 card definitions, 4 rarities, 3 pack types, 5 cards per pack, one virtual currency, one desk, one binder, one NPC shop and local persistence.

1. Domain engine with validated content, wallet, seeded RNG, ownership, transactions and save/recovery.
2. Complete play loop: purchase, pick up, open, reveal, inventory, binder, sell and repeat.
3. Presentation polish: animations, optional 3D, original artwork, audio and accessible alternatives.
4. Economic experiments: optional NPC demand, passive income, collection completion and progression.
5. Optional content editor/physical printing after core is enjoyable.

Acceptance: a player can complete the loop on a phone or desktop; all outcomes and balances survive reload without duplicates; the interface identifies simulated traders; no mandatory external services; game parameters are editable; no impact on the existing game. Test deterministic logic and reloads at each pack stage. Validate positive prices, probability normalization, unique IDs, ownership and insufficient funds. Maintain schema migration tests.

Earlier rough estimates were a day for a simple 2D prototype, a weekend for an initial playable experience, 1–2 weeks for polish and longer for real online features. These are speculative AI-assisted estimates, excluding extensive artwork and testing; not commitments. Multiplayer is explicitly out of initial scope.

## 10. Fragen an den Game Designer

- Wie verdient man Geld: Karten verkaufen, Geld pro Sekunde, beides, oder etwas anderes?
- Was ist das Hauptziel: alle Karten sammeln, reich werden, die wertvollste Sammlung aufbauen, mehrere Ziele?
- Kartenladen oder simulierter Online-Marktplatz? Beides?
- Pflanzen und Pflanzenmonster, Fabelwesen, magische Kreaturen oder verschiedene Welten?
- Startgeld, kostenlose Karten oder ein kostenloser Booster?
- Soll es später Kämpfe geben, oder bleibt es beim Sammeln und Handeln?
- Welche Karten sind besonders selten und warum? Wie entstehen Varianten? Was passiert bei einer vollständigen Sammlung?
- Was macht das Spiel auch dann interessant, wenn man gerade keine Packs öffnen kann?

The original game designer owns these decisions. Development defaults must be explicitly replaceable and not silently promoted to permanent rules.

## 11. Decision log and open questions

- **Agreed direction:** offline single-player economy simulation; not real multiplayer, not real-money transactions.
- **Hypothesis:** the economy and collection are the core game, not combat.
- **Open:** shop vs marketplace vs passive income (or combination), long-term goals, content theme, progression, initial wallet and exact pack odds.
- **Proposed:** data-driven card templates, single source of truth for digital and physical cards, pure domain engine and local saves.
- **Open:** choose React/web modules versus adapting an existing project after dependency evaluation. Determine how to host the new experience without disrupting The Fightzone.
- **Unverified:** dependency availability, feature details, maintenance and licenses; perform the assigned research spikes.
- **No implementation in this PR.** Documentation only.
