export type FixtureCategory = "Football" | "Cricket" | "Basketball" | "Volleyball";
export type FixtureFilter = "All" | FixtureCategory;

export interface Fixture {
  date: string;
  time: string;
  competition: string;
  category: FixtureCategory;
  home: string;
  away: string;
  venue: string;
  status: "Upcoming" | "Scheduled";
}

export const fixtureFilters: FixtureFilter[] = [
  "All",
  "Football",
  "Cricket",
  "Basketball",
  "Volleyball",
];

export const demoFixtures: Fixture[] = [
  {
    date: "12 Dec",
    time: "3:30 PM",
    competition: "University Championship",
    category: "Football",
    home: "Falcons FC",
    away: "Tigers FC",
    venue: "North Field",
    status: "Upcoming",
  },
  {
    date: "14 Dec",
    time: "11:00 AM",
    competition: "Interfaculty Cup",
    category: "Cricket",
    home: "Campus Comets",
    away: "Ridge XI",
    venue: "Oval Ground",
    status: "Scheduled",
  },
  {
    date: "16 Dec",
    time: "5:00 PM",
    competition: "Winter League",
    category: "Basketball",
    home: "North Hawks",
    away: "West Lions",
    venue: "Arena Court",
    status: "Upcoming",
  },
  {
    date: "19 Dec",
    time: "2:00 PM",
    competition: "Campus Series",
    category: "Volleyball",
    home: "Sky Spikers",
    away: "Court Falcons",
    venue: "East Pavilion",
    status: "Scheduled",
  },
  {
    date: "22 Dec",
    time: "4:15 PM",
    competition: "University Championship",
    category: "Football",
    home: "River Wolves",
    away: "West Lions",
    venue: "South Field",
    status: "Scheduled",
  },
];

export function filterFixturesByCategory(
  fixtures: readonly Fixture[],
  category: FixtureFilter,
): Fixture[] {
  if (category === "All") return [...fixtures];
  return fixtures.filter((fixture) => fixture.category === category);
}

export const sports = [
  { name: "Football", description: "Team spirit from kickoff to final whistle.", image: "football" },
  { name: "Cricket", description: "Every over, innings, and campus rivalry.", image: "cricket" },
  { name: "Basketball", description: "Fast-paced play with room to rise.", image: "basketball" },
  { name: "Volleyball", description: "A shared court, one connected team.", image: "volleyball" },
  { name: "Badminton", description: "Quick rallies and individual progress.", image: "badminton" },
  { name: "Tennis", description: "A place for every match point.", image: "tennis" },
  { name: "Athletics", description: "Track personal bests across campus.", image: "athletics" },
  { name: "Table Tennis", description: "Small court, big competition.", image: "table-tennis" },
] as const;

export const managementFeatures = [
  {
    number: "01",
    title: "Student Management",
    description: "Student profiles, athletic interests, and participation history in one organized record.",
  },
  {
    number: "02",
    title: "Sports Management",
    description: "Create sports categories, set eligibility, and keep activities easy to discover.",
  },
  {
    number: "03",
    title: "Team Management",
    description: "Build rosters, assign players, and keep coaches in sync with team changes.",
  },
  {
    number: "04",
    title: "Sports Registration",
    description: "Give students a clear way to find an activity and submit an application.",
  },
  {
    number: "05",
    title: "Match Scheduling",
    description: "Coordinate fixtures, opponents, dates, venues, and competition status.",
  },
  {
    number: "06",
    title: "Tournament Management",
    description: "Follow participating teams, tournament rounds, and championship progress.",
  },
  {
    number: "07",
    title: "Attendance Management",
    description: "Keep attendance records organized across matches and sports activities.",
  },
  {
    number: "08",
    title: "Venue Management",
    description: "Track campus facilities, availability, and scheduling information.",
  },
  {
    number: "09",
    title: "Results & Performance",
    description: "Publish match outcomes and maintain useful team performance records.",
  },
  {
    number: "10",
    title: "Announcements",
    description: "Share event updates, schedule changes, and important sports notices.",
  },
  {
    number: "11",
    title: "Analytics & Reports",
    description: "Summarize registrations, participation, events, and sports activity.",
  },
  {
    number: "12",
    title: "Public Information",
    description: "Make fixtures, tournament details, announcements, and results accessible.",
  },
] as const;

