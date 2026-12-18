/**
 * wedding-data.js — Customer-facing editable data layer
 * Edit this file to update couple names, tagline, dates, events, venue, BGM, and images.
 */

window.WEDDING_DATA = {
  couple: {
    bride: "Hushanpreet",
    groom: "Ramanpreet",
    brideFull: "Hushanpreet Kaur",
    groomFull: "Ramanpreet Singh",
    tagline: "Two hearts, one Anand Karaj",
  },

  wedding: {
    dateLabel: "Sunday, 7 March 2027",
    shortDateLabel: "7 March 2027",
    locationLabel: "Sunstar Palace · Dirba to Samuran Road",
    shortLocationLabel: "Sunstar Palace, Dirba to Samuran Road",
    weddingISO: "2027-03-07T10:00:00+05:30",
  },

  venue: {
    name: "Sunstar Palace",
    address: "Dirba to Samuran Road · Anand Karaj at Gurudwara Sahib (10:00 AM)",
    mapsUrl: "https://maps.app.goo.gl/FrkWsdyM3LDbh4Uz5?g_st=iw",
  },

  bgm: {
    url: "./editable/assets/bgm.mp3",
    youtubeUrl: "https://youtu.be/wLBrjrcMlCo",
    title: "Wedding Soundtrack",
  },

  events: [
    {
      name: "Path Bhog",
      glyph: "ੴ",
      date: "1 Mar 2027",
      time: "11:00 AM",
      venue: "At Residence — Vill. Phullanwal, P.O. Basant Avenue, Ludhiana",
      note: "Seeking Waheguru Ji's blessings as our wedding celebrations begin.",
    },
    {
      name: "Haldi",
      glyph: "❋",
      date: "3 Mar 2027",
      time: "5:00 PM",
      venue: "At Residence — Vill. Phullanwal, P.O. Basant Avenue, Ludhiana",
      note: "Marigolds, turmeric blessings, and warm family laughter.",
    },
    {
      name: "Jaago",
      glyph: "✧",
      date: "3 Mar 2027",
      time: "7:00 PM",
      venue: "At Residence — Vill. Phullanwal, P.O. Basant Avenue, Ludhiana",
      note: "Dhol beats, glowing brass kalash, and dancing into the night.",
    },
    {
      name: "Anand Karaj & Wedding",
      glyph: "❖",
      date: "7 Mar 2027",
      time: "10:00 AM",
      venue: "Anand Karaj at Gurudwara Sahib · Celebrations at Sunstar Palace, Dirba to Samuran Road",
      note: "Sacred Laavan at 10:00 AM, followed by wedding celebrations at Sunstar Palace.",
    },
  ],

  eventDates: {
    "Path Bhog": "2027-03-01T11:00:00+05:30",
    Haldi: "2027-03-03T17:00:00+05:30",
    Jaago: "2027-03-03T19:00:00+05:30",
    "Anand Karaj & Wedding": "2027-03-07T10:00:00+05:30",
  },

  images: {
    couple: "./editable/assets/couple-walking.png",
    hero: "./editable/assets/hero-arch.jpg",
    ringsVignette: "./editable/assets/rings-seashell-vignette.png",
    venueMap: "./editable/assets/venue-map-Wf_iSDI1.jpg",
    footerWash: "./editable/assets/footer-wash-DG1rtX_C.jpg",
    openerVideo: "./editable/assets/wedding-opener.mp4",
    portraits: [
      {
        src: "./editable/assets/couple-anand-karaj.jpg",
        title: "Anand Karaj",
        caption: "Sacred vows under the floral arch",
      },
      {
        src: "./editable/assets/couple-haldi.jpg",
        title: "Haldi",
        caption: "Golden hues & marigold blessings",
      },
      {
        src: "./editable/assets/couple-jaago.jpg",
        title: "Jaago",
        caption: "Lanterns, folk songs & celebration",
      },
      {
        src: "./editable/assets/couple-garden.jpg",
        title: "Forever",
        caption: "Hushanpreet Kaur & Ramanpreet Singh",
      },
    ],
  },
};
