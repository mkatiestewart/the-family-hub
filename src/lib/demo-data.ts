
export type FamilyPost = {
  id: number;
  name: string;
  initials: string;
  color: string;
  time: string;
  type: string;
  message: string;
  likes: number;
  comments: number;
  photo: boolean;
};

export const navigation = [
  { label: "Home", symbol: "⌂", active: true },
  { label: "Our Family", symbol: "♡", active: false },
  { label: "Family Memories", symbol: "▧", active: false },
  { label: "Events", symbol: "▦", active: false },
  { label: "Family Directory", symbol: "♧", active: false },
];

export const posts: FamilyPost[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    initials: "SM",
    color: "bg-[#E9DCCB]",
    time: "2 hours ago",
    type: "Family update",
    message:
      "The kids had their first day back at school today! I can't believe how quickly they're growing. Sharing a few pictures from this morning. ❤️",
    likes: 12,
    comments: 4,
    photo: true,
  },
  {
    id: 2,
    name: "James Wilson",
    initials: "JW",
    color: "bg-[#DCE4D8]",
    time: "Yesterday",
    type: "Family memory",
    message:
      "Found this old photo album while cleaning out the attic. So many wonderful memories in here. Does anyone recognize this little house?",
    likes: 18,
    comments: 7,
    photo: false,
  },
  {
    id: 3,
    name: "Emily Carter",
    initials: "EC",
    color: "bg-[#E8D8D5]",
    time: "Yesterday",
    type: "Just saying hello",
    message:
      "Sending a little love to everyone! It's been too long since we've all caught up. We should plan a family get-together soon.",
    likes: 9,
    comments: 2,
    photo: false,
  },
];

export const birthdays = [
  { name: "Olivia Mitchell", date: "Today", initials: "OM" },
  { name: "Robert Wilson", date: "December 16", initials: "RW" },
  { name: "Emma Carter", date: "December 19", initials: "EC" },
];

export const events = [
  {
    name: "Christmas Family Gathering",
    date: "DEC 24",
    detail: "Family get-together",
  },
  {
    name: "New Year's Celebration",
    date: "DEC 31",
    detail: "Let's ring in the new year!",
  },
];
