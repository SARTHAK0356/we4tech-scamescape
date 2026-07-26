# KNOWLEDGE IS THE KEY
## Complete Game Design Document, Product Requirements Document, Technical Design Document & Development Roadmap

**Version:** 1.0 · **Date:** July 2026 · **Target Developer:** Solo full-stack JavaScript developer
**Stack:** Vite + TypeScript + Phaser 3 → Capacitor (Android, Phase 2)

---

# 1. Executive Summary

**Knowledge is the Key** is a top-down 2D stealth-maze game that teaches cyber-awareness through play. The player navigates hand-crafted mazes, evades patrolling enemies ("Scam Bots"), and collects **Knowledge Keys** — each one a bite-sized cybersecurity lesson delivered as a beautifully designed card. The exit door of every level is locked not by a physical key but by *understanding*: the door quizzes the player exclusively on the concepts collected in that level. Pass the quiz, and knowledge literally unlocks the way forward.

The game directly answers the problem statement: *"How can gamified cyber-awareness programs reduce online scams, phishing, and digital payment fraud?"* — by replacing passive reading with an active loop of **explore → collect → learn → recall → apply**, grounded in proven learning science (microlearning, active recall, spaced repetition, scenario-based learning).

**Scope:** 1 tutorial + 10 levels (9 topics + 1 mixed final), 2 difficulty modes (Guided / Explorer), a Knowledge Library, achievements, statistics, and full offline play via LocalStorage. Phase 1 ships as a responsive web game; Phase 2 wraps the same codebase in Capacitor for Android.

**Estimated solo-dev timeline:** ~11–14 weeks part-time (≈300–360 hours), broken into 10 milestones.

Key product pillars:

1. **Learning never interrupts fun.** Cards are short, skimmable, and appear as *rewards*, not lectures.
2. **Every level is mechanically distinct.** Each cybersecurity topic maps to a themed mechanic (e.g., Phishing level has "bait tiles"; QR Scam level has "scanner gates").
3. **Radically accessible.** Guided Mode is designed so a 65-year-old who has never played a game can finish the campaign.
4. **Data-driven everything.** Levels, keys, questions, patrols, and text live in JSON — content can be added without touching engine code.

---

# 2. Vision Statement

> *"We want a first-time gamer in a Tier-2 Indian city — a retired teacher, a college student, a shop owner — to spend 20 minutes playing, feel like they beat a real game, and walk away knowing exactly why they should never share an OTP."*

The fantasy: the player is a friendly guardian navigating "Scam City," a stylized digital world overrun by scam bots. They are not a hacker, not a soldier — they are an everyday person whose superpower is *awareness*. Every maze is a metaphor: scams are confusing labyrinths by design, and knowledge is the only reliable way out.

