export interface StoryMilestone {
  year: string;
  date: string;
  title: string;
  description: string;
}

export interface FamilyMember {
  role: string;
  name: string;
}

export interface WeddingEvent {
  id: number;
  name: string;
  emoji: string;
  note?: string;
  date: string;
  time: string;
  venue: string;
  dressCode: string;
}

export interface GalleryPhoto {
  id: number;
  title: string;
  caption: string;
  gradient: string;
}

export interface VenueInfo {
  name: string;
  celebrationLabel: string;
  celebrations: string;
  address: string;
  date?: string;
  time?: string;
  mapUrl: string;
}

export interface WishItem {
  id: string;
  quote: string;
  author: string;
  relation: string;
}

export interface ContactPerson {
  name: string;
  relation: string;
  phone: string;
  whatsappUrl: string;
  telUrl: string;
}

export const WEDDING_DATA = {
  couple: {
    groomFirst: "Rahul",
    brideFirst: "Priya",
    groomFull: "Rahul Verma",
    groomParents: "Son of Suresh Verma & Anita Verma",
    brideFull: "Priya Sharma",
    brideParents: "Daughter of Rakesh Sharma & Sunita Sharma",
    monogram: "R&P",
    hashtag: "#RahulWedsPriya",
    weddingDateISO: "2027-01-28T19:00:00+05:30",
    weddingDateDisplay: "28 January 2027",
    weddingDayFull: "Thursday, 28 January 2027",
    weddingTimeDisplay: "7:00 PM onwards",
  },
  invocation: "Shree Ganeshay Namah",
  invitationText:
    "request the honour of your presence to celebrate the union of two souls and the joining of two families.",
  story: [
    {
      year: "2019",
      date: "March 2019",
      title: "We First Met",
      description:
        "A mutual friend's birthday party in Delhi — Rahul spilled chai on Priya's dupatta.",
    },
    {
      year: "2021",
      date: "June 2021",
      title: "First Trip Together",
      description:
        "A weekend in Manali that turned into a week — neither of us wanted to come back.",
    },
    {
      year: "2025",
      date: "December 2025",
      title: "The Proposal",
      description:
        "On a rooftop in Udaipur, under fairy lights, with both families secretly watching.",
    },
  ] as StoryMilestone[],
  family: {
    groom: [
      { role: "FATHER OF THE GROOM", name: "Suresh Verma" },
      { role: "MOTHER OF THE GROOM", name: "Anita Verma" },
      { role: "BROTHER OF THE GROOM", name: "Rohan Verma" },
    ] as FamilyMember[],
    bride: [
      { role: "FATHER OF THE BRIDE", name: "Rakesh Sharma" },
      { role: "MOTHER OF THE BRIDE", name: "Sunita Sharma" },
      { role: "SISTER OF THE BRIDE", name: "Nisha Sharma" },
    ] as FamilyMember[],
  },
  events: [
    {
      id: 1,
      name: "Haldi",
      emoji: "🌼",
      note: "Family only",
      date: "25 Jan 2027",
      time: "10:00 AM",
      venue: "Sharma Residence",
      dressCode: "Yellow",
    },
    {
      id: 2,
      name: "Mehndi",
      emoji: "🎨",
      date: "26 Jan 2027",
      time: "4:00 PM",
      venue: "The Grand Lawns",
      dressCode: "Green & Gold",
    },
    {
      id: 3,
      name: "Sangeet",
      emoji: "🎶",
      date: "27 Jan 2027",
      time: "7:00 PM",
      venue: "The Grand Lawns",
      dressCode: "Festive Indo-Western",
    },
    {
      id: 4,
      name: "Wedding",
      emoji: "💍",
      date: "28 Jan 2027",
      time: "7:00 PM",
      venue: "Shubh Vivah Banquet Hall",
      dressCode: "Traditional Formal",
    },
    {
      id: 5,
      name: "Reception",
      emoji: "🥂",
      date: "29 Jan 2027",
      time: "8:00 PM",
      venue: "Shubh Vivah Banquet Hall",
      dressCode: "Formal",
    },
  ] as WeddingEvent[],
  gallery: [
    {
      id: 1,
      title: "The Royal Couple",
      caption: "Udaipur Engagement Portrait",
      gradient: "from-[#8c2c4e] via-[#b03a63] to-[#d4a94b]",
    },
    {
      id: 2,
      title: "The Palace Courtyard",
      caption: "Golden Hour at the Heritage Courtyard",
      gradient: "from-[#080e2c] via-[#1c295c] to-[#d4a94b]",
    },
    {
      id: 3,
      title: "The Wedding Mandap",
      caption: "Marigold & Jasmine Floral Canopy",
      gradient: "from-[#9e141e] via-[#b16f23] to-[#e8cb8a]",
    },
    {
      id: 4,
      title: "Haldi Morning",
      caption: "Sunlit Blessings & Turmeric",
      gradient: "from-[#d4a94b] via-[#e8cb8a] to-[#8a9e7e]",
    },
    {
      id: 5,
      title: "Lakeside Evening",
      caption: "Fairy Lights by the Water",
      gradient: "from-[#080e2c] via-[#3a2e38] to-[#b03a63]",
    },
    {
      id: 6,
      title: "The Jharokha",
      caption: "Carved Sandstone Archways",
      gradient: "from-[#b16f23] via-[#d4a94b] to-[#f3dde4]",
    },
    {
      id: 7,
      title: "The Palace Gates",
      caption: "Welcoming Our Beloved Guests",
      gradient: "from-[#080e2c] via-[#8c2c4e] to-[#d4a94b]",
    },
  ] as GalleryPhoto[],
  venues: [
    {
      name: "Sharma Residence",
      celebrationLabel: "CELEBRATION",
      celebrations: "Haldi",
      address: "B-12, Green Park, New Delhi",
      date: "Monday, 25 January 2027",
      time: "10:00 AM",
      mapUrl: "https://maps.google.com/?q=Green+Park+New+Delhi",
    },
    {
      name: "The Grand Lawns",
      celebrationLabel: "CELEBRATIONS",
      celebrations: "Mehndi & Sangeet",
      address: "Sector 44, Gurugram",
      mapUrl: "https://maps.google.com/?q=Sector+44+Gurugram",
    },
    {
      name: "Shubh Vivah Banquet Hall",
      celebrationLabel: "CELEBRATIONS",
      celebrations: "Wedding & Reception",
      address: "MG Road, Gurugram",
      mapUrl: "https://maps.google.com/?q=MG+Road+Gurugram",
    },
  ] as VenueInfo[],
  initialWishes: [
    {
      id: "w1",
      quote:
        "So happy for you both! Wishing you a lifetime of love and laughter.",
      author: "Anjali Mehta",
      relation: "Priya's college friend",
    },
    {
      id: "w2",
      quote: "Finally! Can't wait to dance at your sangeet, bhai.",
      author: "Vikram Singh",
      relation: "Rahul's cousin",
    },
    {
      id: "w3",
      quote:
        "May your journey together be as beautiful as your love story.",
      author: "The Kapoor Family",
      relation: "Family friends",
    },
  ] as WishItem[],
  contacts: [
    {
      name: "Rohan Verma",
      relation: "Groom's Brother",
      phone: "+91 98765 43210",
      telUrl: "tel:+919876543210",
      whatsappUrl: "https://wa.me/919876543210",
    },
    {
      name: "Nisha Sharma",
      relation: "Bride's Sister",
      phone: "+91 91234 56789",
      telUrl: "tel:+919123456789",
      whatsappUrl: "https://wa.me/919123456789",
    },
  ] as ContactPerson[],
};