export const workflowSteps = [
  { number: "01", title: "Discover sports", description: "Students explore the activities available across campus." },
  { number: "02", title: "Apply to participate", description: "Students submit registrations through their account." },
  { number: "03", title: "Organize teams", description: "Administrators review participants and shape team rosters." },
  { number: "04", title: "Schedule competitions", description: "Fixtures, venues, and tournament rounds come together." },
  { number: "05", title: "Manage activities", description: "Attendance and event updates stay in one place." },
  { number: "06", title: "Publish results", description: "Scores and announcements reach the campus community." },
] as const;

export const audienceBenefits = [
  {
    label: "For administrators",
    title: "More time for the sport. Less time chasing details.",
    description: "Organized student records, clearer schedules, centralized reports, and easier coordination across every activity.",
    items: ["Simplified management", "Better scheduling", "Centralized reporting"],
  },
  {
    label: "For student athletes",
    title: "A clearer path from interest to involvement.",
    description: "Discover opportunities, apply to participate, follow upcoming matches, and keep a record of the sporting journey.",
    items: ["Easy sports discovery", "Convenient registrations", "Participation history"],
  },
  {
    label: "For the campus community",
    title: "Bring every campus competition into view.",
    description: "Make match information, event schedules, tournament updates, and results easier for visitors to find.",
    items: ["Public sports information", "Accessible fixtures", "Transparent results"],
  },
] as const;

export const frequentlyAskedQuestions = [
  {
    question: "What is VarsityFlow?",
    answer: "VarsityFlow is a proposed university sports management platform that connects administration, student athletes, teams, events, fixtures, attendance, and public sports information.",
  },
  {
    question: "Who can use the platform?",
    answer: "The experience is designed around university sports administrators, student athletes, and the wider campus community who want to follow sports information.",
  },
  {
    question: "How can students register for university sports?",
    answer: "In the proposed student experience, students can review available sports, complete a profile, and submit an application for an activity.",
  },
  {
    question: "Can administrators manage multiple sports?",
    answer: "Yes. The proposed admin dashboard organizes multiple sports, teams, registrations, fixtures, venues, attendance, and announcements in one workspace.",
  },
  {
    question: "How are matches and tournaments organized?",
    answer: "Administrators can coordinate match dates, opponents, venues, competition categories, tournament rounds, and published status from one place.",
  },
  {
    question: "Can visitors view match schedules and results?",
    answer: "The public sports experience is designed to share published fixtures, tournament updates, announcements, and final results with visitors.",
  },
  {
    question: "Does the platform support venue management?",
    answer: "Venue management is included in the proposed feature set, with facility information, availability, and scheduling details.",
  },
  {
    question: "How can students track their sports activities?",
    answer: "The student experience includes registered sports, team information, upcoming competitions, activity history, and achievements.",
  },
] as const;

export const demoResults = [
  { sport: "Football", event: "Campus Series · Final", home: "Falcons FC", away: "Tigers FC", homeScore: "2", awayScore: "1", winner: "Falcons FC" },
  { sport: "Basketball", event: "Winter League · Semi-final", home: "North Hawks", away: "West Lions", homeScore: "68", awayScore: "61", winner: "North Hawks" },
  { sport: "Cricket", event: "Interfaculty Cup · Round 2", home: "Campus Comets", away: "Ridge XI", homeScore: "142/6", awayScore: "138/9", winner: "Campus Comets" },
] as const;

export const demoStandings = [
  { position: "01", team: "Falcons FC", played: 5, points: 13 },
  { position: "02", team: "North Hawks", played: 5, points: 11 },
  { position: "03", team: "Campus Comets", played: 4, points: 9 },
  { position: "04", team: "Sky Spikers", played: 5, points: 7 },
] as const;