# Daily Quiz App - Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based with Gamification Focus

Drawing inspiration from successful engagement apps like Duolingo (streak mechanics), Kahoot (quiz energy), and Linear (clean UI). The design balances playful gamification with focused usability for daily 2-3 minute interactions.

**Core Principles:**
- Mobile-first responsive design optimized for quick daily engagement
- Vibrant but focused color palette that energizes without overwhelming
- Clear visual hierarchy prioritizing the current quiz question
- Delightful micro-interactions for achievements and streaks
- Consistent cross-platform experience (web adapts to mobile patterns)

## Color Palette

**Primary Colors:**
- Primary Brand: 262 80% 55% (vibrant indigo - confidence, intelligence)
- Primary Dark: 262 75% 45%
- Primary Light: 262 85% 65%

**Accent & Feedback:**
- Success Green: 142 70% 45% (correct answers, achievements)
- Warning Orange: 35 85% 55% (streaks at risk, hints)
- Error Red: 0 75% 60% (incorrect answers)
- Neutral Gray: 220 10% 50% (secondary text, borders)

**Background Layers:**
- Light Mode: 
  - Base: 0 0% 100% (white)
  - Surface: 220 15% 98%
  - Elevated: 0 0% 100% with shadow
- Dark Mode:
  - Base: 222 47% 11%
  - Surface: 217 33% 17%
  - Elevated: 222 47% 14%

**Gamification Colors:**
- Streak Fire: 25 95% 53% (orange gradient for flame icon)
- Points Gold: 45 90% 60% (achievement highlights)
- Badge Colors: Categorical (Bronze: 25 75% 50%, Silver: 0 0% 75%, Gold: 45 90% 55%)

## Typography

**Font Families:**
- Primary: 'Inter' (Google Fonts) - UI, body text, numbers
- Display: 'Poppins' (Google Fonts) - headings, quiz questions, CTAs

**Type Scale:**
- Display Large: 48px / 56px line-height, Poppins SemiBold (streak numbers, profile stats)
- Headline 1: 32px / 40px, Poppins SemiBold (quiz question text)
- Headline 2: 24px / 32px, Poppins Medium (section headers)
- Body Large: 18px / 28px, Inter Regular (answer options)
- Body: 16px / 24px, Inter Regular (standard text)
- Caption: 14px / 20px, Inter Regular (timestamps, metadata)
- Label: 12px / 16px, Inter Medium (badges, tags, category pills)

## Layout System

**Spacing Primitives:** Tailwind units of 2, 3, 4, 6, 8, 12, 16, 20
- Consistent card padding: p-6 (mobile), p-8 (desktop)
- Section spacing: space-y-8 or space-y-12
- Component gaps: gap-4 (dense), gap-6 (standard), gap-8 (loose)

**Grid System:**
- Mobile: Single column, max-w-md mx-auto
- Tablet: 2-column for leaderboard/profile stats
- Desktop: max-w-6xl container, 3-column for badges/achievements

**Safe Areas:**
- Mobile bottom navigation: pb-20 for iOS safe area
- Top bar: pt-safe for notches

## Component Library

### Navigation
- **Bottom Tab Bar (Mobile):** Fixed bottom navigation with 4 tabs (Home/Quiz, Leaderboard, Profile, Settings). Active state uses primary color with label, inactive uses neutral gray with icon only.
- **Top Header (Desktop):** Horizontal nav with logo left, nav items center, profile avatar right. Sticky on scroll.

### Quiz Components
- **Question Card:** Elevated card (shadow-lg) with rounded-2xl, p-8. Question text in Headline 1, category pill top-right.
- **Answer Options:** Grid of 2 columns (mobile) or 4 (desktop), each option is a button with border-2, rounded-xl, p-4. Hover state lifts with shadow. Selected state adds primary border. Correct answer shows success green, incorrect shows error red with shake animation.
- **Progress Bar:** Linear gradient (primary to primary-light), rounded-full, h-2, shows question number out of total.
- **Timer (Optional):** Circular progress indicator top-right, warning color when < 10 seconds.

