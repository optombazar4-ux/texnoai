# TexnoAI Design Guidelines

## Design Approach
**Reference-Based**: Modern dark-themed AI/tech platform inspired by professional SaaS products with glassmorphism effects and smooth animations.

## Core Design Principles
- **Modern Minimalist**: Clean, professional dark theme with gradient accents
- **AI-Focused**: Emphasizes cutting-edge technology and innovation
- **Business Professional**: Credible, trustworthy appearance for B2B clients
- **Interactive**: Rich with AI demonstrations and dynamic content

## Color Palette (Dark Theme)
- **Primary**: #4f46e5 (Indigo) - Primary actions, CTAs, accents
- **Secondary**: #10b981 (Green) - Success states, secondary accents
- **Background**: #0f172a (Slate 900) - Main background
- **Card Background**: #1e293b (Slate 800) - Component backgrounds
- **Text Primary**: #e2e8f0 (Slate 200) - Headings, primary text
- **Text Secondary**: #94a3b8 (Slate 400) - Descriptions, metadata

**Gradient Treatments**: Use indigo-to-green gradients for hero backgrounds, CTA sections, and accent elements

## Typography Hierarchy
**Font Stack**: Modern sans-serif system fonts
- **Hero Heading**: 4xl-6xl, bold, gradient text treatment
- **Section Headings**: 3xl-4xl, semi-bold, primary text color
- **Card Titles**: xl-2xl, medium, primary text color
- **Body Text**: base-lg, regular, primary text color
- **Metadata/Labels**: sm-base, regular, secondary text color

## Layout System
**Spacing Units**: Use Tailwind spacing scale - primarily 4, 6, 8, 12, 16, 20, 24, 32
- **Section Padding**: py-16 to py-24 (desktop), py-12 to py-16 (mobile)
- **Component Spacing**: gap-6 to gap-8 for grids
- **Card Padding**: p-6 to p-8
- **Container**: max-w-7xl with px-4 to px-8

**Grid Layouts**:
- **Services Grid**: 3 columns (desktop), 2 columns (tablet), 1 column (mobile)
- **Portfolio Grid**: 3 columns (desktop), 2 columns (tablet), 1 column (mobile)
- **Blog Grid**: 3 columns (desktop), 2 columns (tablet), 1 column (mobile)

## Component Library

### Header (Sticky Navigation)
- Full-width sticky header with backdrop blur effect
- Logo on left, horizontal navigation center/right
- Mobile: Hamburger menu with slide-in panel
- Smooth scroll to sections on click

### Hero Section
- Full viewport height (80-100vh)
- Animated gradient background (indigo to green)
- Center-aligned content with main heading + subheading
- Two CTAs side-by-side: Primary (solid) + Secondary (outline)
- Floating animation effects on decorative elements

### About Section
- Two-column layout: text left, features grid right
- 3-column stats bar below (Projects, Clients, Success Rate)
- Feature cards with icons, titles, descriptions

### Services Section
- 3x3 grid of service cards (9 total services)
- Each card: Icon, title, short description
- Hover effect: slight lift and border glow
- Card background: dark-card with subtle glassmorphism

### Portfolio Section
- Masonry-style or equal-height grid
- Cards with: Large image, title, description, tag pills
- "Batafsil" (Details) button on each card
- Hover: Image zoom effect, overlay gradient

### Blog Section
- Card-based grid layout
- Each card: Featured image, date, title, excerpt
- "Batafsil o'qish" (Read More) link
- Images: AI/tech themed visuals

### Testimonials Section
- Carousel/slider with 3 testimonials
- Each testimonial: Avatar, name, company, star rating, quote
- Navigation dots/arrows
- Card style with glassmorphism

### AI Advisor Component
- Floating card or dedicated section
- Input field for user interests
- AI-generated recommendations displayed as cards
- Loading spinner during generation

### Gemini Demos Section
- 6 demo cards in 2x3 or 3x2 grid
- Each demo: Icon, title, interactive interface
- Demos include: Chat interface, text inputs, output displays, action buttons
- Loading states with spinners
- Code syntax highlighting for Code Generator

### News Section
- Card-based news feed
- "Bugungi Yangiliklar" (Today's News) button
- Loading state with skeleton screens
- News cards: Title, summary, source, timestamp

### FAQ Section
- Accordion-style layout
- 6 questions with expand/collapse
- Smooth animations on open/close
- Question in bold, answer in regular text

### CTA Section
- Gradient background (full-width)
- Center-aligned heading and description
- Primary CTA button
- Contact info displayed (phone, email)

### Contact Section
- Two-column layout: Form left, info right
- Form fields: Name, Email, Message (all full-width within column)
- Contact info: Phone, email, address, social media icons
- Submit button with loading state

### Footer
- Multi-column layout: Logo/about, navigation, social media
- Dark background with border-top
- Copyright text centered at bottom

### Admin Panel
- Sidebar navigation (left)
- Main content area (right)
- Dashboard: Stats cards in grid (3 columns)
- Managers: Data tables with action buttons
- Forms: Full-width with proper field spacing
- Image upload: Drag-and-drop zone with preview

## Visual Effects
- **Glassmorphism**: Backdrop blur on cards, navigation
- **Gradients**: Hero backgrounds, CTA sections, button hovers
- **Shadows**: Subtle shadows on cards (hover: enhanced shadows)
- **Animations**: Fade-in on scroll, smooth transitions (300ms), hover scale (1.02-1.05)
- **Loading States**: Spinners for AI operations, skeleton screens for content

## Images
**Hero Section**: Full-width abstract gradient background with floating geometric shapes or AI-themed imagery
**Portfolio Cards**: Project screenshots or mockups (1200x800px aspect ratio)
**Blog Cards**: AI/technology stock images from Unsplash (1200x600px aspect ratio)
**Testimonials**: Client avatar images (circular, 80x80px)
**About Section**: Optional team or office photo
**Services**: Icon-based (no photos needed)

## Responsive Behavior
**Mobile (<768px)**:
- Single column layouts
- Hamburger menu
- Stacked CTAs (full-width)
- Reduced padding (py-12)
- Touch-friendly button sizes (min-height: 44px)

**Tablet (768px-1024px)**:
- 2-column grids
- Condensed spacing
- Maintained readability

**Desktop (>1024px)**:
- 3-column grids
- Full spacing
- Hover effects enabled

## Accessibility
- High contrast text (WCAG AA minimum)
- Focus states on all interactive elements
- Semantic HTML structure
- Alt text for images
- Keyboard navigation support