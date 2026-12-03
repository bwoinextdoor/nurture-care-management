export type PlannedActivity = {
  day: string;
  date: string;
  title: string;
  time: string;
  category: string;
  location: string;
  support: string;
  colour: "blue" | "green" | "orange";
};

const weeklyTemplate = [
  { day: "Monday", title: "Horse riding", time: "10:30", category: "Community and physical wellbeing", location: "Meadow View Riding Centre", support: "Prepare clothing the evening before, review travel plan, offer a quiet arrival and follow the instructor’s safety guidance.", colour: "green" as const },
  { day: "Tuesday", title: "Cooking skills", time: "11:00", category: "Independent living skills", location: "Maple House kitchen", support: "Choose the recipe together, use a visual sequence and agree roles before starting.", colour: "orange" as const },
  { day: "Wednesday", title: "Swimming", time: "14:00", category: "Physical wellbeing", location: "Riverside Leisure Centre", support: "Confirm pool conditions, allow time for changing and provide a quieter waiting option.", colour: "blue" as const },
  { day: "Thursday", title: "Social group", time: "13:30", category: "Social participation", location: "Community hub", support: "Agree how long to stay, identify a quiet space and support Saphiah to leave when she chooses.", colour: "orange" as const },
  { day: "Friday", title: "Supported walk", time: "10:00", category: "Community and wellbeing", location: "Local park", support: "Offer a route choice, check weather and build in a café or quiet break if wanted.", colour: "green" as const },
  { day: "Saturday", title: "Cinema", time: "15:00", category: "Leisure and community", location: "Town cinema", support: "Book an aisle seat, take headphones, arrive after the busiest foyer period and confirm the return plan.", colour: "blue" as const },
  { day: "Sunday", title: "Wellbeing and budgeting", time: "11:30", category: "Personal development", location: "Maple House", support: "Begin with a wellbeing check-in, then use a simple weekly budget with real choices and no pressure.", colour: "orange" as const },
];

const dates = ["7 Dec", "8 Dec", "9 Dec", "10 Dec", "11 Dec", "12 Dec", "13 Dec", "14 Dec", "15 Dec", "16 Dec", "17 Dec", "18 Dec", "19 Dec", "20 Dec"];

export const plannedActivities: PlannedActivity[] = dates.map((date, index) => ({ ...weeklyTemplate[index % 7], date: `${date} 2026` }));

export const activityHistory = [
  { date: "28 Nov 2026", title: "Cinema", participation: "Participated as planned", outcome: "Used headphones during trailers and chose an aisle seat. Returned settled and spoke positively about the film." },
  { date: "30 Nov 2026", title: "Horse riding", participation: "Partially participated", outcome: "Completed grooming and one supported circuit, then chose to finish early. Choice was respected." },
  { date: "2 Dec 2026", title: "Swimming", participation: "Rescheduled", outcome: "Pool noise was higher than expected. Saphiah chose a garden activity; swimming moved to the following week." },
] as const;