### Gamification Elements
- **Streak Display:** Large flame icon (🔥) with gradient orange background, streak number in Display Large. Pulsing animation on increment.
- **Points Counter:** Coin icon with points total, updates with scale-up animation on quiz completion.
- **Badge Cards:** Rounded square (96x96px) with gradient background, icon, and label beneath. Locked badges at 40% opacity with lock icon overlay.
- **Achievement Toast:** Slide-in from top, auto-dismiss, shows badge earned with confetti burst animation (brief, 1.5s).

### Leaderboard
- **User Row:** Flexbox with rank number (circular badge), avatar (48px rounded-full), name, and score. Top 3 have gold/silver/bronze gradient backgrounds.
- **Current User Highlight:** Sticky at bottom on mobile, highlighted row with primary background at 10% opacity.

### Profile
- **Stats Grid:** 3 columns showing Total Points, Current Streak, Quizzes Completed. Each in card with icon, large number (Display Large), and label.
- **Badge Gallery:** Masonry grid showing all earned badges, locked badges grayed out.
- **Activity Graph (Optional):** Simple bar chart showing quizzes per week, uses primary color gradient.

### Onboarding
- **Interest Selection:** Grid of category cards (2 cols mobile, 4 desktop), each with icon, label, checkbox overlay when selected. Primary border on selection.
- **Welcome Screen:** Full-height centered content with app icon, headline, subtitle, CTA button. Clean gradient background (primary at 5% opacity).

### Forms & Inputs
- **Text Input:** Border-2, rounded-lg, px-4 py-3, focus:ring-2 ring-primary.
- **Button Primary:** bg-primary text-white rounded-lg px-6 py-3, hover:bg-primary-dark, shadow on hover.
- **Button Outline:** border-2 border-primary text-primary, backdrop-blur-sm when on images.

## Animations

**Principle:** Purposeful, brief animations that enhance feedback without slowing interaction.

- **Answer Selection:** 150ms ease-out scale and border color transition
- **Correct Answer:** 300ms success color flood + checkmark scale-in
- **Incorrect Answer:** 400ms shake animation (2-3 pixels x-axis) + error color
- **Streak Increment:** 600ms pulse (scale 1.0 → 1.15 → 1.0) with flame flicker
- **Badge Unlock:** 800ms scale-in (0.8 → 1.0) + rotation (0 → 5 → -5 → 0) + confetti particles
- **Page Transitions:** 200ms fade + 20px slide from right
- **Loading States:** Skeleton screens with shimmer animation

**Avoid:** Continuous idle animations, parallax scrolling, excessive hover effects

## Responsive Breakpoints

- **Mobile:** < 768px (single column, bottom nav, stacked cards)
- **Tablet:** 768px - 1024px (2 columns, side nav appears)
- **Desktop:** > 1024px (full layout, max-width containers)

## Images

**Hero Image:** Not applicable - app is utility-focused, not marketing. Use gradient background with app icon/illustration instead.

**Profile Avatars:** 40px (nav), 48px (leaderboard), 96px (profile page), rounded-full with ring-2 ring-primary for current user.

**Category Icons:** Use Font Awesome or Heroicons for category representation (book, science flask, history scroll, sports ball, etc.), 24px size in pills, 48px in selection grid.

**Empty States:** Simple illustrations (undraw.co style) for no quizzes, no badges yet, showing friendly but minimal artwork.

## Accessibility

- WCAG AA contrast ratios maintained across all color combinations
- Focus visible states on all interactive elements (ring-2 ring-primary)
- Proper ARIA labels for icons and interactive cards
- Touch targets minimum 44x44px on mobile
- Screen reader announcements for score updates and streak changes
- Dark mode maintains same contrast ratios with adjusted background layers
- Reduced motion preference respected (disable shake, pulse, confetti)

## Key Screen Layouts

**Daily Quiz Screen:** Centered question card (max-w-2xl), timer top-right, progress bar top, 4 answer options in 2x2 grid below, submit button at bottom. Clean background with subtle gradient.

**Leaderboard:** Header with date selector and filter (daily/weekly/all-time), scrollable list of user rows, current user sticky at bottom on mobile.

**Profile:** Stats grid at top (3 cards), streak calendar below, badge gallery, activity graph (optional). All within max-w-4xl container.

**Onboarding:** Step indicator dots at top, centered content (max-w-md), large CTA button at bottom with safe area padding.

This design system creates an engaging, gamified experience that encourages daily return while maintaining clarity and speed for quick quiz completion across all platforms.