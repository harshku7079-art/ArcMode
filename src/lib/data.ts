export type Trainer = {
  id: string;
  name: string;
  avatarUrl: string;
  specialties: string[];
  rating: number; // 0-5
  bio: string;
};

export type ClassSession = {
  id: string;
  title: string;
  category: "Yoga" | "HIIT" | "Strength" | "Cardio" | "Pilates" | "Dance";
  intensity: "Low" | "Medium" | "High";
  durationMinutes: number;
  startTimeIso: string;
  location: string;
  trainerId: string;
  spotsTotal: number;
  spotsBooked: number;
  imageUrl: string;
};

export type Booking = {
  id: string;
  classId: string;
  userName: string;
  userEmail: string;
  createdAtIso: string;
};

export const trainers: Trainer[] = [
  {
    id: "t-alex",
    name: "Alex Morgan",
    avatarUrl: "/vercel.svg",
    specialties: ["HIIT", "Strength"],
    rating: 4.8,
    bio: "Ex-pro athlete focused on functional strength and metabolic conditioning.",
  },
  {
    id: "t-sophia",
    name: "Sophia Chen",
    avatarUrl: "/globe.svg",
    specialties: ["Yoga", "Pilates"],
    rating: 4.9,
    bio: "Breath-first movement educator. Mindful mobility and core stability.",
  },
  {
    id: "t-rahul",
    name: "Rahul Singh",
    avatarUrl: "/window.svg",
    specialties: ["Cardio", "Dance"],
    rating: 4.7,
    bio: "High-energy cardio with rhythm-driven choreography for all levels.",
  },
];

export const classes: ClassSession[] = [
  {
    id: "c-hiit-1",
    title: "Power HIIT 45",
    category: "HIIT",
    intensity: "High",
    durationMinutes: 45,
    startTimeIso: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(),
    location: "ArcMode Arena, Hall A",
    trainerId: "t-alex",
    spotsTotal: 24,
    spotsBooked: 12,
    imageUrl: "/file.svg",
  },
  {
    id: "c-yoga-1",
    title: "Soulful Vinyasa",
    category: "Yoga",
    intensity: "Medium",
    durationMinutes: 60,
    startTimeIso: new Date(Date.now() + 1000 * 60 * 60 * 6).toISOString(),
    location: "Studio B",
    trainerId: "t-sophia",
    spotsTotal: 18,
    spotsBooked: 9,
    imageUrl: "/file.svg",
  },
  {
    id: "c-dance-1",
    title: "Cardio Groove",
    category: "Dance",
    intensity: "Medium",
    durationMinutes: 50,
    startTimeIso: new Date(Date.now() + 1000 * 60 * 60 * 12).toISOString(),
    location: "Studio C",
    trainerId: "t-rahul",
    spotsTotal: 30,
    spotsBooked: 17,
    imageUrl: "/file.svg",
  },
];

export function getTrainerById(id: string): Trainer | undefined {
  return trainers.find((t) => t.id === id);
}

export function getClassById(id: string): ClassSession | undefined {
  return classes.find((c) => c.id === id);
}


