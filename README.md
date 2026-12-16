# Lindsay Brunner - Personal Website

[![Netlify Status](https://api.netlify.com/api/v1/badges/e566bc7d-91da-44d9-836f-389a1d193c75/deploy-status)](https://app.netlify.com/projects/angry-minsky-477f42/deploys)

> Experienced content strategist, developer advocacy leader, and actually kinda cool human who transforms complex technology concepts into content experiences that developers and technical audiences love.

This is the source code for Lindsay Brunner's personal website, built with Hugo and deployed on Netlify. The site showcases expertise in developer advocacy, content strategy, and technical leadership.

## Table of Contents

- [Live Site](#-live-site)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Quick Start](#-quick-start)
- [Available Scripts](#-available-scripts)
- [Project Structure](#-project-structure)
- [React Islands](#-react-islands)
- [Content Management](#-content-management)
  - [Blog](#blog)
  - [Nemesis](#nemesis)
  - [LOTR: FotF](#lotr-fotf)
  - [Recipes](#recipes)
  - [Shared content maintenance](#shared-content-maintenance)
- [Security & Dependency Monitoring](#-security--dependency-monitoring)
- [Social Sharing Images (Open Graph)](#-social-sharing-images-open-graph)
- [Styling](#-styling)
- [Testing](#-testing)
- [AI Assistant Guidelines](#-ai-assistant-guidelines)
- [SEO & Analytics](#-seo--analytics)
- [Deployment](#-deployment)
- [License](#-license)

## 🚀 Live Site

Visit the live site at: [lindsaybrunner.com](https://lindsaybrunner.com)

## 🛠 Tech Stack

- **Static Site Generator**: [Hugo](https://gohugo.io/) v0.172.3 (pinned in `netlify.toml` and `.github/workflows/image-runtime.yml`)
- **Interactive Pages**: React islands bundled with Vite for the homepage and About page
- **Styling**: Custom CSS with modern design principles and responsive layouts
- **UI Components**: Aceternity UI components adapted into the local React island layer
- **Hosting**: [Netlify](https://netlify.com) with continuous deployment
- **Content Management**: Markdown files with Hugo's content organization
- **Performance**: Optimized with Hugo's built-in minification and asset processing
- **Analytics**: [Plausible Analytics](https://plausible.io/) for privacy-friendly analytics
- **RSS Feed**: Built-in Hugo RSS feed generation
- **Responsive Design**: Mobile-first approach with optimized layouts for all devices

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) 24 LTS (specified in `.nvmrc`; use `nvm install && nvm use` if you use nvm)
- [npm](https://www.npmjs.com/) 11.x (bundled with Node.js 24)
- [Hugo](https://gohugo.io/installation/) v0.172.3 (Netlify provides the pinned build binary; install the same version locally for `npm run dev` and `npm run build`)

## 🏃‍♀️ Quick Start

1. **Clone the repository**

   ```bash
   git clone https://github.com/LindsayB610/Lindsay-Brunner-Website.git
   cd Lindsay-Brunner-Website
   ```

2. **Select the project runtime** (when using nvm)

   ```bash
   nvm install
   nvm use
   ```

   Otherwise, install Node.js 24 LTS and confirm `node --version` reports `v24` before continuing.

3. **Install the locked dependencies**

   ```bash
   npm ci
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:1313` to see the site running locally.

Before running browser tests on a fresh machine, install the dedicated headless browser:

```bash
npx --no-install playwright install chromium-headless-shell
```

Tests use this browser without opening windows or personal browser profiles. See [dependency maintenance](docs/dependency-maintenance.md) for clean-install checks, package upgrades, and hosted verification.

## 📝 Available Scripts

### Development and builds

- `npm run dev` - Start the Hugo development server with drafts enabled
- `npm run start` - Alternative command to start the development server
- `npm run serve` - Serve the site without draft content
- `npm run build:react` - Build the React island bundle with Vite
- `npm run build` - Build the React islands, generate OG images, then build the Hugo site for production with minification
- `npm run clean` - Remove the generated `public` directory

### Testing and validation

- `npm test` - Run all tests (builds site, validates HTML, checks links, validates content, React islands, accessibility, spell check, OG images, scheduling, search JSON, recipe template, dietary labels, mobile responsive)
- `npm run test:content` - Run content validation tests only
- `npm run test:blog` - Bounded blog-post checks: build, content validation, migration, navigation, Codex display article images, and Workshop launch source contracts, changed-file spell check, OG image validation, and scheduling workflow tests; does not run browser-render suites
- `npm run test:codex-display` - Browser-free checks of progress-gallery data, rendered slides and accessible captions, and responsive image files; run `npm run build` first
- `npm run test:blog-migration` - Validates dated blog permalinks, legacy redirect ordering, canonical URLs, RSS, sitemap output, and removal of stale section references
- `npm run test:recipes` - Bounded recipe checks: build, content validation, changed-file spell check, OG image validation, recipe search JSON, recipe template, and dietary label tests; does not run React island suites
- `npm run test:html` - Validate generated HTML
- `npm run test:links` - Check for broken internal links (starts dev server, waits for ready, runs check, then stops server)
- `npm run test:homepage` - Validate the homepage React island integration, fallback behavior, and protected markup
- `npm run test:workshop` - Create a fresh build, then validate Workshop source, rendered markup, tracking, and headless browser layout
- `npm run test:default-branch` - Guard docs, templates, scripts, and config against deprecated default-branch references
- `npm run test:accessibility` - Run rendered accessibility checks for the homepage and About page
- `npm run test:spell` - Spell check modified content files (git diff)
- `npm run test:spell:all` - Spell check all content files
- `npm run test:og-images` - OG image generation validation
- `npm run test:schedule` - Scheduled posts workflow validation
- `npm run test:search-json` - Recipe search JSON index validation
- `npm run test:nemesis` - Nemesis tracker data and rendered aggregate validation
- `npm run test:fate` - Lord of the Rings: Fate of the Fellowship tracker data, image contract, visual contract, and rendered aggregate validation
- `npm run test:recipe-template` - Recipe template structure validation
- `npm run test:dietary` - Dietary label validation (allowed values, no duplicates)
- `npm run test:mobile` - Static and rendered mobile/responsive validation
- `npm run test:netlify-build` - Guard matching Hugo pins in Netlify and image runtime CI, deterministic installation, matching Node versions across local and CI settings, and the absence of `hugo-bin`
- `npm run test:dependency-runtime` - Exercise YAML safety, image conversion and colors, and the exporter's actual rate limiter with the real Blobs SDK and an in-memory transport
- `npm run test:ai-exporter` - Validate both exporter providers, request handling, browser interactions, client bundle boundaries, and real fixture-based Markdown/PDF rendering

### Content and asset workflows

- `npm run generate:og-images` - Generate OG images for recipes (creates SVG files for editing)
- `npm run generate:png` - Convert SVG to PNG for social media compatibility (usage: `npm run generate:png -- static/images/social/working-files/recipe-xxx-og.svg`)
- `npm run schedule-posts` - Check and auto-publish scheduled posts (runs automatically via GitHub Actions)
- `node scripts/fix-diagram-backgrounds.js` - Fix diagram image background colors to match site black (#000000). Add new diagram filenames to the `diagramFiles` array in the script before running. **Note**: Currently only relevant for diagrams placed in blog posts, not other types of images or other page types.

### Maintenance and security

- `npm run check:hugo` - Check Hugo version, security status, and available updates
- `npm run check:dependencies` - Check all dependencies (npm packages, Node.js, GitHub Actions) for security issues and updates
- `npm run optimize:images` - Optimize image file sizes (usage: `npm run optimize:images -- static/images/file.jpg`)
- `npm run optimize:images -- --cleanup-backups` - Optimize images and automatically delete backup files after successful optimization
- `npm run cleanup:backups` - Clean up existing backup files created by image optimization

## 📁 Project Structure

```
├── archetypes/          # Content templates
├── content/             # Site content (Markdown files)
│   ├── about/           # About page content
│   ├── fate-of-the-fellowship/ # LOTR: FotF tracker section content
│   ├── nemesis/         # Nemesis tracker section content
│   ├── blog/            # Blog posts
│   ├── recipes/         # Recipe content
│   └── _index.md        # Homepage content
├── data/                # Structured data files for Hugo
│   ├── fate-of-the-fellowship/ # LOTR: FotF tracker metadata and sessions
│   └── nemesis/         # Nemesis tracker data
│       ├── games.yaml   # Valid games and setup metadata
│       └── sessions/    # One YAML file per logged session
├── docs/                # Project documentation and content templates
│   ├── blog-template.md
│   ├── recipe-template.md
│   ├── fate-of-the-fellowship-tracker.md
│   ├── fate-of-the-fellowship-tracker-plan.md
│   └── nemesis-tracker.md
├── layouts/             # Hugo templates
│   ├── _default/        # Default page layouts
│   ├── partials/        # Reusable template components
│   │   └── react-assets.html # Loads Vite-built React island assets
│   ├── about/           # About page specific layout
│   ├── fate-of-the-fellowship/ # LOTR: FotF tracker layout
│   ├── nemesis/         # Nemesis tracker layout
│   ├── blog/        # Blog section layout
│   ├── recipes/         # Recipes section layout
│   │   └── list.json    # Recipe search JSON index template
│   ├── 404.html         # 404 error page
│   └── index.html       # Homepage layout
├── static/              # Static assets
│   ├── css/             # Stylesheets
│   ├── favicons/        # Site favicons
│   ├── images/          # Site images
│   │   └── social/      # Social sharing (Open Graph) images for posts and default site image
│   │       └── working-files/  # Editable SVG files for OG images (before PNG conversion)
│   ├── _headers         # Netlify headers configuration
│   └── _redirects       # Netlify redirects configuration
├── src/                 # React island source and Aceternity-derived blocks
│   ├── block/           # Local component blocks used by React pages
│   ├── components/      # Shared React UI helpers
│   └── react/           # Homepage/About entrypoints and island styles
├── tests/               # Test files
│   ├── content-checks.js # Content validation tests
│   ├── homepage-react-island.test.js # Homepage island source/build guardrails
│   ├── react-accessibility-render.test.js # Rendered accessibility checks
│   ├── react-mobile-render.test.js # Rendered mobile checks for React pages
│   ├── mobile-responsive.test.js # Static responsive CSS checks
│   ├── fate-of-the-fellowship-tracker.test.js # LOTR: FotF tracker validation
│   ├── nemesis-tracker.test.js # Nemesis tracker data and aggregate validation
│   ├── spell-check.js   # Spell checking script
│   ├── og-image-generation.test.js # OG image generation validation
│   ├── schedule-posts.test.js # Scheduled posts workflow validation
│   ├── recipe-search-json.test.js # Recipe search JSON index validation
│   └── recipe-template.test.js # Recipe template structure validation
├── scripts/             # Build and automation scripts
│   ├── generate-og-images.js # Generate OG images for recipes
│   ├── generate-png-from-svg.js # Convert SVG to PNG for social media
│   ├── fix-diagram-backgrounds.js # Fix diagram image backgrounds to match site black (#000000)
│   ├── optimize-images.js # Optimize image file sizes with automatic backup cleanup
│   ├── schedule-posts.js # Auto-publish scheduled posts script
│   ├── check-hugo-version.js # Check Hugo version and security status
│   └── check-dependencies.js # Check all dependencies for security and updates
├── agents.md            # AI assistant guidelines (for Cursor, Copilot, etc.)
├── BRAND.md             # Brand guidelines and design system
├── components.json      # shadcn/Aceternity registry configuration
├── config.toml          # Hugo site configuration
├── netlify.toml         # Netlify deployment configuration
└── package.json         # Node.js dependencies and scripts
```

## ⚛️ React Islands

Most of the site is still Hugo-rendered Markdown and templates. The homepage and About page now use React islands for the more designed, interactive sections while preserving Hugo as the publishing system for blog, recipes, RSS, SEO, and Netlify deploys.

### How the islands are mounted

- `layouts/index.html` provides the homepage mount point: `#homepage-root`
- `layouts/about/single.html` provides the About page mount point: `#about-root`
- `layouts/partials/react-assets.html` reads the Vite manifest and loads the correct hashed JS/CSS files
- `src/react/homepage.tsx` and `src/react/about.tsx` are the React entrypoints
- `src/react/styles.css` contains scoped React-island styles, including reduced-motion handling
- The Hugo templates include `<noscript>` fallbacks so the pages still have meaningful content without JavaScript

### Working locally

For content-only changes, `npm run dev` is enough. For React island changes, rebuild the island bundle before refreshing Hugo:

```bash
npm run build:react
npm run dev
```

For production parity, use `npm run build`, which builds React first, then generates OG images, then builds Hugo.

### Aceternity setup

Aceternity components are pulled through the shadcn registry flow and adapted into `src/`. The registry configuration lives in `components.json`.

Do not commit an Aceternity API key directly to the repo. If the registry needs authentication, keep the key in your local machine or user-level tooling configuration, then use the documented Aceternity/shadcn command from the component page.

### Guardrails

- Keep blog, recipes, RSS, and standard content pages Hugo-native unless there is a specific reason to make a React island.
- Keep homepage and About React styles scoped to `#homepage-root` and `#about-root` so the rest of the site does not inherit island-specific behavior.
- Maintain reduced-motion support for moving logos, quote rotations, shader/canvas effects, and CSS transitions.
- Preserve the `<noscript>` fallbacks, but do not render fallback content visibly when JavaScript is enabled.

## ✍️ Content Management

### Blog

The "blog" section is where Lindsay shares insights on developer advocacy, content strategy, and technical leadership.

**📋 For complete blog guidelines, see [`docs/blog-template.md`](./docs/blog-template.md)**

The template includes:
- Complete front matter template with all required and optional fields
- Content structure guidelines (flexible, unlike recipes)
- Formatting rules (headers, links, emphasis, etc.)
- OG image workflow (manual creation)
- Scheduling instructions
- Complete examples

**Quick start:**

1. **Create a new blog post using Hugo**:

   ```bash
   # Navigate to your project directory
   cd Lindsay-Brunner-Website

   # Create a new blog post (Hugo will use the archetype template)
   hugo new blog/your-blog-post-title.md
   ```

2. **Alternative: Manual file creation**:

   ```bash
   # Create the file manually in the blog directory
   touch content/blog/your-blog-post-title.md
   
   # For drafts, use the draft- prefix for easy identification:
   touch content/blog/draft-your-blog-post-title.md
   ```

3. **Use the template**: Copy the front matter template from `docs/blog-template.md` and fill in your details

4. **Set up the front matter** (the metadata at the top of your .md file):

   ```markdown
   ---
   title: "Your Blog Post Title"
   date: 2024-01-15
   slug: "your-blog-post-slug"
   description: "A compelling description that will appear in listings and SEO"
   subtitle: "Or: A brief subtitle or alternative description"
   draft: false
   ---
   ```

5. **Write your content** using Markdown syntax (see template for formatting guidelines)

6. **Optionally create OG image**: Manually create and add to `static/images/social/`, then reference in front matter

7. **For diagram images in blog posts**: If adding PNG diagram images (e.g., flowcharts, system diagrams) to blog post content, place them in `static/images/` and ensure their backgrounds match the site's true black (#000000). Add the filename to the `diagramFiles` array in `scripts/fix-diagram-backgrounds.js`, then run `node scripts/fix-diagram-backgrounds.js` to automatically fix background colors. **Note**: This script is specifically for diagrams in blog posts, not for other types of images or other page types.

8. **Test**: Run `npm run test:blog` for the bounded blog-post test bundle

**File naming conventions:**
- Use lowercase letters, hyphens, or underscores
- Be descriptive but concise
- For drafts, use `draft-` prefix: `draft-my-great-blog-post.md` (helps with organization; the `slug` field determines the URL)

#### Scheduling blog posts

The site includes an automated scheduling system that publishes draft blog posts when their publish date arrives.

**How it works:**
1. Create your post with `draft: true` and set a future `date` in the front matter
2. The GitHub Actions workflow runs twice daily (at 13:00 and 14:00 UTC) to cover both PDT and PST timezones, and checks for posts ready to publish
3. When a post's date arrives (or has passed), it automatically sets `draft: false` and commits the change
4. Netlify rebuilds the site on commit, and your post goes live

**Required front matter:**
```yaml
---
title: "Your Post Title"
date: 2025-12-15  # The date you want it to publish (YYYY-MM-DD format)
draft: true        # MUST be true for scheduling to work
description: "Your description"
subtitle: "Your subtitle"
---
```

**Workflow timing:**
1. The GitHub Actions workflow runs twice daily at:
   - 13:00 UTC (covers PDT, when 6am PT = 13:00 UTC)
   - 14:00 UTC (covers PST, when 6am PT = 14:00 UTC)

2. The script checks if:
   - The post has `draft: true`
   - The `date` has passed and it's 6am PT or later on that date
   - The post is not marked with `skip_scheduling: true`

3. When conditions are met:
   - The script sets `draft: false`
   - The change is committed and pushed
   - Netlify rebuilds the site
   - The post goes live

**Important timing details:**
- **Publication time**: Posts publish at **6am Pacific Time** on the scheduled date
- If you schedule for December 15, 2025, it will publish on December 15, 2025 at 6am PT (or later, depending on when the workflow runs)
- The workflow runs twice daily, so it will publish during one of those two check times

**Drafts without dates:**
A draft without a `date` field will **never** auto-publish. This is useful for:
- Work-in-progress posts
- Ideas you're not ready to schedule
- Posts you want to manually publish later

Example:
```yaml
---
title: "My Work in Progress"
draft: true
# No date field - will never auto-publish
description: "Still working on this"
---
```

**Preventing auto-publishing:**
If you want a draft to never auto-publish (even with a date set), add:
```yaml
---
draft: true
skip_scheduling: true  # Prevents auto-publishing
date: 2025-12-15
---
```

**Testing before scheduling:**
Test locally to see what would be published:
```bash
npm run schedule-posts
```
This shows which posts would be published without making any changes.

**Blog publishing checklist:**
- ✅ `draft: true` in front matter
- ✅ Future `date` in YYYY-MM-DD format
- ✅ No `skip_scheduling: true` (unless you want to prevent auto-publishing)
- ✅ Commit and push the file to the repository

**Example: Scheduling a post for December 20, 2025**
```yaml
---
title: "My Scheduled Blog Post"
date: 2025-12-20
draft: true
description: "This will publish on December 20, 2025 at 6am PT"
subtitle: "A scheduled post"
---
```
This will:
- Stay as a draft until December 20, 2025
- Publish on December 20, 2025 at 6am PT (or later during the workflow run)
- Not publish before that date/time

### Nemesis

The `/nemesis/` page uses Git-tracked YAML data so collaborators can log new games without any separate auth system.

**How it works:**

- Game and setup metadata lives in `data/nemesis/games.yaml`
- Each played session gets its own file in `data/nemesis/sessions/`
- The tracker page automatically reads those files and updates the records
- Setup records hide unplayed setups, except base Intruders for Nemesis and Lockdown
- Session log notes clamp to five lines with a More/Less toggle when needed
- Session photos are clickable and open in a screen-sized dialog

**To add a new session:**

1. Create a new YAML file in `data/nemesis/sessions/`
2. Name it like `YYYY-MM-DD-game-setup-board-result.yaml`
3. Replace the placeholder filename with the real date, game, setup, board, and result
4. Replace every example value inside the file
5. Add the session data using this format:

```yaml
date: "2026-03-17"
game: "nemesis"
setup: "intruders"
board: "easy"
result: "win"
players: 3
final_state_image: "/images/nemesis/session-photos/2026-03-29-nemesis-intruders-easy-loss.jpg"
note: "Short recap of what happened."
```

**GitHub shortcut:**

- The `/nemesis/` page includes a **New prefilled session** button that opens GitHub's new-file editor with a starter filename and template.
- That template is only a starting point. The filename, `date`, `game`, `setup`, `board`, `result`, `players`, and `note` all need to be updated before committing.
- Opening that page does **not** create a file by itself. A session is only created if someone actually commits the new file or opens a pull request.
- On the public repo, non-collaborators can use the same flow through a fork and submit a PR for approval.
- If you add a `final_state_image`, put it in `static/images/nemesis/session-photos/` and run `npm run optimize:nemesis-photos` before committing. The optimizer crops session photos to `2400x1350` (16:9), compresses them as progressive JPEGs, and keeps them web-friendly.
- `npm run test:nemesis` validates referenced photos, exact `2400x1350` dimensions, and file size.

**Allowed values currently in the tracker:**

- `game`: `nemesis` (core), `aftermath` (Nemesis: Aftermath on the original vessel), `lockdown` (Nemesis: Lockdown on the Martian base)
- `setup` for every game: `intruders`, `night-stalkers`, `carnomorphs`, `void-seeders`, `chytrids`
- `board`: `easy`, `hard`
- `result`: `win`, `loss`
- `players`: `2`, `3`, `4`
- `anchor`: optional stable anchor override for a migrated session; leave existing values unchanged
- `final_state_image`: optional path to a final board-state photo

**Example filename:**

```text
data/nemesis/sessions/2026-03-17-nemesis-intruders-easy-win.yaml
```

**Validate after editing:**

```bash
npm run build
npm run test:nemesis
```

For a shorter reference, see [`docs/nemesis-tracker.md`](./docs/nemesis-tracker.md).

### LOTR: FotF

The `/fate-of-the-fellowship/` page tracks Lord of the Rings: Fate of the Fellowship sessions using the same Git-tracked YAML pattern as Nemesis, with a warmer inn-ledger visual treatment.

**How it works:**

- Hero metadata lives in `data/fate-of-the-fellowship/heroes.yaml`
- Objective metadata lives in `data/fate-of-the-fellowship/objectives.yaml`
- Each played session gets its own file in `data/fate-of-the-fellowship/sessions/`
- The tracker page automatically reads those files and updates journey wins, winningest heroes/objectives, hero usage, objective attempts, and objective successes
- Optional final-state photos live in `static/images/fate-of-the-fellowship/session-photos/`
- The logging guide lives at [`docs/fate-of-the-fellowship-tracker.md`](./docs/fate-of-the-fellowship-tracker.md)

**To add a new session:**

1. Create a new YAML file in `data/fate-of-the-fellowship/sessions/`
2. Name it like `YYYY-MM-DD-result.yaml`
3. Replace the placeholder filename with the real date and result
4. Replace every example value inside the file
5. Add the session data using this format:

```yaml
date: "2026-06-12"
result: "win"
players: 3
heroes:
  - "Frodo & Sam"
  - "Legolas"
objectives:
  - "Destroy the One Ring"
  - "Challenge Sauron"
# final_state_image: "/images/fate-of-the-fellowship/session-photos/2026-06-12-win.jpg"
note: "Short recap of what happened."
```

For losses, also add `completed_objectives` and `incomplete_objectives`, and account for every objective assigned in `objectives` exactly once across those two lists.

**GitHub shortcut:**

- The `/fate-of-the-fellowship/` page includes a **New prefilled session** button that opens GitHub's new-file editor with a starter filename and template.
- Opening that page does **not** create a file by itself. A session is only created if someone commits the new file or opens a pull request.
- Run `npm run test:fate` after editing Fate metadata, sessions, images, layout, or docs.

### Recipes

The "recipes" section showcases tested recipes and kitchen experiments.

**📋 For complete recipe guidelines, see [`docs/recipe-template.md`](./docs/recipe-template.md)**

The template includes:
- Complete front matter template with all required and optional fields
- Content structure guidelines (snapshot, ingredients, method, notes)
- Formatting rules (temperatures, measurements, section separators)
- OG image workflow
- Scheduling instructions
- Complete examples

**Quick start:**

1. **Create a new recipe file**:
   ```bash
   touch content/recipes/recipe-your-recipe-name.md
   ```

2. **Use the template**: Copy the front matter template from `docs/recipe-template.md` and fill in your recipe details

3. **Follow the structure**: See the template for the standard content structure (description, snapshot, ingredients, method, notes)

4. **Generate OG image**: 
   - Run `npm run generate:og-images` to generate SVG files in `static/images/social/working-files/`
   - Edit the SVG file if needed
   - Convert to PNG: `npm run generate:png -- static/images/social/working-files/recipe-xxx-og.svg`
   - The PNG will be saved in `static/images/social/` for use as the OG image
   - Add `social_image: "/images/social/recipe-xxx-og.png"` to front matter

5. **Test**: Run `npm run test:recipes` for the bounded recipe test bundle

#### Dietary labels (optional)

Recipes can include a `dietary` front matter array for filtering and icon display. **Labels apply to the base recipe only** (main Ingredients and Method). Use exactly these values (lowercase, hyphenated):

| Label | Definition |
|-------|------------|
| **dairy-free** | Base recipe contains no milk, cream, butter, cheese, or other dairy. |
| **vegetarian** | Base recipe contains no meat, poultry, or fish. Eggs and dairy allowed. |
| **vegan** | Base recipe contains no animal products (no meat, fish, eggs, dairy, honey, etc.). |
| **gluten-free** | Base recipe contains no wheat, barley, rye, or ingredients derived from them. |

If anything in the **Notes** section (e.g. a serving suggestion or variation) would change the classification (e.g. "Serve with bread" on a gluten-free recipe), explicitly say so in that note: e.g. "The gluten-free label applies to the base recipe; serving with bread adds gluten." See `docs/recipe-template.md` for full definitions and the Notes rule.

#### Scheduling recipe posts

Recipes can also be scheduled for future publication, but they have one extra requirement.

**How it works:**
- Set `draft: true` and a future `date`
- The same GitHub Actions workflow used for blog checks scheduled recipes
- When the publish window arrives, the script flips `draft: false`

**Important difference for recipes:**
- Scheduled recipes must have `social_image` set in front matter before the publish date, or they will be skipped
- This is intentional so OG images are reviewed before recipes go live

**Testing before scheduling:**
```bash
npm run schedule-posts
```

**Workflow location:** `.github/workflows/schedule-posts.yml`

#### Recipe print functionality

Recipe pages include optimized print functionality:

**Features:**
- **Print icon button** at the top-right of the recipe header for quick access
- **Print and Email buttons** at the bottom of the recipe content (before "Make something else" section)
- **Optimized print stylesheet** that:
  - Hides navigation, headers, footers, and non-essential content
  - Uses serif fonts (Georgia) for better readability on paper
  - Displays black text on white background
  - Shows link URLs in parentheses (since links don't work on paper)
  - Includes recipe URL at the bottom for reference
  - Controls page breaks to avoid awkward splits

**Analytics tracking:**
- Print button clicks are tracked in Plausible Analytics as "Print Recipe" events
- Email button clicks are tracked as "Email Recipe" events
- Both include custom properties (recipe title and URL) for detailed analytics

**How it works:**
- Users can click the print icon at the top or the "Print" button at the bottom
- Both trigger the browser's native print dialog
- The print stylesheet automatically optimizes the layout for printing
- Email button opens the user's default email client with pre-filled subject and body

**Testing:**
- Print functionality is validated by `npm run test:content`
- Tests verify print buttons exist, print stylesheet is present, and email links are properly formatted

### Shared content maintenance

- **Homepage**: Edit `content/_index.md`
- **About**: Edit `content/about/index.md`
- **Blog listing page**: Edit `content/blog/_index.md`

#### Hugo content organization tips

- **Drafts**: Set `draft: true` to work on content without publishing
- **Draft file naming (blog only)**: Prefix draft blog files with `draft-` for easy identification (e.g., `draft-my-post.md`). The `slug` field in front matter determines the URL, so "draft" won't appear in production URLs.
- **Future dates**: Hugo won't show posts with future dates unless in draft mode
- **URL structure**: Files in `blog/` become `/blog/filename/` (or use the `slug` field in front matter)
- **Ordering**: Hugo sorts by date (newest first) by default

**Manual trigger:** You can manually trigger the scheduling workflow from the GitHub Actions tab if needed.

## 🔒 Security & Dependency Monitoring

The site includes automated security and dependency checking to ensure you're running secure, up-to-date versions of all tools and packages.

**How it works:**
1. A GitHub Actions workflow runs monthly (on the 1st of each month at 9am UTC)
2. Checks Hugo version, npm dependencies, Node.js version, and GitHub Actions
3. Runs `npm audit` to detect security vulnerabilities
4. Checks for outdated packages
5. Creates a GitHub Issue if security issues or updates are found
6. You'll receive email notifications from GitHub if you have issue notifications enabled

**Manual checks:**
```bash
npm run check:hugo          # Check Hugo version only
npm run check:dependencies # Check all dependencies (npm, Node.js, GitHub Actions)
```

**What gets checked:**
- **Hugo version**: Current version vs latest, known CVEs
- **npm packages**: Security vulnerabilities (`npm audit`), outdated packages
- **Node.js version**: Current vs latest LTS
- **GitHub Actions**: Versions used in workflows

**Email notifications:**
- GitHub will automatically send email notifications when issues are created
- Make sure you have GitHub email notifications enabled for your repository
- Go to GitHub Settings → Notifications → Issues to configure

**What triggers an issue:**
- **Security issues**: Hugo CVEs or npm vulnerabilities (critical/high severity)
- **Updates available**: Newer versions of Hugo, Node.js, or npm packages
- **Up to date**: No issue is created if everything is current

**Workflow location:** `.github/workflows/security-check.yml`

**Individual check workflows:**
- `.github/workflows/check-hugo-version.yml` - Hugo-only check (legacy, use security-check.yml instead)

## 📣 Social Sharing Images (Open Graph)

- Place all social sharing images in `static/images/social/`.
- To set a custom image for a post, add this to the post's front matter:
  ```yaml
  social_image: "/images/social/your-image.png"
  ```
- To set a default image for all pages, update `config.toml`:
  ```toml
  default_social_image = "/images/social/default-og.png"
  ```
- The site will use the post-specific image if set, otherwise the default.
- These images are used for Open Graph and Twitter card previews when your content is shared on social media.

### Generating OG Images for Recipes

The site includes automated OG image generation for recipes:

1. **Generate SVG files**: Run `npm run generate:og-images`
   - Creates editable SVG files in `static/images/social/working-files/`
   - Skips recipes that already have a `social_image` set

2. **Edit if needed**: Open the SVG file in your editor to make adjustments

3. **Convert to PNG**: Run `npm run generate:png -- static/images/social/working-files/recipe-xxx-og.svg`
   - Converts the SVG to PNG format (required for social media platforms)
   - Saves the PNG in `static/images/social/`

4. **Add to front matter**: Add `social_image: "/images/social/recipe-xxx-og.png"` to your recipe's front matter

**Note**: Social media platforms (Twitter, Facebook, LinkedIn) don't support SVG for OG images, so PNG conversion is required.

### Optimizing Images

The site includes a script to optimize image file sizes while maintaining visual quality:

**Basic usage:**
```bash
npm run optimize:images -- static/images/file.jpg
npm run optimize:images -- static/images/*.jpg  # Multiple files
```

**With automatic backup cleanup:**
```bash
npm run optimize:images -- --cleanup-backups static/images/file.jpg
```

**Manual backup cleanup:**
```bash
npm run cleanup:backups
```

**How it works:**
- Creates `.backup` files before optimizing (safety feature)
- Compresses images using Sharp with quality settings optimized for web
- Resizes images larger than 2400px (max width/height)
- Shows compression statistics (original size, new size, reduction percentage)

**Backup files:**
- Backup files (`.backup` extension) are automatically ignored by git
- Use `--cleanup-backups` flag to automatically delete backups after successful optimization
- Or run `npm run cleanup:backups` to manually clean up existing backups
- The cleanup script only deletes backups where the optimized file exists and is newer (indicating successful optimization)

## 🎨 Styling

The site uses custom CSS located in `static/css/`:

- `main.css` - Core styles, layout, and responsive design
- `custom.css` - Custom styling and overrides
- `src/react/styles.css` - Scoped styles for the homepage and About React islands

React island styles should stay scoped to their mount roots. Shared header, footer, content list, recipe, blog post, and print styles should stay in `static/css/`.

### Responsive Design Features

- Mobile-first approach with breakpoints at 768px and 480px
- Optimized header layout for mobile devices
- Responsive typography and spacing
- Touch-friendly navigation elements
- Fluid layouts that adapt to different screen sizes

### Favicon Implementation

The site uses a comprehensive favicon setup with multiple sizes and formats:

- Standard favicon.ico for legacy browsers
- PNG favicons in multiple sizes (16x16, 32x32)
- Apple Touch Icon for iOS devices
- Android Chrome icons (192x192, 512x512)
- Web manifest for PWA support

## 🧪 Testing

The project includes comprehensive test coverage to ensure content quality and site integrity.

### Running Tests

```bash
# Run all tests (builds site first, then validates)
npm test

# Run only content validation tests
npm run test:content

# Run bounded publishing checks for a blog post
npm run test:blog

# Run bounded publishing checks for a recipe
npm run test:recipes

# Run HTML validation
npm run test:html

# Check for broken links (starts server, runs check, stops server)
npm run test:links
```

Use `npm run test:blog` or `npm run test:recipes` for routine content publishing work. Those bundles build the site and run the relevant content checks without running the React island render, accessibility, mobile, homepage integration, or AI Chat Exporter suites. Use `npm test` when you want the full-site confidence pass before broader releases.

### Test Coverage

The test suite includes:

**Mobile & Responsive Design** (`tests/mobile-responsive.test.js`):
- Viewport meta tag validation
- CSS media query breakpoints (768px, 480px)
- Mobile-specific style patterns
- Responsive image handling
- Mobile layout fixes (404 page, featured posts, etc.)

**Rendered mobile checks** (`tests/react-mobile-render.test.js`):
- Uses Playwright to render the homepage and About page at mobile viewports
- Checks for horizontal overflow and clipped content
- Verifies tap targets remain usable
- Guards homepage and About page layout regressions in the React islands

**React island integration** (`tests/homepage-react-island.test.js`):
- Validates homepage React mount behavior and no-JavaScript fallback structure
- Checks protected homepage source patterns, including the H1 gradient and reduced-motion wiring
- Confirms the React bundle and Vite manifest are present after build

**Default branch references** (`tests/default-branch-references.test.js`):
- Guards docs, templates, scripts, workflows, and config against deprecated default-branch references
- Keeps GitHub links and deployment docs aligned to `main`

**Rendered accessibility checks** (`tests/react-accessibility-render.test.js`):
- Uses Playwright to render the homepage and About page
- Checks landmark structure, visible H1s, heading order, button/link names, image alt text, and focusable content hidden from assistive technology
- Validates direct text contrast against WCAG thresholds where contrast can be measured from computed styles
- Runs with `prefers-reduced-motion: reduce` to keep animation-sensitive states covered

**Content validation** (`tests/content-checks.js` - modular structure in `tests/content-checks/`):

- **Content Structure**:
  - Homepage sections (hero, Recent Blog, Let's Connect)
  - Front matter validation for blog and recipes
  - No duplicate recipe page content (identical body in multiple files)
  - Required fields and data format validation
  - Date format validation (YYYY-MM-DD)
  - Recipe schema validation (times, ingredients, instructions)
  - Dietary labels: only `dairy-free`, `vegetarian`, `vegan`, `gluten-free` allowed; no duplicates (base recipe only; see recipe-template.md)

- **Assets**:
  - Social image existence (blog and recipes)
  - Static asset checks (CSS files, favicons, default images)
  - RSS feed structure and validity
  - Sitemap structure and validity

- **Site Structure**:
  - About page validation
  - 404 error page structure
  - Permalink structure validation
  - Recipe index page validation
  - Context-aware RSS link validation
  - OG image validation on all pages
  - Draft URL validation (ensures "draft" never appears in blog URLs)

- **Quality Checks**:
  - HTML validation (via html-validate)
  - Broken link detection (via broken-link-checker)

**Additional test suites**:

- **Spell checking** (`tests/spell-check.js`):
  - Checks spelling in markdown content files
  - By default, only checks modified files (git diff)
  - Use `--all` flag to check all files
  - Add valid words to `cspell.json` for false positives

- **OG image generation** (`tests/og-image-generation.test.js`):
  - Validates OG image generation script
  - Ensures images are generated correctly for recipes

- **Scheduled posts** (`tests/schedule-posts.test.js`):
  - Validates scheduled posts workflow
  - Ensures posts are published at the correct time

- **Recipe search JSON** (`tests/recipe-search-json.test.js`):
  - Validates recipe search JSON index structure
  - Ensures all required fields are present
  - Verifies drafts are excluded
  - Validates date format (ISO 8601)
  - Tests edge cases (0 recipes, 1 recipe, multiple recipes)

- **Recipe template** (`tests/recipe-template.test.js`):
  - Validates recipe template structure compliance
  - Ensures recipes follow the template guidelines

- **Dietary labels** (`tests/dietary-labels.test.js`) and content-checks recipe front matter:
  - Allowed values only: `dairy-free`, `vegetarian`, `vegan`, `gluten-free` (labels apply to base recipe only; see docs)
  - Rejects invalid or duplicate values
  - Each allowed value validated

- **Recipe print functionality** (`tests/content-checks/recipes.js`):
  - Validates print buttons exist on recipe pages
  - Checks print stylesheet has required @media print rules
- **Printability** (`tests/content-checks/printability.js`):
  - Validates print stylesheet has hide/show rules for all page types (header, footer, .no-print, .hero, .article-content, .about-content, sections, recipe index)
  - Validates key pages (homepage, about, blog list, recipe index, blog post) have the HTML structure (classes) required for print CSS
  - Verifies email link format and parameters
  - Ensures print-only URL footer exists

**Note**: Always run `npm run build` before running content tests, as they validate the generated `public/` directory.

## 🤖 AI Assistant Guidelines

This project includes an `agents.md` file with detailed guidelines for AI coding assistants (Cursor, GitHub Copilot, etc.). It covers:

- Protected elements that must not be modified
- Content creation patterns and conventions
- Testing requirements
- Brand guidelines reference
- Common tasks and workflows

If you're using an AI assistant to work on this project, refer to `agents.md` for project-specific context and constraints.

## 🔍 SEO & Analytics

- **Meta Tags**: Configured in `config.toml` for optimal SEO
- **Analytics**: Privacy-friendly analytics via Plausible
  - **Outbound link tracking**: Automatically tracks clicks on external links
  - **Custom events**: Print and Email recipe buttons are tracked with custom properties
- **Ahrefs Web Analytics**: Simple, privacy-friendly traffic monitoring via a script in the site head
- **RSS Feed**: Available at `/index.xml` for content syndication
- **Social Media**: Open Graph tags for better social sharing
- **Recipe Search**: JSON index available at `/recipes/index.json` for client-side recipe search functionality

## 🔄 Deployment

The site is automatically deployed to Netlify when changes are pushed to the main branch. The deployment process includes:

1. Installing locked dependencies and dedicated headless Chromium
2. Building the site and running the full test suite
3. Checking image presentation, image delivery and rendered layouts against the final build
4. Publishing to the CDN only after every stage passes (a failure leaves the previous deployment live)

## 📝 License

This project is private and proprietary. All rights reserved.

## Automatic image delivery

`npm run build` generates responsive local raster derivatives, finalizes Hugo and standalone HTML, and rejects uncovered image sources. Ordinary literal `ResponsiveImage` sources are discovered automatically; dynamic sources use the bounded registrations documented in `scripts/images/POLICY.md`. Original artwork, social metadata and downloads remain at their original URLs. Do not run the legacy source-mutating optimization commands for routine publishing.

Use `npm run dev:optimized` (also Netlify Dev's command) to verify image delivery locally at http://127.0.0.1:1313. It serializes complete production builds and serves a completed disk snapshot. During rebuilds or failures it returns HTTP503; reload after a successful build. Image additions, edits and deletions trigger rebuilds. Direct `dev`, `start` and `serve` Hugo commands remain fast authoring previews and do not provide production image delivery.

Run `npm run test:images:release` before publishing image tooling or consumer changes. It includes static fixtures, preview lifecycle, native image presentation and dedicated headless network checks. Netlify runs `npm run deploy:gate` in every Git deploy context. The gate installs dedicated headless Chromium, runs the full site suite, then image presentation, image runtime and rendered layout checks on the final publish directory. Any failure stops publication and leaves the current site live. GitHub CI remains independent; Netlify does not race it to publish. Manual CLI/API uploads without a build bypass this gate and must not be used for releases.

Derivative URLs remain stable for a source path, profile and width, with mandatory browser/CDN revalidation. Same-path replacements update those bytes; old pages may display current artwork. Deleted/renamed sources and retired profiles are not retained. Hashed caches are disposable; remove `.cache/image-optimization` to measure a cold generation. Family-page derivatives retain the Christmas noindex policy. The build reports exact byte-budget exceptions; current exception ownership and expiry are in image configuration.
