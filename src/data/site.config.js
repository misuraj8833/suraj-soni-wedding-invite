/**
 * Edit this file to launch or customize the site.
 * No other source files need content changes.
 */

export const site = {
  siteUrl: "https://username.github.io/DeW/",
  defaultTheme: "lotus",
  themes: [
    { id: "marigold", label: "Marigold" },
    { id: "ruby", label: "Ruby" },
    { id: "emerald", label: "Emerald" },
    { id: "sapphire", label: "Sapphire" },
    { id: "lotus", label: "Lotus" },
  ],
  meta: {
    title: "Suraj & Soni — We're getting married",
    description:
      "Join Suraj and Soni on 26 January 2027. Ceremony, celebrations, and all the details.",
  },
  couple: {
    partnerA: "Suraj",
    partnerB: "Soni",
  },
  hashtag: "#SurajWedsSoni",
  weddingDateIso: "2027-01-26T16:30:00+05:30",
  displayDate: "26 January 2027",
  city: "Mumbai, Maharashtra",
  music: {
    src: "music/celebration.wav",
    labelPlay: "Play music",
    labelPause: "Pause music",
  },
  skipLink: "Skip to content",
  hero: {
    kicker: "Together with their families",
    ctaLabel: "Open the invitation",
    ctaHref: "#invitation",
  },
  invitation: {
    eyebrow: "A note from us",
    heading: "Please celebrate with us",
    paragraphs: [
      "Your presence is the gift we want most. Come for the colour, stay for the dancing, and help us begin this next chapter surrounded by the people we love.",
    ],
    signOff: "With all our love",
  },
  countdown: {
    heading: "Until we marry",
    labels: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },
    arrivedHeading: "The day is here",
    arrivedMessage: "The celebrations have begun. We cannot wait to see you.",
  },
  lineup: {
    eyebrow: "The celebrations",
    heading: "Event line-up",
    mapsLabel: "Open in Google Maps",
  },
  events: [
    {
      id: "haldi",
      title: "Haldi",
      date: "23 January 2027",
      time: "06:00 PM",
      venue: "Venue : Bandhan Lawns Palghar",
      note: "Join us for the Haldi Ceremony, a time-honored ritual where golden turmeric paste is applied to the groom, invoking purity, protection and prosperity.",
      accent: "marigold",
      mapsUrl: "https://maps.app.goo.gl/d8EQJBgBr9xXqAHG7",
    },
    {
      id: "sangeet",
      title: "Sangeet",
      date: "23 January 2027",
      time: "Dinner starts from 8:00 PM onwards",
      venue: "Venue : Bandhan Lawns Palghar",
      note: "An evening of joyful music and togetherness filled with rhythm, dance and laughter.",
      accent: "emerald",
      mapsUrl: "https://maps.app.goo.gl/d8EQJBgBr9xXqAHG7",
    },
    {
      id: "reception",
      title: "Reception & Wedding",
      date: "26 January 2027",
      time: "Reception starts from 8:30 PM onwards",
      venue: "Venue: Parvati Lawns, Mira Road (E)",
      note: "Come celebrate with us as we exchange vows and begin our new journey together.",
      accent: "lotus",
      mapsUrl: "https://maps.app.goo.gl/aqN74rFUN4P5Qss3A",
    },
  ],
  venue: {
    eyebrow: "Find us",
    heading: "The wedding venue",
    name: "Parvati Lawns",
    addressLines: [
      "Opposite LR Tiwari College, 2nd Gate",
      "Next to Seven Eleven Club",
      "Kanakia Road,",
      "Mira Road (E) 401107",
    ],
    directions:
      "The venue is just opposite to L.R. Tiwari College 2nd Gate",
    mapsCta: "Open in Google Maps",
    mapsUrl: "https://maps.app.goo.gl/aqN74rFUN4P5Qss3A",
    loadMapLabel: "Load the map",
    mapTitle: "Parvati Lawns, Mira Road (E)",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3765.5725753156385!2d72.87360437498347!3d19.300945081950527!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b1007306266f%3A0x7f0968b0e8ff6cd9!2sShree%20balaji%20lawn!5e0!3m2!1sen!2sin!4v1796801179478!5m2!1sen!2sin",
    facadeCaption: "Tap to load Google Maps. The map is not loaded until you ask, so the page stays light.",
  },
  footer: {
    closing: "We cannot wait to celebrate with you.",
    crafted: "With love, from our little corner of the internet.",
  },
};

export const navItems = [
  { id: "hero", label: "Home" },
  { id: "invitation", label: "Invite" },
  { id: "countdown", label: "When" },
  { id: "lineup", label: "Events" },
  { id: "venue", label: "Venue" },
];

export default site;
