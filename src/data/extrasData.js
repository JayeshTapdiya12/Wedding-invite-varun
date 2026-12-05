// =====================================================================
//  EXTRAS: couple photo reveal, photo-stack, share button, photo frame, easter egg
//  Photos live in /public/photos (e.g. "/photos/dsc00400.jpg"). Swap any of them for your own.
//  (put the files in the /public/photos folder). Portrait photos (4:5) work best.
// =====================================================================
export const extrasData = {
  couple: {
    eyebrow: "Two Hearts, One Story",
    heading: "Varun & Radhika",
    line: "Two families, one celebration.",
    groomPhoto: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796471002/dsc00400_si5ywb.jpg",
    bridePhoto: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796471012/neer4605_onlsv9.jpg",
    groomCaption: "Our beginning",
    brideCaption: "Our forever",
  },

  // Pinned photo stack: the page holds still while these photos fade from one to the next.
  stack: {
    eyebrow: "Moments Together",
    photos: [
      { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796471011/neer4543_meqhxs.jpg", caption: "Where it all began" },
      { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796471016/neer4761_jhg1vn.jpg", caption: "Every road, together" },
      { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796471016/neer4909_wrmrui.jpg", caption: "The yes" },
      { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796471017/neer4912_yur7oj.jpg", caption: "And now, forever" },
    ],
  },

  share: {
    heading: "Share this invitation",
    text: "Know someone who should be here? Send them the invitation.",
    button: "Share on WhatsApp",
    message: "You are invited to the wedding of Varun & Radhika, 13th & 14th December 2026, Indore. #jabVmetR",
  },

  booth: {
    eyebrow: "Make It Yours",
    heading: "Wedding Selfie Frame",
    text: "Add your photo to a wedding frame and share it with #jabVmetR. Your photo stays on your phone and is never uploaded.",
  },

  // Tap the couple's names 5 times for a surprise.
  easterEgg: {
    message: "You found the secret! See you at the wedding 💛",
  },
};