Success looks like: ≥70% level-1-to-level-3 completion rate, ≥80% average final-quiz score, and measurable retention of concepts one week later (via the Final Level's spaced-repetition quiz).

---

# 3. Problem Statement Mapping

| Problem statement element | Game feature that addresses it |
|---|---|
| "Gamified cyber-awareness programs" | Full game loop with stealth, progression, stars, achievements — not a quiz app with points bolted on |
| "Reduce online scams" | 9 dedicated topic levels covering the most common Indian scam vectors (OTP, UPI, QR, fake customer care, job scams) |
| "Phishing" | Level 2 entirely devoted to phishing with a unique "bait tile" mechanic + spot-the-scam quiz type |
| "Digital payment fraud" | Levels 3, 4, 5 form a payment-safety arc (OTP → QR → UPI) with escalating scenario quizzes |
| Low digital literacy audiences | Guided Mode, large UI, simple controls, no reading required to *play* (only to *learn*, in tiny doses) |
| Measuring effectiveness | Built-in analytics: quiz scores, retries, most-failed questions, retention via mixed final level |
| Scale / campaigns | Data-driven JSON content + future Teacher Dashboard / Government Campaign Mode hooks in architecture |

The scam topics are prioritized by real-world prevalence in India (RBI and I4C fraud reporting consistently rank UPI fraud, OTP sharing, fake customer care, and investment/job scams among the top vectors), so the curriculum targets the frauds players are statistically most likely to encounter.

---

# 4. Educational Objectives

By the end of the campaign, a player should be able to:

1. **Passwords (L1):** Create a strong passphrase; explain why reuse is dangerous; recognize what 2FA is.
2. **Phishing (L2):** Verify a sender's real address; hover/long-press to preview links; identify urgency-pressure language.
3. **OTP Fraud (L3):** State the golden rule — *no legitimate entity ever asks for your OTP* — and explain why "OTP to receive money" is always a lie.
4. **QR Scams (L4):** Explain that *scanning a QR only ever sends money, never receives it*; identify tampered QR stickers.
5. **UPI Safety (L5):** Distinguish "collect requests" from payments; verify payee names before confirming; recognize fake payment screenshots.
6. **Fake Customer Care (L6):** Never trust helpline numbers from search results/ads; never install remote-access apps (AnyDesk/TeamViewer) for "support."
7. **Investment & Job Scams (L7):** Recognize guaranteed-return promises, advance-fee job offers, and Telegram "task" scams.
8. **Identity Theft (L8):** Protect Aadhaar/PAN, use masked Aadhaar, recognize SIM-swap warning signs, limit oversharing.
9. **Social Engineering (L9):** Name the four pressure levers (urgency, authority, fear, greed) and apply the "pause and verify" habit.
10. **Integration (Final):** Apply all of the above under mixed, randomized recall — the retention checkpoint.

Each objective is decomposed into 6–10 atomic Knowledge Keys (§11) and verified by the door quiz (§12). Mastery bar: 70% quiz score to pass; 100% for a Perfect star.

---

# 5. Target Audience

**Primary — Adults 18–60 (India-first):** Smartphone-native but not gamers. UPI users. Play sessions of 5–15 minutes. Motivated by practical value + light achievement.

**Secondary — Senior citizens (60+):** The highest-risk fraud demographic. May have tremor, low vision, zero gaming vocabulary. Guided Mode is designed *for them first*: no fail-pressure, big tap targets, forgiving enemies, unlimited retries.

**Tertiary — School/college students:** Fast learners who will play Explorer Mode, chase 3-star ratings and hidden collectibles, and act as household "tech ambassadors" who teach parents/grandparents.

**Device assumptions:** low-to-mid Android phones (2–4 GB RAM), 360×640 CSS-px viewports and up, intermittent connectivity (hence offline-first LocalStorage saves), plus desktop browsers for the hackathon demo.

**Design consequences:** portrait-friendly responsive layout, virtual joystick + tap-to-interact on touch, arrow/WASD + E on desktop, 60 FPS target on low-end hardware (small maps, no heavy shaders), text at minimum 18 px with a Large Text setting up to 26 px.

---

# 6. Core Gameplay Loop

**Macro loop (per level, 6–10 minutes):**

```
Enter level → Explore maze → Evade enemies & traps
  → Collect ALL Knowledge Keys (each opens a Knowledge Card)
  → (Optional) find hidden collectible
  → Reach exit door → Door Quiz (only on this level's keys)
  → Pass (≥70%) → Door unlocks → Results screen (stars, XP)
  → Next level unlocked → Library updated
```

**Micro loop (moment-to-moment, 10–30 seconds):**

```
Observe patrol pattern → Time a movement window → Move through corridor
  → (If spotted) break line of sight → hide → enemy returns to patrol
  → Grab key → 15–25 second Knowledge Card (game paused, no threat)
  → Resume
```

**Why this loop teaches:** the card appears at a moment of *earned reward* (dopamine from successful stealth), which learning science calls a "teachable moment" — attention is high and the content is framed as treasure, not homework. The quiz then forces **active recall** minutes later, the single most effective retention technique known (§ Educational Framework). The Final Level re-tests everything weeks later → **spaced repetition**.

**Session flow guarantees:**

- A Knowledge Card can always be re-read from the pause menu or Library — collecting is never "lose-able" information.
- The quiz gate only covers keys *from that level*, so the player is never punished for skipping earlier content.
- The player cannot reach the exit-quiz without all keys (door displays "Knowledge required: 3/6" and stays locked), guaranteeing content exposure — a direct mitigation for the "player skips education" risk.

---

# 7. Complete Gameplay Mechanics

## 7.1 Movement & Player Controller

- **Grid-aware free movement:** the player moves freely (not tile-snapped) via Arcade Physics velocity, but mazes are authored on a 32×32 tile grid. Speed: **140 px/s** (Guided), **160 px/s** (Explorer). No acceleration curve — instant start/stop for predictability (crucial for seniors).
- **Inputs:** WASD/Arrows (desktop), on-screen virtual joystick (touch, left-bottom, 96 px radius, repositionable), **E / tap the Interact button** for doors, keys, switches. No sprint, no crouch — one verb: *move*; one verb: *interact*. Simplicity is a feature.
- **8-direction sprite facing** with 4 base animations (walk down/up/left/right, 4 frames each @ 8 fps); diagonals reuse the nearest cardinal.
- **Interact radius:** 48 px. When any interactable is in range, it glows and a floating "E / 👆" prompt appears. Interact always targets the *nearest* interactable.

## 7.2 Collision

- Phaser **Arcade Physics** (AABB) — sufficient for axis-aligned mazes, fastest option, trivial to reason about.
- Wall layer from Tiled has `collides: true` custom property → `map.setCollisionByProperty({collides: true})`.
- Player body: 20×20 px hitbox (smaller than the 28 px sprite) with corner-slide enabled — prevents frustrating corner snags, the #1 feel-killer in maze games.
- Enemies collide with walls, **not** with the player body (catch is a proximity check, §13), and not with each other (they pass through, avoiding AI deadlocks).

## 7.3 Health, Lives & Checkpoints — decision and rationale

**Chosen system: Checkpoint respawn + "Alert Meter", no permadeath lives.**

Why checkpoints beat a lives system for this game:

1. **Audience:** a lives→Game Over loop punishes seniors and novices with repeated full restarts, the fastest way to lose them. Checkpoints keep momentum.
2. **Educational integrity:** collected keys must never be lost — losing learned content on death would make the game feel like it's *deleting your learning*. On catch, the player keeps every key.
3. **Tension is preserved differently:** getting caught costs **time + position** (respawn at last checkpoint, enemies reset to patrol) and dings the star rating (3-star requires ≤1 catch). Stakes exist without cruelty.

Concrete rules:

- **Checkpoints:** glowing floor pads (auto-activate on touch). Each level has 2–4. Activation restores position anchor only — nothing else to manage.
- **On catch:** 0.6 s "caught" jingle + screen desaturation → respawn at last checkpoint, level alert cleared, keys retained, `catchCount++`.
- **Guided Mode extra mercy:** after 3 catches in one level, offer "Ghost Walk" — 20 seconds of enemy-ignore, once per level, opt-in. Explorer Mode: no mercy option.
- There is **no health bar and no hearts UI** — one less system to explain. Traps and catches use the same respawn rule.

## 7.4 Traps & Hazards (per-level themed)

All traps respawn-to-checkpoint on trigger, telegraphed with ≥0.8 s of visual warning:

- **Firewall beams (L1+):** red laser lines that blink on/off on a fixed 2 s cycle.
- **Bait tiles (L2):** glittering "free gift" tiles; stepping on them triggers a 1.5 s stun + alerts nearest enemy — teaching "too good to be true" somatically.
- **Timer floors (L3):** corridors that must be crossed before an OTP-style 30 s countdown expires (door at far end closes) — teaching OTP expiry urgency safely.
- **Scanner gates (L4):** archways that sweep a scan line; pass only when the line is away.
- **Collect-request pop-ups (L5):** floor plates that spawn a fake "Approve payment?" popup blocking movement until dismissed via the ✗.
- **Remote-control zones (L6):** patches where controls invert for 3 s (telegraphed by purple tint) — the *feeling* of someone else controlling your device.
- **Conveyor promises (L7):** moving-floor strips that carry you toward a trap unless you actively walk against them (greed drift).
- **Data-leak puddles (L8):** slow zones that also emit noise pings enemies can hear.
- **Mirror walls (L9):** fake walls that look identical to real ones but are passable/illusory — nothing is what it seems.

## 7.5 Doors, Switches, Moving Obstacles, Hidden Passages

- **Exit Door:** the quiz gate. Shows `🔑 3/6` progress; interacting with all keys collected launches the Quiz Scene.
- **Internal doors:** open via adjacent **switches** (step plates or wall levers). Some are one-way (close behind you) to shape routes.
- **Switches:** two types — *toggle* (stays) and *timed* (8 s, with audible tick) enabling light routing puzzles.
- **Moving obstacles:** patrol-less sliding blocks ("spam trucks") on fixed rails; blocked movement, not lethal.
- **Hidden passages:** cracked-texture wall tiles; walking into them fades them out. One per level from L3 onward, usually hiding the level's **hidden collectible** (a "Scam Artifact", §15).

## 7.6 Fog of War & Lighting

- **Explorer Mode only.** Implementation (§21.7): a full-screen darkness `RenderTexture` with a radial-gradient "eraser" stamped at the player position each frame; visited tiles remain 35%-revealed (memory fog) via a persistent low-alpha stamp. Vision radius ~5 tiles; walls block detailed sight via the same raycast used for enemy vision (simplified: circular reveal is acceptable for v1; wall-aware shadowcasting is a stretch goal).
- **Lighting mood:** no dynamic lights engine; fake it with pre-baked vignette per level palette + additive glow sprites on keys/checkpoints/exit. Cheap, runs everywhere.

## 7.7 Camera

- Follow-cam with `startFollow(player, true, 0.12, 0.12)` (smooth lerp), deadzone 80×60 px, bounds clamped to map.
- Guided Mode adds a **minimap** (top-right, 20% scale, RenderTexture snapshot of the wall layer + dots for player/keys/exit).
- Subtle 120 ms / 3 px camera shake on catch and trap only (respect `reducedMotion` setting → shake off).

## 7.8 Knowledge Collection & Cards

- Keys float with a 6 px sine bob + glow pulse. On overlap: chime → particle burst → **game pauses** → Knowledge Card modal (§11). "Got it!" button (min width 200 px) resumes. Card content instantly saved to Library.
- After close, a toast: "Saved to Knowledge Library 📚 (3/6)".

## 7.9 Animations & Particles

- Player: idle (2 fr), walk ×4 dirs (4 fr). Enemies: hover bob + state-colored eye/visor (patrol cyan → suspicious yellow → chase red → search orange). Doors: 6-frame unlock. Keys: glow pulse tween.
- Particles (Phaser particle emitters, all under 40 particles): key sparkle burst, door-unlock confetti, checkpoint ripple, quiz-correct green ticks, quiz-wrong soft red puff. Zero screen-filling effects (motion sensitivity + perf).

## 7.10 Pause, Game Over, Victory, Save

- **Pause:** overlays gameplay scene (Phaser scene sleep): Resume / Re-read collected cards / Settings / Restart level / Quit to map. Auto-pause on tab blur.
- **"Game Over" does not exist** in the classic sense (§7.3); the only fail state is *quiz not yet passed*, which offers Retry Quiz / Revisit Maze (re-read cards in situ) / Quit.
- **Victory (level):** Results panel — stars, quiz %, time, catches, XP, "New entries in Library" list, [Next Level] [Replay] [Library].
- **Save:** autosave to LocalStorage after every key pickup, checkpoint, quiz, and settings change (§26). No save slots UI in v1 — single profile, silent autosave, "Continue" on the main menu.

## 7.11 Progression

Linear level unlock (finish N → unlock N+1) with stars layered on top for replay. Final Level requires all 9 topic levels complete. Guided/Explorer are selectable per level at launch; stars are tracked per mode (Explorer stars shown with a gold rim). XP is cosmetic-only (profile level & titles like "Scam Spotter" → "Cyber Guardian") to keep motivation intrinsic.

---

# 8. Tutorial Design (≈5 minutes, gameplay only)

**Scene:** "Training Grounds" — a small 20×15-tile sandbox styled as a friendly bootcamp. **No cybersecurity content whatsoever.** The tutorial keys contain *game tips* on the same card template ("This is a Knowledge Card. Real levels teach cyber safety here!") so the card-reading habit is trained without burning curriculum.

Step-by-step script (each step gates the next; contextual prompts, never a wall of text):

1. **Move (30 s):** "Use the joystick / WASD to reach the glowing pad." Room 1 is threat-free.
2. **Camera (10 s):** corridor longer than the screen — player experiences follow-cam naturally; Guided minimap pointed out with a pulsing highlight.
3. **Interact (20 s):** a lever beside a door: "Stand close and press E / tap Interact."
4. **Enemy vision (40 s):** a *caged* Scam Bot demonstrates the vision cone safely; sign: "Bots see inside the colored cone. Stay out of it!" Cone sweeps; player crosses behind it.
5. **Patrols & hiding (60 s):** first free-roaming bot on a short loop; the corridor has an alcove. Prompt: "Wait for it to pass." If spotted: "It saw you! Break line of sight — duck into the alcove." Being caught here respawns 2 tiles back with the message "Caught! You keep everything you've collected — you just restart from the checkpoint."
6. **Checkpoint (10 s):** glowing pad labeled explicitly.
7. **Knowledge Key + Card (30 s):** collect first key → card modal explained ("Real levels put cyber lessons here. The exit door will quiz you on them!").
8. **Second key + trap (40 s):** a blinking firewall beam guards key 2; teaches telegraphed hazards.
9. **Door quiz (45 s):** exit door asks 2 trivial questions *about the tutorial itself* ("What do Scam Bots use to see you?" → Vision cone). Demonstrates quiz UI, timer, feedback, retry — with zero-stakes content.
10. **Victory (20 s):** results screen tour → "You're ready. Level 1: Password Security."

Tutorial is replayable from Settings, skippable after first completion, and auto-suggested again if the player fails Level 1's maze phase twice.

---

# 9. Difficulty Modes

Selected per level on the pre-level screen; default = Guided; remembered per player.

| System | **Guided Mode** (beginners, seniors) | **Explorer Mode** (experienced) |
|---|---|---|
| Map visibility | Entire maze visible + minimap with key/exit markers | Fog of war, ~5-tile reveal radius, 35% memory fog, no minimap |
| Navigation | Soft golden "breadcrumb" shimmer toward nearest uncollected key (toggleable) | None |
| Player speed | 140 px/s | 160 px/s |
| Enemy speed | 55 px/s patrol / 80 chase | 75 patrol / 115 chase |
| Vision cone | 60° arc, 4-tile range | 80° arc, 6-tile range |
| Spot time (cone→chase) | 1.0 s of continuous sight | 0.4 s |
| Search duration after losing player | 3 s, returns straight to route | 8 s, checks 2 nearby junctions (smarter, §13) |
| Patrol routes | Short, highly predictable loops | Longer multi-branch routes, occasional route swap |
| Hearing | Disabled | Traps/noise tiles ping enemies within 5 tiles |
| Quiz timer | 45 s/question (or off via Settings) | 20 s/question |
| Quiz hints | 1 free hint per question (50/50) | 1 hint per quiz total |
| UI scale | 1.25× fonts & buttons, joystick 1.2× | 1.0× |
| Ghost Walk mercy | Available after 3 catches | Not available |
| Stars | Standard stars | Gold-rim stars + exclusive achievements |

Both modes share identical mazes, keys, and question pools — difficulty never changes *what is learned*, only the challenge around it.

---

# 10. Level-by-Level Design

All maps authored in Tiled at 32 px tiles. Sizes grow gently: L1 ≈ 25×19 → Final ≈ 45×35. Every level lists: theme, layout philosophy, enemies/traps, its **unique mechanic**, key list (titles — full card text lives in `data/knowledge/levelN.json`), quiz notes, and rewards. Enemy/trap counts are Guided // Explorer.

## Level 1 — Password Security · "The Vault District"

- **Theme:** bank-vault interior; teal/steel palette; combination-lock props.
- **Layout:** a gentle spiral around a central vault. One main path with 3 short spurs (one key each spur, three on the ring). Generous corridors (2 tiles wide). Teaches the macro loop with minimal stress.
- **Enemies:** 2 // 3 patrol bots on simple back-and-forth lines. **Traps:** 2 // 3 blinking firewall beams.
- **Unique mechanic — Strength Gates:** three internal doors open only by stepping on the strongest of three password plates shown on the floor (`123456` vs `P@ssw0rd` vs `Blue-Horse-Battery-42!`). Wrong plate buzzes and briefly alerts a bot. Gameplay itself rehearses password judgment.
- **Knowledge Keys (6):** 1) Why `123456` fails in seconds · 2) Passphrases beat passwords · 3) One account, one password (reuse & credential stuffing) · 4) What 2FA is · 5) Password managers in one line · 6) "Remember me" on shared devices.
- **Quiz:** 5 questions — 2 MCQ, 1 T/F, 1 scenario ("Your friend uses one password everywhere…"), 1 spot-the-strongest-password.
- **Rewards:** Badge *Vault Keeper*; unlocks Library category "Passwords".

## Level 2 — Phishing · "The Bait Harbor"

