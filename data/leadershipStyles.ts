export interface LeadershipStyle {
  id: string;
  name: string;
  color: string;
  description: string;
  characteristics: string[];
  advantages: string[];
  disadvantages: string[];
}

export const leadershipStyles: LeadershipStyle[] = [
  {
    id: "autocratic",
    name: "Autocratic Leadership",
    color: "#EF4444",
    description: "Autocratic leaders make decisions without consulting their team. They provide clear directives and expect compliance. This style is effective in crisis situations or when quick decisions are needed.",
    characteristics: [
      "Makes decisions independently",
      "Provides clear directions and expectations",
      "Maintains strict control",
      "Focuses on efficiency",
      "Takes full responsibility for outcomes"
    ],
    advantages: [
      "Quick decision-making in emergencies",
      "Clear expectations and accountability",
      "Efficient task completion",
      "Reduces ambiguity",
      "Good for inexperienced teams"
    ],
    disadvantages: [
      "Low team morale and motivation",
      "Reduced creativity and innovation",
      "High employee turnover",
      "Limits team development",
      "Poor for knowledge-based work"
    ]
  },
  {
    id: "democratic",
    name: "Democratic Leadership",
    color: "#3B82F6",
    description: "Democratic leaders involve their team in decision-making and value input from all members. They foster collaboration, encourage discussion, and build consensus.",
    characteristics: [
      "Seeks team input and feedback",
      "Encourages open discussion",
      "Values diverse perspectives",
      "Builds consensus",
      "Empowers team members"
    ],
    advantages: [
      "High employee engagement",
      "Better decision quality from diverse input",
      "Strong team cohesion",
      "Develops team skills",
      "Higher job satisfaction"
    ],
    disadvantages: [
      "Slower decision-making process",
      "Can lead to disagreements",
      "Requires mature team members",
      "May not work in crisis situations",
      "Time-consuming for simple decisions"
    ]
  },
  {
    id: "transformational",
    name: "Transformational Leadership",
    color: "#8B5CF6",
    description: "Transformational leaders inspire and motivate their team to achieve extraordinary results. They create a compelling vision and challenge the status quo.",
    characteristics: [
      "Inspires and motivates team",
      "Creates compelling vision",
      "Challenges conventional thinking",
      "Shows genuine care for team",
      "Models desired behaviors"
    ],
    advantages: [
      "High employee motivation",
      "Drives innovation and change",
      "Builds strong relationships",
      "Develops future leaders",
      "Increases organizational performance"
    ],
    disadvantages: [
      "Can be unrealistic with expectations",
      "May neglect day-to-day operations",
      "Requires charismatic personality",
      "Can create dependency on leader",
      "May frustrate practical-minded team members"
    ]
  },
  {
    id: "transactional",
    name: "Transactional Leadership",
    color: "#F97316",
    description: "Transactional leaders use rewards and punishments to motivate their team. They focus on specific outcomes, set clear expectations, and monitor performance closely.",
    characteristics: [
      "Focuses on measurable results",
      "Uses rewards and incentives",
      "Monitors performance closely",
      "Sets clear expectations",
      "Enforces consequences"
    ],
    advantages: [
      "Clear performance metrics",
      "Effective for routine tasks",
      "Predictable outcomes",
      "Clear accountability",
      "Good for meeting short-term goals"
    ],
    disadvantages: [
      "Limited long-term motivation",
      "Reduces intrinsic motivation",
      "Low creativity and innovation",
      "Creates dependency on rewards",
      "Poor for complex problem-solving"
    ]
  },
  {
    id: "laissez-faire",
    name: "Laissez-Faire Leadership",
    color: "#06B6D4",
    description: "Laissez-faire leaders provide minimal direction and allow team members to make their own decisions. They trust their team's expertise and provide support when needed.",
    characteristics: [
      "Provides minimal direction",
      "Trusts team expertise",
      "Avoids micromanagement",
      "Gives full autonomy",
      "Supports team decisions"
    ],
    advantages: [
      "High autonomy for experts",
      "Encourages creativity and innovation",
      "Develops independent leaders",
      "High job satisfaction",
      "Reduces stress on leader"
    ],
    disadvantages: [
      "Lack of direction and clarity",
      "May lead to inconsistency",
      "Works only with experienced teams",
      "Can result in missed deadlines",
      "Unclear accountability"
    ]
  },
  {
    id: "servant",
    name: "Servant Leadership",
    color: "#10B981",
    description: "Servant leaders prioritize the needs of their team members above their own. They focus on developing people, building trust, and creating a supportive environment.",
    characteristics: [
      "Prioritizes team member needs",
      "Focuses on personal development",
      "Builds trust and relationships",
      "Listens actively",
      "Supports team growth"
    ],
    advantages: [
      "High employee satisfaction",
      "Strong team loyalty",
      "Reduced turnover",
      "Better team relationships",
      "Develops engaged employees"
    ],
    disadvantages: [
      "Can be taken advantage of",
      "Slower decision-making",
      "May neglect business results",
      "Requires emotional energy",
      "Can be seen as weak leadership"
    ]
  },
  {
    id: "charismatic",
    name: "Charismatic Leadership",
    color: "#EC4899",
    description: "Charismatic leaders use their personal magnetism and enthusiasm to inspire and influence others. They are passionate communicators who energize their team.",
    characteristics: [
      "Uses personal magnetism",
      "High enthusiasm and energy",
      "Inspirational communication",
      "Emotionally connected",
      "Magnetic personality"
    ],
    advantages: [
      "High team motivation",
      "Inspires extraordinary effort",
      "Strong emotional connection",
      "Effective in crisis situations",
      "Drives organizational change"
    ],
    disadvantages: [
      "Can be overly focused on self",
      "May create unhealthy dependency",
      "Can overshadow team members",
      "Risk of abusing influence",
      "Succession challenges"
    ]
  },
  {
    id: "situational",
    name: "Situational Leadership",
    color: "#06B6D4",
    description: "Situational leaders adapt their approach based on the maturity and competence of their team members and the requirements of the situation.",
    characteristics: [
      "Adapts leadership style",
      "Assesses team readiness",
      "Flexible approach",
      "Responsive to situations",
      "Develops team capabilities"
    ],
    advantages: [
      "Maximizes team effectiveness",
      "Develops diverse skills",
      "Responsive to change",
      "Builds team confidence",
      "Improves team performance"
    ],
    disadvantages: [
      "Requires significant skill",
      "Can appear inconsistent",
      "Complex to implement",
      "Requires constant assessment",
      "May confuse team members"
    ]
  }
];
