# Leadership Style Assessment Platform

A modern, professional web application for assessing and understanding leadership styles through a comprehensive behavioral assessment. Built with Next.js 15, Tailwind CSS, Framer Motion, and Recharts.

## Features

- **40-Question Assessment**: Comprehensive MCQ-based questionnaire covering 8 leadership styles
- **Real-time Progress Tracking**: Visual progress bar and question counter
- **Smooth Animations**: Elegant transitions and micro-interactions powered by Framer Motion
- **Interactive Visualizations**: Radar and bar charts using Recharts
- **Detailed Results**: Comprehensive analysis with characteristics, advantages, and disadvantages
- **Local Storage Persistence**: Resume assessment where you left off
- **Responsive Design**: Mobile-first approach optimized for all screen sizes
- **Accessibility Support**: WCAG compliant with proper focus management

## Leadership Styles Assessed

1. **Autocratic Leadership** - Decision-making without team input
2. **Democratic Leadership** - Collaborative decision-making with team input
3. **Transformational Leadership** - Inspiring and motivating teams toward extraordinary results
4. **Transactional Leadership** - Using rewards and punishments for motivation
5. **Laissez-Faire Leadership** - Providing minimal direction with high autonomy
6. **Servant Leadership** - Prioritizing team member development
7. **Charismatic Leadership** - Using personal magnetism to influence
8. **Situational Leadership** - Adapting approach based on context

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11
- **Charts**: Recharts 2.10
- **Language**: TypeScript 5.3
- **Package Manager**: npm

## Project Structure

```
leadership-assessment/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   ├── assessment/
│   │   └── page.tsx        # Assessment page
│   └── results/
│       └── page.tsx        # Results page
├── components/
│   ├── ProgressBar.tsx     # Progress indicator
│   ├── QuestionCard.tsx    # Question display
│   ├── AnswerButton.tsx    # Answer option button
│   ├── RadarChartComponent.tsx    # Radar chart
│   ├── BarChartComponent.tsx      # Bar chart
│   ├── ResultCard.tsx      # Result score card
│   └── LeadershipDescription.tsx  # Style description
├── data/
│   ├── questions.ts        # 40 assessment questions
│   └── leadershipStyles.ts # Leadership style definitions
├── hooks/
│   └── useAssessment.ts    # Custom assessment hook
├── lib/
│   └── scoring.ts          # Scoring logic
├── styles/
│   └── globals.css         # Global styles
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd leadership-assessment
```

2. Install dependencies:
```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Building for Production

```bash
npm run build
npm start
```

## How It Works

### Landing Page
- Beautiful hero section with gradient background
- Clear instructions about the assessment
- Visual scoring scale (1-5)
- CTA button to start assessment

### Assessment Page
- Shows one question at a time
- 5 selectable answer options with color coding:
  - 1: Red (Strongly Disagree)
  - 2: Orange (Disagree)
  - 3: Gray (Neutral)
  - 4: Light Green (Agree)
  - 5: Green (Strongly Agree)
- Smooth transitions between questions
- Progress bar showing completion
- Previous/Next navigation
- Finish button for last question
- Local storage persistence

### Results Page
- Displays dominant leadership style prominently
- Radar chart showing all 8 leadership styles
- Bar chart comparing scores
- Individual result cards for each style
- Detailed description of dominant style with:
  - Characteristics
  - Advantages
  - Areas for growth
- Buttons to retake assessment or return home

## Scoring System

Each leadership style is assessed with 5 questions. The score for each style is calculated by summing the answers to those 5 questions, resulting in a score out of 25 for each style.

### Category Distribution
- **Autocratic**: Questions 1, 9, 17, 25, 33
- **Democratic**: Questions 2, 10, 18, 26, 34
- **Transformational**: Questions 3, 11, 19, 27, 35
- **Transactional**: Questions 4, 12, 20, 28, 36
- **Laissez-Faire**: Questions 5, 13, 21, 29, 37
- **Servant**: Questions 6, 14, 22, 30, 38
- **Charismatic**: Questions 7, 15, 23, 31, 39
- **Situational**: Questions 8, 16, 24, 32, 40

## Features in Detail

### Local Storage Persistence
- Automatically saves answers as you progress
- Saves current question index
- Resume assessment even after closing the browser
- Clear data on "Retake Assessment"

### Responsive Design
- Mobile-first approach
- Optimized for phones, tablets, and desktops
- Touch-friendly button sizes
- Readable typography at all breakpoints

### Animations
- Page transitions with Framer Motion
- Button interactions with hover and tap effects
- Progress bar animations
- Chart animations on results page
- Staggered list animations for visual interest

### Accessibility
- Semantic HTML structure
- ARIA labels where needed
- Focus states for keyboard navigation
- Color contrast ratios meeting WCAG AA standards
- Clear skip navigation patterns

## Customization

### Modifying Questions
Edit `/data/questions.ts` to add, remove, or modify assessment questions. Ensure the category mapping in `/lib/scoring.ts` is updated accordingly.

### Styling
- Colors and themes can be customized in `tailwind.config.ts`
- Component styles are in individual component files using Tailwind classes
- Global styles are in `/styles/globals.css`

### Leadership Styles
Add or modify leadership styles in `/data/leadershipStyles.ts`. Update scoring logic in `/lib/scoring.ts` if changing the number of styles.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Code splitting with Next.js
- Image optimization
- CSS minification with Tailwind
- Efficient re-renders with React hooks
- Local storage for persistence (no server calls needed)

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

Built with ❤️ using modern web technologies