- **Theme:** night-time docks; envelope crates, fishing hooks dangling glowing "OFFER!" lures.
- **Layout:** hub-and-spoke — central pier with 4 branching jetties; each jetty is a risk/reward run (key at the end, bait tiles en route). Introduces backtracking.
- **Enemies:** 3 // 4, incl. first **Angler bot** (stationary, sweeping 120° cone like a lighthouse). **Traps:** 4 // 6 bait tiles (§7.4).
- **Unique mechanic — Inspect Lens:** holding Interact near any of the 6 signposts shows a "real vs fake" close-up (e.g., `support@amazon.in` vs `support@amaz0n-help.com`); 3 signs are gates — walk through the *genuine* one, the fake one is a wall that stuns. Verification becomes muscle memory.
- **Knowledge Keys (7):** 1) Check the address, not the display name · 2) Hover/long-press links before tapping · 3) Urgency is the hook ("account closes in 24 h!") · 4) Lookalike domains (`amaz0n`, `.co` vs `.com`) · 5) Unexpected attachments · 6) Banks never ask for passwords by mail/SMS · 7) Report & delete (report phishing, 1930 helpline).
- **Quiz:** 6 questions — includes 2 **image-recognition** ("Which email is fake?") and 1 spot-the-scam full-screen email mock.
- **Rewards:** Badge *Hook Dodger*; hidden collectible introduced (Scam Artifact: "The Golden Hook").

## Level 3 — OTP Fraud · "The Ticking Tower"

- **Theme:** clock-tower interior, vertical feel (floors connected by stair tiles), amber palette, giant 6-digit counters on walls.
- **Layout:** three stacked "floors" (map thirds) linked by one-way stairs; each floor holds 2 keys. Descent is committal → route planning.
- **Enemies:** 3 // 5, first **Caller bots** (pause at phone-booth props and "ring" — a 3-tile noise circle that other bots investigate in Explorer). **Traps:** 2 // 4 timer floors (§7.4).
- **Unique mechanic — Expiry Doors:** stepping on an OTP plate displays a 6-digit code and opens the matching door for 30 s with an audible tick; the code must be "entered" (tap the matching door among three, marked with the code's last 2 digits). Codes expire — exactly like real OTPs — and regenerate on the plate.
- **Knowledge Keys (6):** 1) OTP = second lock on your money · 2) **Nobody legitimate ever asks for it** — not bank staff, not police, not "Army officers" buying your sofa · 3) "OTP to *receive* money" is always a lie (you never need one to receive) · 4) Read the whole SMS — it names the action & amount · 5) OTPs expire; sharing "just this once" is full account access · 6) If asked for an OTP, hang up; call the bank's official number.
- **Quiz:** 6 — heavy on scenarios (marketplace buyer wants OTP; "KYC expiring" call).
- **Rewards:** Badge *Time Guardian*.

## Level 4 — QR Code Scams · "The Sticker Bazaar"

- **Theme:** vibrant street market; stalls, awnings, oversized QR posters — some subtly "peeling" (sticker-on-sticker).
- **Layout:** open plaza with stall-block obstacles → first level with wide sightlines; stealth shifts from corridors to cover-hopping between stalls.
- **Enemies:** 4 // 5, incl. **Scanner drones** whose vision is a narrow 10-tile *beam* they sweep across the plaza lanes. **Traps:** 3 // 5 scanner gates.
- **Unique mechanic — Peel Check:** 8 QR posters in the level; interacting "peels" a corner. Clean posters give coins/lore; peeling reveals a second sticker beneath on 3 of them → that stall's lane briefly floods with a spotlight (alert). Two keys sit behind "Pay vs Receive" turnstiles: choosing the turnstile labeled "Scan to RECEIVE ₹500" locks it (because that's not how QR works) and the honest one opens.
- **Knowledge Keys (6):** 1) Scanning a QR can only *send* money · 2) "Scan to receive payment/cashback" = scam, full stop · 3) Physical stickers get swapped — check for tampering at shops/parking · 4) Verify merchant name shown after scanning, before paying · 5) QR + OTP together = double scam · 6) Never scan QRs sent by strangers on WhatsApp/marketplace apps.
- **Quiz:** 6 — 2 image-recognition (tampered sticker photo-style illustrations), 1 spot-the-scam (fake "receive money" flow).
- **Rewards:** Badge *Sticker Sleuth*.

## Level 5 — UPI & Digital Payment Safety · "The Transaction Rapids"

- **Theme:** neon river-of-data through a fintech city; bridges = confirmed payments; teal/purple.
- **Layout:** two banks of a central "river" (impassable data stream) crossed by 4 bridges, each bridge toggled by a switch puzzle on alternating sides — the most puzzle-forward level so far.
- **Enemies:** 4 // 6, incl. **Collector bots** that, on spotting you, *freeze you with a fake payment-request popup* (must tap ✗ within 1.5 s or lose ground) instead of chasing far — mechanizing the collect-request con. **Traps:** 3 // 5 collect-request plates.
- **Unique mechanic — Verify-the-Name Bridges:** activating a bridge shows a payee-confirmation card ("Paying: RAVI STORES — Expected: RAVI GENERAL STORES"). Confirm mismatched names → bridge drops you to a checkpoint; cancel & re-check → safe crossing. Verifying payee names becomes the literal path forward.
- **Knowledge Keys (7):** 1) UPI PIN is only for *sending*, never receiving · 2) Collect requests: "Approve" means *you pay them* · 3) Always read the payee name before PIN · 4) Fake payment screenshots (sellers: confirm in *your* app, not their screen) · 5) Cashback/lottery "approve to claim" fraud · 6) Set app lock + transaction limits · 7) Wrong transfer? Use official app support & bank — not helpline numbers from search.
- **Quiz:** 7 — scenario-heavy; 1 spot-the-scam (fake screenshot vs real).
- **Rewards:** Badge *Rapids Runner*; completing L3+L4+L5 grants meta-badge *Payment Protector*.

## Level 6 — Fake Customer Care · "The Call Center Maze"

- **Theme:** dingy cubicle farm at night; ringing phones, sticky notes, flickering monitors displaying fake "helpline" ads.
- **Layout:** dense orthogonal cubicle grid — tight 1-tile corridors, highest wall density in the game; classic stealth-maze tension peak.
- **Enemies:** 5 // 6, incl. **Supervisor bot** — the first enemy that *responds to other bots' alerts* by walking to the alert location (pack behavior preview). **Traps:** 3 // 5 remote-control zones (§7.4).
- **Unique mechanic — The Two Phones:** to open each of 3 sector doors, the player must reach a desk with two phones: one lists a number "found on Google Ads ✨ 1-800-HELP-NOW", one shows "Number from the back of your card / official app". Picking the ad number spawns a temporary chaser bot for 10 s; the official one opens the door. Source-checking under pressure.
- **Knowledge Keys (7):** 1) Scammers buy search ads for fake helplines — get numbers from the official app/card/website only · 2) Real support never asks you to install AnyDesk/TeamViewer/screen-share · 3) "Refund processing — enter amount in this app" reverses into payment · 4) Caller-ID spoofing exists; the name on screen proves nothing · 5) Pressure to stay on the line = red flag; hang up, call back officially · 6) No genuine agent needs your PIN/OTP/CVV/full card · 7) Report: cybercrime.gov.in & 1930.
- **Quiz:** 6 — includes an ordered-steps scenario ("Your food-app refund call goes wrong — what do you do first?").
- **Rewards:** Badge *Line Cutter*.

## Level 7 — Investment & Job Scams · "The Glitter Mines"

- **Theme:** gold-mine meets stock-exchange; graphs going implausibly up; glittering ore that dims when approached.
- **Layout:** branching cave descent with an intentionally tempting "express shaft" — a wide golden path that is a *net trap loop* (conveyor promises carry you in circles past greed-bait) while the modest side tunnels actually progress. The map itself is the metaphor.
- **Enemies:** 5 // 6, incl. **Ponzi bot** — splits into 2 weaker clones when it spots you (each recruit brings more recruits…); clones expire after 8 s. **Traps:** 4 // 6 conveyor promises.
- **Unique mechanic — Guaranteed-Return Vaults:** 5 vaults offer star-coins: "Deposit 10, get 30 — guaranteed!" The first vault pays out (they always do at first); every later vault takes coins and slams shut with a lesson toast. Optional, capped losses, but the sting is *felt*. One key is inside the only vault labeled with realistic terms ("Market-linked, returns can be negative").
- **Knowledge Keys (7):** 1) "Guaranteed high returns" = guaranteed scam (real returns fluctuate) · 2) Early payouts are the bait (Ponzi mechanics in 2 lines) · 3) Telegram/WhatsApp "task jobs" (like-videos-for-pay) escalate to deposits · 4) Real jobs never charge fees for offers/registration/laptops · 5) Check SEBI registration for advisors; RBI list for lenders · 6) Trading-app screenshots of profit are trivially faked · 7) FOMO is the weapon — "slots closing today" = walk away.
- **Quiz:** 7 — 2 scenarios, 1 spot-the-scam (job offer letter), 1 image (fake trading dashboard).
- **Rewards:** Badge *Fool's-Gold Detector*.

## Level 8 — Identity Theft · "The Hall of Mirrors"

- **Theme:** museum of mirrors & filing archives; cool violet; silhouettes of "you" in frames.
- **Layout:** symmetric wings around a rotunda; **mirror walls** (§7.4) make apparent dead-ends passable and vice versa; Explorer fog makes this the disorientation peak.
- **Enemies:** 5 // 7, incl. **Mimic bot** — patrols disguised with the *player's own sprite* palette; distinguishable only by its slightly delayed movement and lack of glow outline. Trust nothing at face value.
- **Traps:** 3 // 5 data-leak puddles.
- **Unique mechanic — Document Drop:** the player carries 4 "identity documents" (Aadhaar, PAN, photo, phone number) shown as HUD chips. Certain tempting shortcuts have "Share to pass" turnstiles that take a document; keys can later demand documents back ("This vault opens only if you still hold your PAN"). Finishing with all 4 documents = bonus star-coin cache. Oversharing has visible, compounding cost.
- **Knowledge Keys (7):** 1) Aadhaar/PAN are keys to loans in *your* name — share only when mandatory · 2) Use masked Aadhaar & DigiLocker · 3) SIM-swap: sudden "No Service" + OTP silence → call telco immediately · 4) Social oversharing (DOB, mother's name, pet) answers your security questions · 5) Shred/blackout documents before discarding; watermark photocopies with purpose+date · 6) Check your credit report yearly for unknown loans · 7) Breach response: change passwords, freeze, report at cybercrime.gov.in.
- **Quiz:** 7 — includes ordering ("Your SIM died and OTPs stopped — order the response steps").
- **Rewards:** Badge *Mirror Breaker*.

## Level 9 — Social Engineering · "The Puppeteer's Theater"

- **Theme:** grand theater — stage sets swap between scenes from earlier levels (bank, market, call center) as the player crosses them; crimson curtains, spotlight enemies.
- **Layout:** a sequence of 4 "stage sets", each a compressed remix of an earlier level's geometry — mechanically a curtain call, thematically "same con, new costume."
- **Enemies:** 6 // 8 — the **Director** boss-lite patrols the whole map slowly and *changes other bots' routes* every 45 s (broadcast re-path). **Traps:** mixed set, 4 // 6, one of each earlier type.
- **Unique mechanic — Pressure Meter:** scripted NPC "voices" trigger on zones — an authority voice ("This is the police. Stop moving."), urgency ("Door closing in 10 s!" — it isn't), fear, greed. Each fills a Pressure Meter that blurs edges of the screen slightly; standing still for 2 s ("Pause & Verify") drains it. Complying with a false instruction springs a trap; the winning habit is literally *stop, breathe, verify*.
- **Knowledge Keys (7):** 1) The four levers: urgency, authority, fear, greed · 2) Emotion first, request second — feel rushed? That's the tell · 3) Verify identity out-of-band (call back on official numbers) · 4) "Digital arrest" video-call scams: police don't arrest over Skype or demand transfers · 5) Emergency-money voice clones — set a family code word · 6) Attackers research you (pretexting) — knowing your details ≠ legitimacy · 7) The universal defense: pause, verify, then act.
- **Quiz:** 8 — mostly scenario & spot-the-scam; questions deliberately dress old cons in new skins.
- **Rewards:** Badge *Puppet No More*; unlocks Final Level.

