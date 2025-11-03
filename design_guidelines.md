# Design Guidelines: Netflix-Style Movie Streaming Platform

## Design Approach: Reference-Based (Netflix Inspiration)

**Primary Reference**: Netflix's immersive, content-first streaming experience
**Key Principles**: Cinematic presentation, effortless discovery, content hierarchy, premium feel

---

## Core Layout System

**Spacing Strategy**
- Use Tailwind spacing units: **2, 4, 6, 8, 12, 16, 20, 24** for consistency
- Hero/Featured sections: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Content sections: py-12 to py-16 (desktop), py-8 (mobile)
- Card spacing: gap-4 to gap-6 for grids
- Container padding: px-4 (mobile), px-8 (tablet), px-12 to px-16 (desktop)

**Container Strategy**
- Maximum width: max-w-7xl for main content areas
- Full-bleed backgrounds for hero and featured sections
- Edge-to-edge horizontal scrolling for movie carousels

---

## Typography Hierarchy

**Font Selection** (Google Fonts via CDN)
- Primary: **Inter** or **Netflix Sans** alternative (Roboto as fallback) - clean, modern readability
- Display: **Bebas Neue** for impactful hero headlines (optional dramatic moments)

**Type Scale**
- Hero Title: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headers: text-2xl md:text-3xl, font-semibold
- Movie Titles: text-lg md:text-xl, font-medium
- Movie Cards (hover): text-base md:text-lg, font-semibold
- Body Text: text-sm md:text-base
- Metadata (year, runtime): text-xs md:text-sm, opacity-70
- Ratings: text-sm md:text-base, font-bold

---

## Page Structure & Components

### Homepage Layout

**1. Hero Section (Full Viewport)**
- Height: h-screen or min-h-[600px] md:min-h-[700px] lg:min-h-[800px]
- Featured movie backdrop as full-bleed background image
- Gradient overlay: bottom-to-top fade to blend into content below
- Content positioning: absolute bottom-20 to bottom-32, left-aligned
- Hero content includes:
  - Movie title (display typography)
  - Rating badge (e.g., "IMDb 8.5/10" with star icon)
  - Brief description (2-3 lines, max-w-2xl)
  - CTA buttons: "▶ Play" (primary), "ℹ More Info" (secondary with blurred background)
  - Genre tags (small pills)

**2. Search Bar**
- Sticky header position OR integrated in hero
- Full-width input with icon (Heroicons: MagnifyingGlassIcon)
- Backdrop blur effect: backdrop-blur-md
- Floating/elevated appearance with subtle shadow
- Placeholder: "Search movies, shows, genres..."
- Auto-suggest dropdown appears below on typing

**3. Movie Carousels (Multiple Sections)**
Each carousel section includes:
- Section title (text-2xl, font-semibold, mb-4)
- Horizontal scrolling row (overflow-x-auto, hide scrollbar)
- Movie cards (5-7 visible on desktop, 2-3 on mobile)
- Navigation arrows on hover (left/right) - positioned absolute

**Carousel Categories**:
- "Trending Now"
- "Popular on IMDb"
- "New Releases"
- "Top Rated"
- "Because You Watched..." (if implementing personalization)
- "Action Movies", "Drama", etc. (genre-specific)

**4. Footer**
- Comprehensive links: About, Help Center, Terms, Privacy
- Social media icons
- Copyright info
- Minimal padding: py-12

### Movie Detail Page

**Layout Structure**

**1. Hero/Backdrop Section**
- Full-width backdrop image from TMDb (blurred or dimmed)
- Height: 60vh to 70vh
- Gradient overlay for readability
- Close/Back button (top-left corner)

**2. Movie Information Panel** (overlays bottom of backdrop)
- Grid layout: 2 columns on desktop (poster + details), stacked on mobile
- Movie poster: w-48 md:w-64 lg:w-72 (left column)
- Details (right column):
  - Title (text-4xl md:text-5xl, font-bold)
  - Rating badge + year + runtime + certification
  - Genre tags (flex wrap)
  - Description/Plot (text-base, max-w-3xl, line-clamp-4 with "Read more")
  - Director, Cast (truncated list)
  - "▶ Play Now" button (prominent, leads to iframe)

