# Quick Start Guide

## Installation & Setup

### Step 1: Install Dependencies
```bash
cd leadership-assessment
npm install
```

This will install:
- Next.js 15
- React 19
- Tailwind CSS 3.4
- Framer Motion 11
- Recharts 2.10
- TypeScript 5.3

### Step 2: Run Development Server
```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

### Step 3: Start Using the App

1. **Home Page** (`/`)
   - Beautiful landing page with assessment instructions
   - Click "Start Assessment" to begin

2. **Assessment Page** (`/assessment`)
   - Answer questions one by one
   - Each question has 5 options (1-5 scale)
   - Progress bar shows your position
   - Previous/Next buttons for navigation
   - Answers are saved to browser's localStorage

3. **Results Page** (`/results`)
   - View your dominant leadership style
   - See all 8 leadership styles with scores
   - Interactive radar and bar charts
   - Detailed description of your primary style
   - Option to retake the assessment

## File Organization

```
leadership-assessment/
├── 📁 app/                    # Next.js App Router pages
│   ├── page.tsx              # Home/Landing page
│   ├── layout.tsx            # Root layout
│   ├── 📁 assessment/
│   │   └── page.tsx          # Assessment questions page
│   └── 📁 results/
│       └── page.tsx          # Results & analysis page
├── 📁 components/            # Reusable React components
│   ├── ProgressBar.tsx       # Progress indicator
│   ├── QuestionCard.tsx      # Question display card
│   ├── AnswerButton.tsx      # Individual answer option
│   ├── RadarChartComponent.tsx    # Radar visualization
│   ├── BarChartComponent.tsx      # Bar chart visualization
│   ├── ResultCard.tsx        # Score display card
│   └── LeadershipDescription.tsx  # Style details
├── 📁 data/                  # Static data & configurations
│   ├── questions.ts          # 40 assessment questions
│   └── leadershipStyles.ts   # Leadership style definitions
├── 📁 hooks/                 # Custom React hooks
│   └── useAssessment.ts      # Assessment state management
├── 📁 lib/                   # Utility functions
│   └── scoring.ts            # Score calculation logic
├── 📁 styles/                # Global styles
│   └── globals.css           # Tailwind & custom CSS
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── next.config.ts            # Next.js config
├── tailwind.config.ts        # Tailwind CSS config
├── postcss.config.js         # PostCSS config
└── README.md                 # Full documentation
```

## Key Features

### ✨ Assessment Flow
- 40 carefully designed questions
- One question per screen with smooth animations
- 5-point Likert scale (Strongly Disagree to Strongly Agree)
- Color-coded answer options for visual clarity
- Progress tracking throughout

### 📊 Results Dashboard
- 8 distinct leadership style categories
- Radar chart for 360-degree view
- Bar chart for direct comparison
- Individual score cards for each style
- Comprehensive style description with:
  - Characteristics
  - Advantages
  - Areas for improvement

### 💾 Data Persistence
- Answers automatically saved to localStorage
- Resume assessment at any time
- No server needed - fully client-side
- Clear data with "Retake Assessment" button

### 🎨 Design & UX
- Modern gradient backgrounds
- Smooth Framer Motion animations
- Responsive mobile-first design
- Professional typography
- Accessible color contrasts
- Interactive chart visualizations

### ⚡ Performance
- Fast Next.js App Router
- Optimized Tailwind CSS
- Efficient state management
- No external API calls
- Instant page transitions

## Development Workflow

### Building Components
Each component is self-contained and reusable:

```tsx
// Example component import
import QuestionCard from '@/components/QuestionCard';
```

### Adding Questions
Edit `data/questions.ts`:

```tsx
export const questions: Question[] = [
  { 
    id: 1, 
    text: "Your question here...", 
    category: "Autocratic" 
  },
  // ...
];
```

### Modifying Styles
Edit `tailwind.config.ts` for theme customization:

```ts
theme: {
  extend: {
    colors: {
      // Your custom colors
    }
  }
}
```

## Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms
- **Netlify**: Connect GitHub repo to Netlify
- **AWS Amplify**: Use Amplify console
- **Docker**: Create a Dockerfile for containerization

## Troubleshooting

### Port Already in Use
```bash
# Use a different port
npm run dev -- -p 3001
```

### Clear Cache
```bash
# Delete .next folder
rm -rf .next
npm run dev
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## Browser DevTools Tips

1. **Chrome DevTools**: F12 to open
   - Check localStorage in Application tab
   - View component tree in React DevTools
   - Use Network tab to monitor page loads

2. **Responsive Design Testing**:
   - Use Device Toolbar (Ctrl+Shift+M)
   - Test on mobile, tablet, desktop sizes

3. **Performance**:
   - Lighthouse audit (Ctrl+Shift+P → Lighthouse)
   - Check Core Web Vitals

## Customization Ideas

### Enhance Features
- Add email result sharing
- Export results as PDF
- Compare with team members
- Add LinkedIn integration
- Create leadership coaching paths

### Styling
- Change color scheme
- Modify animations speed
- Adjust font sizes
- Create light/dark mode toggle

### Content
- Add more assessment questions
- Include video explanations
- Add recommended resources
- Create action plans for improvement

## Support & Resources

- **Next.js Documentation**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com
- **Framer Motion**: https://www.framer.com/motion
- **Recharts**: https://recharts.org

---

Happy assessing! 🚀