## Final Level — Mixed Cyber Challenge · "The Gauntlet of Guardians"

- **Theme:** ascending data-spire combining all palettes, zone by zone.
- **Layout:** 5 zones, each a distilled 8×10 remix of two prior levels sharing a mechanic family (Vault+Tower, Harbor+Bazaar, Rapids+CallCenter, Mines+Mirrors, Theater finale). 45×35 total.
- **Enemies:** 8 // 10, one of each special type. **Traps:** one of each. **No new mechanics** — pure integration.
- **Keys (5):** not new content — each key is a **"Guardian Seal"** that triggers a mini-quiz of 3 randomized questions drawn from two source levels (spaced-repetition checkpoints mid-level). Failing a seal quiz doesn't block progress but flags those topics for the door.
- **Door Quiz — "The Master Exam":** 12 questions randomized across all 9 pools, weighted toward the player's historically weakest topics (adaptive, §12.6) and any flagged seals. Pass ≥ 70%; ≥ 90% grants *Cyber Guardian* gold badge + certificate screen (shareable image, future).
- **Rewards:** campaign completion, certificate, Explorer-mode "New Game+" star hunt, unlock of Daily Challenge slot (future feature flag).

---

# 11. Knowledge Key System

## 11.1 Card anatomy (strict template — never long paragraphs)

Every card renders from JSON in a fixed 5-slot layout, portrait-friendly, max ~60 words of body text total:

1. **Title** (≤6 words) — e.g., "Check the Real Email Address"
2. **Explanation** (≤25 words, one sentence, plain language, no jargon without a gloss)
3. **Real-life example** (≤20 words, concrete, India-relevant) — e.g., "`support@amaz0n-help.com` looks official. The zero gives it away."
4. **⚠ Takeaway warning** (≤12 words, imperative) — "Always verify the address before clicking."
5. **Illustration slot** — a single flat illustration keyed by `illustrationId` (art list in §18).

Reading level target: understandable by a 12-year-old (≈CEFR B1). Hindi localization slot exists in the schema from day one (§21.13).

## 11.2 Authoring rules

- 6–10 keys per level; exactly **one atomic idea per key** (if a card needs "and", split it).
- Order keys so the level's cards form a micro-narrative (problem → mechanics of the scam → defense → reporting).
- Every card must be *actionable* — the takeaway is something the player can do, not merely know.
- Every quiz question must map to ≥1 `keyId` (`relatedKeyIds`) so wrong answers can deep-link "Review this card."

## 11.3 In-game presentation

Collection pauses the world (no anxiety while reading), card animates in 250 ms, "Got it!" resumes. A "Read later" is deliberately **absent** — the card is 15 seconds; deferral would gut the teachable moment. Re-reading is always available via Pause → "This level's cards" and the Library.

---

# 12. Quiz System

## 12.1 Question types (5)

1. **Multiple choice** (4 options, 1 correct)
2. **True/False**
3. **Scenario** (2–3 sentence situation → "What do you do?" 3–4 options)
4. **Image recognition** (illustration pair/quad → "Which is fake/tampered/safe?")
5. **Spot the Scam** (full-screen mock artifact — email, SMS, payment screen, job letter — tap the suspicious element; 2–4 valid hotspots defined as rects)

## 12.2 Flow

Exit door (all keys collected) → Quiz Scene: question count per level (5→12 across campaign), one at a time, progress pips on top, per-question timer ring (Guided 45 s / Explorer 20 s; timer can be disabled in Settings — accessibility trumps challenge). Timeout = wrong, with feedback.

## 12.3 Feedback & scoring

- Instant feedback on every answer: correct → green flash + one-line reinforcement; wrong → gentle red + **the correct answer + one-line why + "📖 Review card" link** (opens the related Knowledge Card inline, then continues). Wrong answers are the best teaching moments; never just "Incorrect."
- Score = correct/total. **Pass ≥ 70%** (door opens). Star mapping: ★ pass, ★★ ≥85% & ≤1 catch in maze, ★★★ 100% ("Perfect Quiz") & 0 catches. Speed never affects stars (anti-senior bias).

## 12.4 Retries

Unlimited. On fail: score recap + weakest cards listed → options **[Review Cards] [Retry Quiz] [Back to Maze]**. Retry draws a *fresh randomized set* from the pool (see 12.5) so retrying means re-thinking, not memorizing answer letters. `retryCount` logged for analytics.

## 12.5 Randomization

Each level's pool holds 2.5–3× the asked count (e.g., 15 authored for a 6-question door). Selection: stratified — ≥1 question per collected key where possible, fill randomly, shuffle option order every time (option order stored per-render, correctness tracked by id, not index).

## 12.6 Adaptive difficulty

Questions carry `difficulty: 1|2|3`. The selector starts at the player's rolling accuracy band (≥85% lifetime → bias d2–d3; ≤60% → bias d1–d2). Within a quiz, difficulty ramps: first third easy-bias, last third hard-bias. The Final Level additionally weights topics by historical wrongness: `weight(topic) = 1 + 2·(wrongRate(topic))`. All tunables in `config/quizConfig.ts`.

## 12.7 Hints

Guided: one free 50/50 per question. Explorer: one 50/50 per quiz. Using a hint caps that question's contribution to Perfect (★★★ requires hint-free 100%) — stated upfront on the quiz intro panel.

---

# 13. Enemy AI Design

## 13.1 Principles

Enemies are **obstacles, not executioners** (§7.3): being caught costs position, never progress or content. All AI is a small deterministic FSM — predictable enough for seniors to learn, cheap enough for low-end phones. No pathfinding library needed except one function: A* over the tile grid (~80 lines, or the `easystarjs` package) used by chase/search/supervisor behaviors.

## 13.2 Finite State Machine

```
        sees player ≥ spotTime            lost sight > graceTime
PATROL ─────────────► SUSPICIOUS ──► CHASE ─────────────► SEARCH ──► RETURN ──► PATROL
   ▲                     │  (0.4–1.0s fill)                  │ (3–8s)
   └── player never confirmed ◄──────────────────────────────┘
CAUGHT: distance(player, enemy) < 24px during CHASE → respawn sequence
```

- **PATROL:** follow waypoint list (from Tiled object layer polyline) at patrol speed; `loop` or `pingpong`. Idle `waitMs` at flagged waypoints (looking around, cone sweeps ±30°).
- **SUSPICIOUS:** cone contact starts a visible **detection fill** on the enemy (white→red ring). Fill rate scales with proximity (touching cone edge fills slow; center fills fast). Leaving the cone drains it. Fair, readable, teaches cone geometry.
- **CHASE:** A* to player's tile, re-path every 300 ms; chase speed; red visor; alert stinger sound; exclamation VFX. In Explorer, broadcasts `alert(pos)` to bots within 8 tiles → they enter SEARCH toward that pos (pack pressure without pile-ons: max 2 responders).
- **SEARCH:** on losing line of sight for `graceTime` (0.5 s), go to last-seen tile; Guided: look around 3 s → RETURN. Explorer: pick up to 2 adjacent junction tiles (precomputed junction graph) and check them over 8 s → RETURN.
- **RETURN:** A* back to nearest waypoint, resume PATROL. Alert cools down (visor red→yellow→cyan over 2 s) so players can *see* safety returning.

## 13.3 Vision cone

- Geometry: arc of `angle` (60–80°) and `range` (4–6 tiles) centered on facing. Implementation (§21.8): cheap two-phase test — (1) is player inside the sector (distance + angle check, ~free); (2) if yes, raycast player↔enemy against the wall layer (`Phaser.Geom.Intersects` against wall rect list, or tile-walk DDA — DDA chosen, allocation-free).
- Rendered as a soft translucent wedge (Graphics fill, alpha .18) that hard-clips at the first wall hit along 9 sample rays — players must *see* what the enemy sees. Cone color = state color.

## 13.4 Special variants (one new archetype per level)

Angler (static sweeper, L2) · Caller (noise-maker, L3) · Scanner drone (beam vision, L4) · Collector (freeze-popup instead of long chase, L5) · Supervisor (responds to alerts, L6) · Ponzi (splits, L7) · Mimic (player-skinned, L8) · Director (re-routes others, L9). Each is the base FSM + one overridden hook (`onSpot`, `visionShape`, `onAlertReceived`, …) — architecture in §21.6 keeps variants ~40 lines each.

## 13.5 Difficulty scaling

All parameters (speeds, cone size, spotTime, search behavior, hearing) come from `config/difficulty.ts` keyed by mode (§9 table) — never hard-coded, so playtest tuning is a JSON edit.

---

# 14. Progression System

- **Campaign spine:** Tutorial → L1…L9 linear unlock → Final (requires 9/9). Simple, legible, no gating currencies.
- **Stars (0–3 per level per mode)** drive replay; totals shown on Level Select; 27 Guided stars or any 15 Explorer stars unlock cosmetic player skins (palette swaps — cheap content).
- **XP & titles (cosmetic):** XP = 100·level + 20·star + 50·perfect + 30·artifact. Titles at thresholds: Rookie → Scam Spotter (300) → Fraud Fighter (900) → Cyber Sentinel (1800) → Cyber Guardian (finish Final ≥90%).
- **Knowledge completion** is tracked separately (cards collected / total) and surfaced as the Library progress ring — the "true" completion metric for an educational game.
- **Per-mode tracking:** finishing Guided is the full experience; Explorer is New-Game+ by design, not a locked half of the game.

# 15. Reward System