**3. Video Player Section (When "Play" is clicked)**
- Full-width iframe container
- Aspect ratio: 16:9 (aspect-w-16 aspect-h-9)
- Embedded iframe: https://verhdlink.cam/movie/[imdb_id]
- Above or below: Movie title + controls (fullscreen, share)

**4. Recommendations Section**
- Title: "More Like This" or "You May Also Like"
- Grid layout: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5
- Movie cards (similar to homepage)

### Movie Card Component (Reusable)

**Card Structure**
- Aspect ratio: 2:3 (poster ratio)
- Rounded corners: rounded-lg
- Hover transform: scale-105, transition duration-300
- Shadow on hover: shadow-2xl
- Image: TMDb poster (w500 size)
- Overlay gradient on hover (bottom-up) revealing:
  - Movie title (truncate-1)
  - Rating (small badge)
  - Year
  - Quick "+" button (add to list)

---

## Component Library

### Navigation Header
- Fixed or sticky position
- Height: h-16 md:h-20
- Logo (left): Netflix-style wordmark or custom logo
- Navigation links (center/left): Browse, Movies, TV Shows, My List
- Right section: Search icon, Notifications bell, Profile avatar
- Backdrop blur when scrolling: backdrop-blur-lg
- Transparency at top, solid when scrolled

### Search Results
- Grid layout: grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6
- Infinite scroll or pagination
- Empty state: "No movies found" with illustration

### Buttons
**Primary (Play)**
- Filled style with icon (▶)
- Padding: px-8 py-3
- Font: font-semibold, text-base md:text-lg
- Rounded: rounded-md
- Blurred background when on images: backdrop-blur-md bg-white/20

**Secondary (More Info)**
- Outlined or ghost style
- Same sizing as primary
- Icon: ℹ or similar

### Rating Badges
- Compact pill shape: rounded-full, px-3 py-1
- Icon: Star (Heroicons) + numeric value
- Display IMDb score prominently

### Genre Tags
- Small pills: text-xs, px-2 py-1, rounded-full
- Subtle border or background
- Flex wrap layout

### Loading States
- Skeleton screens for movie cards (shimmer effect)
- Loading spinner for search/API calls
- Progressive image loading for posters

---

## Icons
**Library**: Heroicons (via CDN)
**Common Icons**:
- MagnifyingGlassIcon (search)
- PlayIcon (play button)
- InformationCircleIcon (more info)
- StarIcon (ratings)
- PlusIcon (add to list)
- XMarkIcon (close modals)
- ChevronLeftIcon/ChevronRightIcon (carousel navigation)

---

## Images

**1. Hero Section**
- Large backdrop image from featured movie (TMDb backdrop, original size)
- Apply gradient overlay: linear-gradient(to top, rgba(0,0,0,0.8), transparent)

**2. Movie Posters**
- TMDb poster images (w500 for cards, w780 for detail page)
- Always use aspect-ratio-[2/3] container to prevent layout shift

**3. Backdrop Images**
- TMDb backdrop images (w1280 or original) for detail page hero
- Apply blur or dimming filter for text readability

**4. Placeholder States**
- Use shimmer/skeleton loaders while images load
- Fallback poster: generic movie icon if image fails

---

## Responsive Breakpoints

- **Mobile** (default): Single-column, stacked layout, 2-3 movie cards visible
- **Tablet** (md:): 2-column grids, 4-5 cards in carousels
- **Desktop** (lg:, xl:): 3-5 column grids, 6-7 cards in carousels, side-by-side layouts
- **Large Desktop** (2xl:): Max container width, optimized spacing

---

## Key UX Patterns

- **Auto-play trailers** on hover (optional, muted by default)
- **Smooth horizontal scroll** for carousels (hide scrollbar, show on hover)
- **Lazy loading** for images and content below fold
- **Sticky search bar** for easy access
- **Modal for video playback** OR dedicated page with iframe
- **Persistent player controls** when video is active
- **Keyboard navigation** support (arrow keys for carousels)

---

## Animation Guidelines
**Minimal & Purposeful**
- Card hover: transform scale + shadow (300ms ease)
- Page transitions: fade-in (200ms)
- Carousel scroll: smooth behavior
- Button interactions: subtle scale on active state
- **No**: Excessive animations, auto-playing backgrounds (unless trailer previews)

---

This design creates a premium, Netflix-inspired streaming experience with cinematic presentation, effortless browsing, and content-first hierarchy.