- **Stars:** §12.3 formula (quiz % + catches). Time never counts.
- **Badges (per level):** thematic badge for first completion (Vault Keeper, Hook Dodger, …) + meta-badges (Payment Protector = L3-5, Cyber Guardian = campaign).
- **Achievements (~22 at launch):** e.g., *First Steps* (finish tutorial), *Bookworm* (re-read 10 cards), *Ghost* (level with 0 detections), *Skeptic* (refuse every Glitter vault after the first), *Untempted* (never step on a bait tile in L2), *Full Wallet* (finish L8 with all documents), *Perfect Guardian* (100% Master Exam), *Scholar* (100% Library). Achievements pop as non-blocking toasts; browsable in the Achievements screen with progress bars.
- **Hidden collectibles — Scam Artifacts (1 per level, L2+):** museum-style trophies of the con ("The Golden Hook", "The Peeling Sticker"…), each with a 2-line lore card = bonus micro-lesson. Collecting all 9 → *Curator* achievement + artifact gallery screen.
- **Perfect quizzes:** ★★★ + confetti + "Perfect!" stamp on Level Select.
- **Replay incentives:** per-mode stars, artifacts, achievements, weekly-rotating "featured level" banner (local, no server), and the Library's "review weakest cards" deep-links back into level replays.

# 16. Knowledge Library

The Library is the game's collectible-album *and* revision tool — framed as an in-world "Guardian Handbook."

- **Structure:** 9 category tabs (one per topic) + "All". Each entry = the full Knowledge Card + `timesViewed`, `collectedAt`, related-question accuracy chip (green/amber/red).
- **Locked entries** show as silhouettes with "Found in Level 4" — a visible checklist that motivates completion.
- **Search:** client-side substring search over title+explanation+takeaway (60–90 entries — trivial; no index needed).
- **Progress:** global ring (cards collected/total) + per-category bars + badges earned displayed on the shelf header.
- **Review Mode (spaced repetition lite):** "Quick Revision" button generates a 5-question mini-quiz from *collected* cards, weighted to (a) low-accuracy cards and (b) least-recently-reviewed (`lastReviewedAt`). Pure recall practice: no stars, gentle feedback, streak counter ("3-day revision streak 🔥"). This is the retention engine between sessions.
- **Accessibility:** cards readable at 1.25×/1.5× text scale; category colors double-encoded with icons.

---

# 17. UI / UX Design

## 17.1 Navigation map

```
Boot → MainMenu ─┬─ Continue → LevelSelect
                 ├─ New Game → Tutorial
                 ├─ Knowledge Library ─ entry detail / review quiz
                 ├─ Achievements · Statistics · Settings
LevelSelect → PreLevel (mode pick, key/star recap) → Game
Game ─ pause ─ PauseMenu (resume/cards/settings/restart/quit)
Game → QuizScene → Results → (Next | Replay | LevelSelect)
```
Every screen: back always top-left, primary action bottom-center ≥56 px tall, max one decision per screen.

## 17.2 Screens (contents + layout notes)

- **Main Menu:** logo, animated maze vignette background; buttons: Continue (primary, shows "Level 4 · 12/60 cards"), New Game, Library, Achievements, Statistics, Settings. Version + credits footer.
- **Level Select:** vertical path map ("Scam City metro line") — tutorial at bottom, Final spire on top; each node: thumbnail, name, topic chip, stars (per selected mode toggle Guided/Explorer), lock icon w/ requirement text.
- **Pre-Level panel:** topic intro (1 line, *not* a lesson), mode selector with plain-language descriptions ("Guided — relaxed, everything visible"), best score, [Start].
- **HUD (in-game):** top-left key counter `🔑 3/6` (taps open collected-cards drawer), top-right pause; Guided adds minimap under pause; touch adds joystick (bottom-left) + Interact button (bottom-right, 72 px).
- **Knowledge Card modal:** §11; card fills ≤85% width, illustration top, dark scrim behind.
- **Quiz Screen:** progress pips, timer ring (hidden if disabled), question area, stacked full-width answer buttons (≥56 px, 12 px gaps — fat-finger safe), hint button, feedback banner slides from bottom.
- **Results/Victory:** stars animate in sequentially, quiz %, time, catches, XP, new-cards list, artifact indicator, actions.
- **Pause / Settings / Achievements / Statistics / Library:** as specified in §7.10, §16, §20; Statistics shows: levels done, per-topic accuracy bar chart, total play time, catches, revision streak, weakest topic callout ("Brush up on QR safety 📖").
- **Game Over:** does not exist; quiz-fail panel per §12.4.

## 17.3 UX rules

One-line microcopy in friendly second person ("You're safe — bots can't see you here"); every destructive action confirms; all modals dismissible by explicit buttons only (no tap-outside-to-close in Guided — seniors mis-tap); loading screens show a rotating gameplay tip, never a cyber lesson (lessons stay sacred to keys).

---

# 18. Art Direction

**Direction: "Friendly Flat-Tech"** — minimal, modern, bright; flat vector shapes, 2 px rounded corners, soft single-direction shadows (y+4, 20% alpha), zero horror/violence. Enemies are goofy rounded robots, never threatening humans.

- **Palette (core):** Ink `#1E2233` (lines/text) · Paper `#F7F9FC` (UI bg) · Guardian Teal `#19B5A3` (player/positive) · Alert Coral `#FF6B6B` (danger, 4.5:1 on paper) · Sun Amber `#FFC145` (keys/rewards) · Sky `#4D9DE0` (info) · Violet `#7C6FF0` (special). Per-level accent palettes derive from these (L1 steel-teal, L2 navy-amber, L3 amber, L4 market multicolor, L5 teal-violet, L6 grey-coral, L7 gold, L8 violet, L9 crimson, Final gradient). All pairs AA-checked; danger/safe states double-encoded with icons (✔/✖/!) for color-blind safety, plus 3 palette filters (protan/deutan/tritan) in Settings.
- **Typography:** **Nunito** (rounded, warm) for UI/headers; **Atkinson Hyperlegible** for card body & quiz text (designed for low vision — a deliberate accessibility statement). Base 18 px; scale steps 1.0/1.25/1.5.
- **Characters:** player "Kavach" (कवच = shield) — round-headed courier with teal scarf, 28 px sprite, expressive 2-frame idle. Enemy bots share one silhouette family (rounded body + visor) so *state color and accessory* — not shape-reading — carry information; variants get one accessory each (Angler's lamp, Caller's headset, Director's beret).
- **Environment:** 32 px flat tiles, high wall/floor contrast (walls always the darkest value in scene), floor patterns at ≤8% contrast so they never read as obstacles. Interactables always carry the amber glow language.
- **Card illustrations:** ~70 flat spot-illustrations, 4:3, same palette; honest device mockups (phones/SMS/UPI screens) drawn generic — no real brand logos (trademark safety); lookalike-domain examples use invented brands ("PayZo", "ShopKart").
- **Particles/FX:** geometric only (circles, sparks, ticks); confetti = palette rectangles.
- **Sourcing plan for a solo dev:** Kenney.nl CC0 packs (roguelike/UI) as greybox → replace hero assets (player, bots, keys, cards) with commissioned or self-made vectors in Figma → export via TexturePacker (free tier) to atlases. Card illustrations can start as icon compositions (Lucide/Tabler, MIT) arranged in Figma.

# 19. Audio Design

- **Music:** calm melodic lo-fi/chiptune hybrid, 70–90 BPM. One menu track; five level tracks shared across level pairs by theme; quiz track = stripped percussion-free variant of the level track (continuity, lower cognitive load); victory fanfare 4 s; caught sting 1.5 s (descending, comedic — never scary).
- **Dynamic layer:** chase state adds a hi-hat/pulse stem (volume-crossfaded, same track) — tension without a jarring track switch.
- **SFX list (~24):** footsteps (soft, surface-neutral), key chime (major arpeggio), card open/close, door locked thunk, door unlock (3-note resolve), switch click, checkpoint warm pad, cone-spotted "?!", chase stinger, search "hmm", trap zap (soft), popup blip, quiz correct (ding), quiz wrong (muted "mm-mm", explicitly non-punishing), star pop ×3, achievement toast, button tap/hover, timer tick (final 5 s only), Ghost Walk shimmer.
- **Accessibility audio:** all critical states are audio+visual pairs (spotted, timer, unlock); Settings: master/music/SFX sliders, "extra audio cues" toggle (adds proximity ticks when an enemy cone nears — for low-vision play), and future TTS narration hook for cards (Web Speech API stub behind a feature flag from day one).
- **Sourcing:** Kenney audio CC0 + freesound CC0 for SFX; music from a single pack for coherence (e.g., one itch.io lo-fi pack) or generated with a tracker later. All formats: `.ogg` + `.m4a` fallback (iOS WebView).

---

# 20. Accessibility Features

Accessibility is a launch requirement, not a patch. Checklist (all in Settings unless noted):

- **Vision:** text scale 1.0/1.25/1.5 (rem-driven UI); high-contrast theme (pure ink on paper, thicker outlines); 3 color-blind palettes; Atkinson Hyperlegible body font; minimum text 18 px; enemy states double-encoded (color + icon + sound); glow outlines on every interactable.
- **Motor:** one-verb control scheme; virtual joystick size & position options (left/right, 1.0–1.4×); "tap-to-move" alternative input (tap a tile → player auto-paths via the same A*, walking only through explored/visible space) — the single biggest enabler for tremor users; no action requires holding, double-tapping, or timing except optional traps (all traps are avoidable at walking pace in Guided); quiz timer can be disabled entirely.
- **Cognitive:** Guided Mode as a first-class mode (not "easy"); one decision per screen; consistent iconography; tutorial replay; breadcrumb hints; no reading required to navigate (icons + color + layout carry meaning).
- **Hearing:** every audio cue has a visual twin; "subtitles" for the L9 voice zones rendered as speech-bubble text by default (voice is future TTS anyway).
- **General:** reduced-motion toggle (kills shake/parallax/confetti); pause anywhere; auto-pause on blur; controller support (Phaser gamepad plugin: stick/d-pad + A interact + Start pause) for TV-box/desktop users; full touch support with 56 px minimum targets.

Testing commitment: one playtest round specifically with 2–3 users aged 60+ before launch (see §30).

---

# 21. Technical Architecture

## 21.1 Why Vite + TypeScript + Phaser 3 (and not Unity/Godot)

1. **Leverage over learning curve.** You are a professional TS/React/Node developer. Phaser is "just a JS library": your existing debugging (Chrome DevTools), tooling (Vite, ESLint, Vitest), and language skills transfer 100%. Unity means C#, a proprietary editor, scene serialization, and a 30–60 MB WebGL payload; Godot means GDScript and a 20–40 MB wasm export. Either would burn 2–4 weeks on tooling alone — fatal for a solo timeline.
2. **Web-first product.** The primary target *is* the browser (hackathon demo, campaign distribution via a URL). Phaser outputs a ~1.2 MB engine + your assets; loads in seconds on a 3G connection. Unity/Godot web exports are notoriously heavy and slow to boot on low-end Android browsers — precisely your audience's devices.
3. **DOM superpower.** Quiz UI, Knowledge Cards, Library, Settings are 70% of this game's screens — and they're *forms and text*, which HTML/CSS does better than any game engine's UI system. The architecture (§21.4) deliberately renders gameplay in Phaser canvas and all content UI in DOM overlays: free responsive layout, free text wrapping, free accessibility (font scaling, screen-reader-friendly markup), free localization.
4. **Capacitor synergy.** Capacitor wraps the exact same web build for Android — one codebase, no port. Unity→Android is a separate build pipeline; here Phase 2 is `npx cap add android` plus plugin glue (§28).
5. **2D top-down is Phaser's home turf.** Arcade physics, tilemap loader with native Tiled support, sprite animation, camera follow, particle emitters — every mechanic in this document maps to a documented Phaser API. You need none of Unity's 3D/lighting/prefab machinery.
6. **Data-driven fit.** JSON-first content pipelines are natural in JS-land; your Prisma/Node instincts for schema design apply directly to the level/knowledge/question data models.

Trade-offs accepted: no visual scene editor (mitigated by Tiled for maps — the only thing that truly needs an editor), and physics limited to AABB (all we need).

## 21.2 High-level architecture

```
┌────────────────────────────  Browser / WebView ───────────────────────────┐
│  DOM UI Layer (HTML/CSS, absolutely-positioned over canvas)               │
│   MainMenu · Cards · Quiz · Library · Settings · HUD text · Modals        │
│        ▲ events (custom EventBus)            ▼ commands                   │
│  Phaser 3 Game (canvas): Boot → Preload → Game ⇄ (QuizBridge)            │
│   Systems: Input · EnemyAI · Vision · Fog · Collision · Audio · Camera    │
│        ▲                                     ▼                            │
│  Core Services (framework-agnostic TS):                                   │
│   GameState (single source of truth) · SaveService (LocalStorage)         │
│   ContentService (levels/knowledge/questions JSON) · QuizEngine           │
│   AnalyticsService (local ring buffer) · Localization · Config            │
└───────────────────────────────────────────────────────────────────────────┘
```

**Key decision — hybrid rendering:** Phaser owns the maze; DOM owns everything textual. They communicate through a tiny typed `EventBus` (`mitt` or 60-line custom). This halves UI dev time and makes accessibility (text scaling, AA contrast, tap targets) trivially CSS.

**Key decision — services are Phaser-free.** `QuizEngine`, `SaveService`, `ContentService`, `GameState` import zero Phaser → unit-testable in Vitest with no canvas, reusable if the renderer ever changes.

## 21.3 Scene management

Phaser scenes (thin — logic lives in systems/services):

- `BootScene` — config, register loaders, jump to Preload.
- `PreloadScene` — load global atlas/audio/data with progress bar; per-level assets lazy-load in `GameScene.init` (fast first paint).
- `GameScene` — the maze. Composes systems; parameterized by `{levelId, mode}`. Restart = `scene.restart(data)`.
- `UIScene` — runs parallel (`launch`) above GameScene for canvas HUD bits (cone overlays, minimap, joystick) so gameplay camera zoom never distorts HUD.
- `QuizBridgeScene` — pauses GameScene, mounts the DOM quiz, listens for result, resumes/advances.
- DOM "scenes" (menu/library/etc.) are plain TS view modules mounted into `#ui-root`; router = a 40-line state machine, no framework needed (React is available to you, but vanilla keeps the bundle lean; decision point at M6 — see roadmap).

## 21.4 Game state & save (summary; schemas §25, save details §26)

`GameState` is a plain object + pub/sub (`getState / dispatch(action) / subscribe`), Redux-shaped but 100 lines, no library. Actions: `KEY_COLLECTED`, `CHECKPOINT_REACHED`, `PLAYER_CAUGHT`, `QUIZ_ANSWERED`, `LEVEL_COMPLETED`, `SETTING_CHANGED`, `ARTIFACT_FOUND`, `CARD_REVIEWED`… Reducers are pure → Vitest-covered. `SaveService.subscribe` persists a whitelisted projection (never transient maze state) debounced 250 ms.

## 21.5 Quiz engine

Pure TS module: `createQuiz({pool, count, collectedKeyIds, playerStats, config}) → QuizInstance` with `current()`, `answer(optionId) → {correct, explanation, relatedKeyIds}`, `useHint()`, `result()`. Implements stratified selection, adaptive weighting (§12.6), option shuffling, and timing capture. The DOM quiz view is a dumb renderer over this engine.

## 21.6 Enemy AI architecture

`Enemy extends Phaser.GameObjects.Container` holding sprite + cone graphic; behavior delegated to `FSM` (states as objects: `{enter, update(dt), exit}`) + a `Blackboard` (`lastSeenPos, alertLevel, waypoints, params`). Variants subclass and override hooks only:

```ts
class CollectorBot extends Enemy {
  protected onSpot(player) { this.bus.emit('popupFreeze', ...); /* no long chase */ }
}
```

Shared services: `VisionSystem.canSee(enemy, player)` (§21.8), `Pathfinder.find(a,b)` (grid A*), `AlertNetwork` (spatial-hash broadcast for Supervisor/Director/Explorer packs). All per-mode numbers injected from `config/difficulty.ts`.

## 21.7 Fog of war implementation

```ts
// create
fog = scene.add.renderTexture(0,0,mapW,mapH).setDepth(90).fill(0x0a0c14, 0.94);
memory = scene.add.renderTexture(...).setDepth(89).fill(0x0a0c14, 0.55);
brush = radialGradientTexture(160); // generated once in Preload via canvas
// per frame (throttled to every 3rd frame)
fog.clear(); fog.fill(0x0a0c14, 0.94);
fog.erase(brush, player.x-80, player.y-80);       // live sight
memory.erase(brush, player.x-80, player.y-80);    // permanent 35% reveal trail
```
Cost: two RT erases per 3 frames — comfortably 60 FPS on low-end. Wall-aware shadowcasting (stamping a cone-clipped polygon instead of a circle) is a stretch upgrade using the same rays as §21.8.

## 21.8 Vision cone implementation

```ts
canSee(e: Enemy, p: Player): boolean {
  const d = dist(e, p);
  if (d > e.range) return false;
  const ang = angleDiff(e.facing, angleBetween(e, p));
  if (Math.abs(ang) > e.halfAngle) return false;
  return !wallBetween(e.tile, p.tile);   // DDA walk over wall layer, no allocs
}
```
`wallBetween` = classic DDA grid traversal (Amanatides & Woo), ~30 lines. Cone rendering: 9 rays across the arc, each shortened to first wall hit, filled as a `Phaser.GameObjects.Graphics` polygon, redrawn only when facing/position changes ≥ epsilon.

## 21.9 Collision, input, audio, assets

- **Collision:** Arcade static wall layer + overlap sensors (keys, checkpoints, traps, door zones) via `physics.add.overlap` with cooldown flags.
- **InputSystem:** normalizes keyboard/touch/gamepad into one `{move: Vector2, interactPressed}` intent per frame; virtual joystick = `rexvirtualjoystick` plugin or ~120-line custom; tap-to-move feeds the same intent from an A* path follower.
- **AudioManager:** wraps Phaser sound; channels (music/sfx/ui) with per-channel volume from settings; `playMusic(key,{crossfadeMs})`; chase-stem layer via a second synced sound faded in/out; handles WebAudio unlock-on-first-gesture (mobile requirement).
- **AssetManager:** manifest-driven (`data/manifest.json`) — global bundle vs per-level bundles; `loadLevelBundle(id)` before scene start, `unloadLevelBundle(prev)` after (texture memory hygiene for 2 GB phones).

## 21.10 Configuration & constants

`src/config/` exports typed frozen objects: `gameConfig` (tile size, speeds), `difficulty.ts` (per-mode table §9), `quizConfig`, `progressionConfig` (star rules, XP), `flags.ts` (feature flags: `tts`, `dailyChallenge`, `cloudSave` — all future features ship as dark flags so architecture stays honest).

## 21.11 Data-driven architecture

Engine code never contains content. Adding Level 11 = new `.tmx` + 3 JSON files + a manifest entry. Content JSONs validated at build time by a `scripts/validate-content.ts` (zod schemas mirrored from §25) run in CI/pre-commit — catches broken `keyId` references, missing answers, and orphan questions before runtime. (Your existing zod/Prisma schema habits apply directly.)

## 21.12 Localization

`data/i18n/{en,hi}.json` flat-key files; `t(key, params)` helper; all UI strings keyed from day one (retro-keying later is misery). Knowledge/question JSONs carry per-locale blocks (`"title": {"en": "...", "hi": "..."}`); v1 ships `en` complete + `hi` slots empty-falling-back-to-en. Font subsets include Devanagari for Nunito (Noto fallback).

## 21.13 Analytics service

Local-first (privacy + offline): events appended to a capped ring buffer in LocalStorage (`kk_analytics`, max 500 events, FIFO). Event shape `{t, type, levelId?, mode?, payload}`. The Statistics screen is computed from this buffer + aggregates in the save file. A `flush(endpointUrl)` method exists behind `flags.remoteAnalytics` for future campaign deployments (batched POST, anonymous installId, opt-in consent screen) — nothing ships enabled.

---

# 22. Folder Structure

```
knowledge-is-the-key/
├─ index.html                  # canvas + #ui-root mount
├─ vite.config.ts              # aliases (@/), asset handling, PWA plugin (later)
├─ capacitor.config.ts         # Phase 2
├─ public/                     # copied verbatim (favicons, og-image)
├─ scripts/
│  └─ validate-content.ts      # zod validation of all data/ JSON (pre-commit)
├─ src/
│  ├─ main.ts                  # boot: services → Phaser.Game → DOM router
│  ├─ assets/                  # imported-by-Vite binaries
│  │  ├─ audio/{music,sfx}/    # .ogg + .m4a
│  │  ├─ images/{ui,cards}/    # UI art, card illustrations
│  │  ├─ sprites/              # atlases (player, enemies, props) + .json
│  │  ├─ tilesets/             # tileset PNGs used by Tiled
│  │  ├─ tilemaps/             # exported .tmj (JSON) per level
│  │  └─ fonts/                # Nunito, Atkinson Hyperlegible (woff2)
│  ├─ data/                    # ALL game content (no code)
│  │  ├─ manifest.json         # level registry + asset bundles
│  │  ├─ levels/levelN.json    # per-level meta (name, theme, counts, refs)
│  │  ├─ knowledge/levelN.json # Knowledge Key cards
│  │  ├─ questions/levelN.json # quiz pools
│  │  ├─ achievements.json
│  │  └─ i18n/{en,hi}.json
│  ├─ scenes/                  # Phaser scenes (thin orchestration only)
│  │  ├─ BootScene.ts · PreloadScene.ts · GameScene.ts
│  │  ├─ UIScene.ts · QuizBridgeScene.ts
│  ├─ systems/                 # gameplay logic operating on entities
│  │  ├─ InputSystem.ts · CameraSystem.ts · FogOfWar.ts
│  │  ├─ VisionSystem.ts · Pathfinder.ts · AlertNetwork.ts
│  │  ├─ TrapSystem.ts · CheckpointSystem.ts · InteractionSystem.ts
│  ├─ entities/                # game objects
│  │  ├─ Player.ts · Enemy.ts · enemies/{Angler,Caller,…}.ts
│  │  ├─ KnowledgeKey.ts · Door.ts · Switch.ts · Trap.ts · Artifact.ts
│  ├─ core/                    # framework-agnostic services (Vitest-covered)
│  │  ├─ GameState.ts · SaveService.ts · ContentService.ts
│  │  ├─ QuizEngine.ts · AnalyticsService.ts · EventBus.ts · i18n.ts
│  ├─ ui/                      # DOM layer
│  │  ├─ router.ts · components/ (Button, Modal, Card, StarBar…)
│  │  ├─ screens/ (MainMenu, LevelSelect, Quiz, Library, Settings,
│  │  │            Achievements, Statistics, Results, PauseMenu)
│  │  └─ styles/ (tokens.css, base.css, screens/*.css)
│  ├─ config/                  # gameConfig, difficulty, quizConfig, flags
│  ├─ types/                   # shared TS types = data schemas (§25)
│  └─ utils/                   # math, geometry (DDA), random (seeded), dom
└─ tests/                      # Vitest: core/ + systems pure parts
```

**Why this shape:** `core/` has zero Phaser imports (testability); `data/` is the entire curriculum (hand to a content writer without touching code); `systems/` vs `entities/` separates *rules* from *things* (an Enemy is dumb; VisionSystem knows sight); `ui/` mirrors your Next.js component instincts.

# 23. Scene Architecture

Lifecycle per level:

```
LevelSelect(DOM) ─start(levelId,mode)→ GameScene.init
  → loadLevelBundle → build tilemap → spawn entities from Tiled objects
  → UIScene.launch (HUD) → play
KEY_COLLECTED → pause physics → DOM card → resume
Door interact (all keys) → QuizBridgeScene: GameScene.pause → DOM quiz
  → pass: LEVEL_COMPLETED → Results(DOM) → GameScene.shutdown (unload bundle)
  → fail: options panel → retry quiz | GameScene.resume (revisit maze)
Pause → GameScene.pause + PauseMenu(DOM); Restart → scene.restart({levelId,mode})
```

Tiled conventions (the "level authoring contract"): layers `floor`, `walls` (collides), `decor`; object layers `spawns` (player, enemies w/ `type`,`patrolId`), `patrols` (polylines, `id`,`loop`,`waitAt`), `items` (keys w/ `keyId`, artifact), `logic` (checkpoints, traps w/ `type`+params, switches w/ `targetDoorId`, doors, exit). GameScene contains **no per-level code** — special mechanics are `TrapSystem`/entity types switched on Tiled `type` fields.

---

# 24. Data Models & 25. JSON Schemas

TS types in `src/types/` are the single source of truth; zod mirrors validate `data/` at build time.

## 25.1 Knowledge Key (`data/knowledge/level2.json`)

```json
{
  "levelId": "level2",
  "topic": "phishing",
  "keys": [
    {
      "id": "phish_sender_address",
      "order": 1,
      "illustrationId": "card_email_lookalike",
      "title":       { "en": "Check the Real Email Address", "hi": "" },
      "explanation": { "en": "Scammers fake the display name. Always open and read the actual address behind it.", "hi": "" },
      "example":     { "en": "support@amaz0n-help.com looks official — the zero gives it away.", "hi": "" },
      "takeaway":    { "en": "Verify the address before you click.", "hi": "" }
    }
  ]
}
```

## 25.2 Quiz Question (`data/questions/level2.json`)

```json
{
  "levelId": "level2",
  "pool": [
    {
      "id": "q_phish_004",
      "type": "mcq",                      // mcq | tf | scenario | image | spot
      "difficulty": 2,
      "relatedKeyIds": ["phish_sender_address"],
      "prompt": { "en": "Which sender address is most likely genuine?" },
      "options": [
        { "id": "a", "text": { "en": "support@amaz0n-help.com" } },
        { "id": "b", "text": { "en": "care@amazon-refunds.co" } },
        { "id": "c", "text": { "en": "no-reply@amazon.in" }, "correct": true },
        { "id": "d", "text": { "en": "amazon@gift-winner.net" } }
      ],
      "feedback": {
        "correct": { "en": "Right — official domain, nothing bolted on." },
        "wrong":   { "en": "Lookalike domains add words or swap letters. The official domain stands alone." }
      },
      "imageId": null,
      "hotspots": null                    // for spot-type: [{x,y,w,h,label}]
    }
  ]
}
```

## 25.3 Level meta + patrols (`data/levels/level2.json` — patrol *geometry* lives in Tiled; this file holds behavior params)

```json
{
  "id": "level2", "index": 2, "name": { "en": "The Bait Harbor" },
  "topic": "phishing", "tilemap": "level2.tmj", "musicKey": "music_harbor",
  "paletteId": "harbor", "keyCount": 7, "artifactId": "art_golden_hook",
  "quiz": { "count": 6, "passPct": 70 },
  "enemies": [
    { "spawnId": "e1", "type": "patrol",  "patrolId": "p1", "waitMs": 800 },
    { "spawnId": "e2", "type": "angler",  "sweepDegPerSec": 40, "arcDeg": 120 }
  ],
  "modeOverrides": { "explorer": { "extraEnemies": ["e4"], "extraTraps": ["t5","t6"] } }
}
```

## 25.4 Save file (`localStorage["kk_save_v1"]`)

```json
{
  "schemaVersion": 1,
  "createdAt": 1752900000000, "updatedAt": 1752900500000,
  "profile": { "xp": 740, "title": "Fraud Fighter", "lastMode": "guided" },
  "progress": {
    "tutorialDone": true,
    "levels": {
      "level1": {
        "guided":   { "completed": true, "stars": 3, "bestQuizPct": 100,
                      "catches": 0, "timeMs": 412000, "attempts": 1 },
        "explorer": { "completed": false, "stars": 0 }
      }
    },
    "artifacts": ["art_golden_hook"],
    "achievements": { "ach_first_steps": 1752900100000 }
  },
  "knowledge": {
    "collected": { "phish_sender_address": { "at": 1752900200000, "views": 3,
                    "accuracy": { "right": 2, "wrong": 1 }, "lastReviewedAt": 1752900400000 } }
  },
  "settings": { "textScale": 1.25, "highContrast": false, "palette": "default",
                "musicVol": 0.8, "sfxVol": 1, "extraAudioCues": false,
                "reducedMotion": false, "quizTimer": true, "locale": "en",
                "joystickSide": "left", "joystickScale": 1.2, "tapToMove": false },
  "review": { "streakDays": 3, "lastReviewDate": "2026-07-18" }
}
```

## 25.5 Achievements (`data/achievements.json`)

```json
{ "id": "ach_ghost", "icon": "ghost", "secret": false,
  "title": { "en": "Ghost" }, "desc": { "en": "Finish any level without being spotted once." },
  "trigger": { "event": "LEVEL_COMPLETED", "where": { "detections": 0 } } }
```
Triggers are declarative predicates evaluated by `AchievementService` on GameState actions — new achievements need zero engine code.

## 25.6 Analytics event

```json
{ "t": 1752900300000, "type": "quiz_answer",
  "levelId": "level2", "mode": "guided",
  "payload": { "qid": "q_phish_004", "correct": false, "ms": 9200, "hint": false } }
```

# 26. Save System

- **Storage:** LocalStorage key `kk_save_v1` (+ `kk_analytics`). Single profile. Size budget < 100 KB (fits comfortably in the 5 MB quota).
- **When:** debounced (250 ms) subscriber on GameState after whitelisted actions; also on `visibilitychange→hidden` (mobile kill-safety). Never mid-frame.
- **What is NOT saved:** live maze state (positions, alert states). Quitting mid-level restarts that level — collected *cards* persist (they're knowledge!), but key *pickups* reset with the maze so the level stays coherent. This is deliberately simple and honest; full mid-maze resume is a future feature behind versioned schema.
- **Migration:** `schemaVersion` + ordered migration functions `[v1→v2, …]` run on load; unknown/corrupt JSON → backup to `kk_save_backup` + fresh save + apologetic toast (never a crash).
- **Integrity:** JSON.parse in try/catch; zod-parse with `.catch` defaults per field so one bad field never nukes the profile.
- **Export/Import (v1.1):** "Copy save code" (base64) in Settings — poor-man's cloud save, great for device migration in low-connectivity contexts.
- **Capacitor note:** WebView LocalStorage can be evicted; Phase 2 swaps the storage adapter to `@capacitor/preferences` behind the existing `StorageAdapter` interface (`get/set/remove`) — one file changes.

# 27. Performance Optimization

Budget: 60 FPS on a 2 GB-RAM Android (≈2019 WebView), first playable paint < 4 s on 3G.

- **Draw calls:** all sprites in ≤3 texture atlases (global UI, characters, per-level tiles) → tilemap = 1 draw per layer, sprites batch. Target < 40 draw calls in play.
- **Allocation hygiene:** zero `new`/closures in `update()` paths — reused temp vectors, DDA raycast alloc-free, cone Graphics redrawn only on change, fog throttled to every 3rd frame.
- **AI throttling:** vision checks staggered round-robin (≤3 enemies test per frame); A* only on 300 ms re-path ticks; pathfind grid = precomputed walkability bitfield.
- **Loading:** per-level asset bundles (§21.9); audio lazy after first gesture; fonts `font-display: swap`; Vite code-splits DOM screens; brotli-served static hosting.
- **Memory:** unload previous level bundle textures; particle emitters pooled & capped (≤40); no per-frame string building (HUD updates only on state change).
- **Rendering:** `roundPixels: true`, `pixelArt: false`, resolution capped at `min(devicePixelRatio, 2)`; `powerPreference: 'high-performance'` off on mobile (battery).
- **Responsiveness:** Phaser `Scale.FIT` + `autoCenter`, logical resolution 960×540 with UI in DOM (free reflow); portrait swaps to 540×960 layout variant — camera code is orientation-agnostic.
- **Instrumentation:** dev overlay (FPS, draw calls, heap) behind `?debug=1`; performance regression checked on a real low-end device at every milestone exit (non-negotiable ritual).

# 28. Future Scalability

Architecture hooks already in place (all behind `config/flags.ts`):

- **Daily Challenges:** seeded RNG (util already seeded-capable) + a `challenges.json` recipe format (levelId + modifier list: "no minimap", "double bots") — needs only a screen.
- **Leaderboards / Cloud Save:** `StorageAdapter` + `AnalyticsService.flush()` give the sync seams; backend would be a small Node/Prisma service (your home turf) with anonymous install IDs.
- **Teacher / Campaign Dashboard:** the analytics event taxonomy (§29) is designed to aggregate into cohort metrics; a future consent-gated `remoteAnalytics` flush feeds a dashboard (Next.js — reuse your CYNQ chart stack).
- **Government Campaign Mode:** white-label theming = palette tokens + logo slots in `tokens.css` + a `campaign.json` (title, locales, level subset). No code fork.
- **Multiplayer Race Mode:** out of scope structurally (would need netcode), but the deterministic seeded levels + timeMs tracking make *asynchronous* ghost-races feasible cheaply.
- **Procedural mazes:** the Tiled contract (§23) means a generator only has to emit the same object model; a `MazeGenerator → InMemoryTilemap` adapter slots beneath GameScene untouched.
- **AI-generated quiz questions:** `QuizEngine` consumes any pool matching the schema; a future authoring script can call an LLM to *draft* questions into `data/questions/` for human review (never runtime generation — quality control for educational claims).
- **TTS narration:** Web Speech API adapter stubbed in AudioManager (`narrate(cardId)`), flag-gated.
- **Seasonal events:** manifest supports `eventLevels[]`; Level Select renders extra nodes when present.

# 29. Analytics & Learning Metrics

All local (§21.13); the Statistics screen is the player-facing view, the same data answers program-effectiveness questions when remote flush is enabled for campaigns.

**Events:** `level_start/complete/abandon`, `key_collected`, `card_reread`, `caught`, `trap_hit`, `quiz_start/answer/complete`, `hint_used`, `review_session`, `achievement`.

**Derived metrics & the question each answers:**

- **Completion funnel** (starts→completes per level): where do players drop? A cliff at L6 = difficulty spike to fix.
- **Avg first-attempt quiz score per topic:** is teaching working *before* retries mask it?
- **Retry count distribution:** >2 median retries on a level = quiz too hard or cards unclear.
- **Time per level & time-on-card:** cards skimmed in <4 s correlate with wrong answers → flag those cards for rewrite.
- **Most-failed questions / weakest concepts:** direct content-fix worklist; also drives adaptive Final-Level weighting — analytics feeding back into pedagogy.
- **Knowledge retention proxy:** accuracy on Final-Level items vs the same topic's original level accuracy, and Review-Mode accuracy over time (spaced recall curve).
- **Progression & streaks:** sessions/week, revision streak — engagement health for a campaign report.

Privacy stance: no PII, no identifiers beyond a random installId (only if remote flush is ever consented), full data visible to the player in Statistics, one-tap wipe in Settings. DPDP-friendly by construction.

# 30. Testing Strategy

- **Unit (Vitest, `core/` + pure systems):** QuizEngine selection/adaptivity/shuffle invariants; GameState reducers; SaveService migrations & corrupt-input recovery; achievement predicates; DDA raycast against fixture grids; star calculator. Target ≥80% coverage on `core/`.
- **Content validation (CI + pre-commit):** zod pass over all `data/`; referential checks (every `relatedKeyId` exists, every level in manifest has 3 JSONs + tmj, every question pool ≥2.5× quiz count, every locale key present in `en`).
- **Integration (Playwright, smoke):** boot → tutorial completes with scripted inputs; collect-all-keys → quiz pass → next level unlocked; save persists across reload; settings (text scale, palette) apply.
- **Manual playtest protocol per milestone:** self-run "golden path" checklist + FPS check on the reference low-end phone.
- **Human playtesting rounds:** R1 after M5 (3 gamers — mechanics feel), R2 after M7 (3 non-gamers incl. 60+ — Guided Mode comprehension: can they finish L1–L3 unassisted? think-aloud), R3 after M9 (mixed, full campaign + quiz-fatigue survey). Each round has a written script and a fix budget of 1 week.
- **Educational efficacy micro-study (pre-launch, optional but hackathon-gold):** 10 participants, 8-question pre-test → play L1–L3 → same-form post-test after 48 h. Even n=10 pre/post deltas make a compelling demo-day slide.

# 31. Risks & Mitigation

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| 1 | Players skim/skip educational content | High | Critical | Cards are mandatory-to-progress (door counts keys), 15-second short, shown at reward moments; quiz enforces recall; time-on-card analytics flags skim-prone cards for rewrite |
| 2 | Repetitive gameplay by mid-campaign | Med | High | One new mechanic + one new enemy archetype per level (§10); level sizes/layout archetypes vary (spiral→hub→vertical→plaza→river…); artifacts & stars add replay texture |
| 3 | Quiz fatigue | Med | High | 5–8 questions max per door; 5 varied question types; instant feedback keeps it game-like; Final Level spreads recall across mid-level seals instead of one 30-question exam |
| 4 | Difficulty spikes lose novices | Med | High | All tuning in one config file; Guided Mode + Ghost Walk mercy; funnel analytics locate spikes; L6 (hardest maze) explicitly tuned with the 60+ playtest round |
| 5 | Senior accessibility gaps discovered late | Med | High | Accessibility is in the v1 requirement list (§20), tested in R2 with real 60+ users, tap-to-move as the motor-impairment escape hatch |
| 6 | Solo-dev scope overrun | High | High | Content is 10 levels of *data*, not code — the engine freezes at M5; levels can be cut to 6+Final without touching architecture; strict milestone exits with playable builds |
| 7 | Low-end WebView performance | Med | Med | Perf budget & rituals (§27); hybrid DOM UI keeps canvas load tiny; fog/AI throttling designed in from day one |
| 8 | Content accuracy/legal (naming real brands, real fraud advice) | Low | High | Invented brands in examples; advice reviewed against RBI/I4C public guidance; report-channel info (1930, cybercrime.gov.in) verified before release |
| 9 | LocalStorage save loss (browser clear / WebView eviction) | Med | Med | Export save-code (v1.1); Capacitor Preferences adapter in Phase 2; save is small enough to re-earn without rage (levels replay fast) |
| 10 | Tiled↔code contract drift | Med | Med | The authoring contract (§23) is written down; content validator checks map object requirements; one shared prop-name constants file |

# 32. Development Roadmap

Assumes ~20 focused hrs/week alongside a job. Every milestone exits with a **playable build** + the perf ritual (§27). Dependencies noted; total ≈ **330 h / 12 weeks**.

| M | Deliverable | Contents | Est. | Depends on |
|---|---|---|---|---|
| M0 | Skeleton (wk 0) | Vite+TS+Phaser boot, folder structure, EventBus, GameState shell, CI (typecheck+Vitest+content-validate), deploy pipeline (Netlify/Pages) | 10 h | — |
| M1 | Core movement (wk 1) | Player controller, Arcade collision vs a hand-made Tiled test map, camera follow, desktop+touch input, interact prompt | 25 h | M0 |
| M2 | Maze system (wk 2) | Tiled authoring contract, entity spawning from objects, doors/switches, checkpoints, keys (pickup → placeholder card), exit gate counting | 30 h | M1 |
| M3 | Enemy AI (wk 3–4) | FSM (all 5 states), patrol from polylines, vision cone (DDA + render), A* chase/search, catch→respawn, difficulty config, 2 variants (Angler, Caller) | 45 h | M2 |
| M4 | Knowledge system (wk 5) | Card DOM modal, knowledge JSON pipeline, Library screen (browse/search/progress), save of collected cards | 25 h | M2 |
| M5 | Quiz engine (wk 6) | QuizEngine (pure) + all 5 question renderers, feedback/retry flow, adaptive selection, door integration, unit tests. **Engine freeze after M5.** | 35 h | M4 |
| M6 | Full UI shell (wk 7) | Menu, Level Select, Pre-Level, Pause, Results, Settings (all accessibility toggles live), Achievements, Statistics; DOM router; styles/tokens | 35 h | M5 |
| M7 | Content & progression (wk 8–9) | Author all 10 maps in Tiled + all knowledge/question JSON (≈70 cards, ≈150 questions), remaining enemy variants & themed traps, stars/XP/badges, fog of war, tutorial level. *Largest content push — parallelizable with a writer if available.* | 60 h | M3,M5,M6 |
| M8 | Audio (wk 10) | AudioManager, full SFX pass, music + chase stem, audio settings & extra-cues mode | 15 h | M6 |
| M9 | Polish & test (wk 10–11) | Particles/juice, animations pass, playtest rounds R2–R3 + fixes, perf pass on reference phone, content proofread, achievements pass, PWA manifest + offline cache | 35 h | M7,M8 |
| M10 | Android via Capacitor (wk 12) | `cap add android`, Preferences storage adapter, safe-area/notch CSS, back-button handling, WebView perf check, splash/icons, signed AAB, closed-track upload | 15 h | M9 |

**Critical path:** M1→M2→M3→M5→M7→M9. M4/M6/M8 can flex around it. **Hackathon cut:** a compelling vertical slice = M0–M5 + Tutorial + L1–L2 content (~135 h); the roadmap is explicitly shaped so that slice exists early.

---

# 33–35. PRD / GDD / TDD Consolidation

This document is deliberately written as the union of all three; this section maps chapters to deliverables so it can be handed over as any of them:

- **PRD (what & why):** §1–6 (problem, audience, objectives, loop), §14–16 (progression/reward/library as product features), §20 (accessibility requirements), §28–29 (roadmap of value, success metrics), §31 (risks), §32 (plan). **Launch requirements (v1 definition of done):** Tutorial + 10 levels playable in both modes on web; ≥60 knowledge cards; ≥150 questions; full Settings accessibility set; offline-capable PWA; Statistics screen; save persistence; 60 FPS on reference device. **Non-goals v1:** accounts, servers, multiplayer, iOS, mid-maze resume, TTS.
- **GDD (how it plays):** §6–19 in full — loop, mechanics, tutorial, modes, per-level designs, keys, quiz, AI, progression, rewards, library, UI, art, audio.
- **TDD (how it's built):** §21–27 + §30 — architecture and rationale, folder structure, scene lifecycle, data schemas, save, performance, testing; plus the Tiled authoring contract (§23) and config-driven tuning (§13.5, §21.10).

**Final note to the developer:** the two highest-leverage habits for this project are (1) *freeze the engine at M5 and become a content author*, and (2) *never hard-code what can live in `data/` or `config/`*. Everything else in this document is in service of those two.

— End of Document —
