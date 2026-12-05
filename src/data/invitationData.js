// =====================================================================
//  FROM THE PRINTED INVITATION: the pages, the two families and the contact numbers.
//  Everything here is copied from the card. To change a number, edit it here.
//  PRIVACY: this website is public, so these phone numbers are visible to anyone who opens it.
//  Delete any line you do not want published (they are also printed on the invitation itself).
// =====================================================================

export const invitationHeading = {
  eyebrow: "Parinayotsav",
  heading: "Our Wedding Invitation",
  lead: "The card, exactly as it was sent to our families. Turn the pages, or download it to keep.",
};

// Pages of public/documents/Varun-Radhika-Invitation.pdf, as pictures in public/invitation
export const invitationPages = [
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470983/page-01_zuihnq.jpg", label: "The invitation" },
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470983/page-02_dqos36.jpg", label: "Mangal Parinay" },
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470983/page-03_tloabw.jpg", label: "13th December: Shubharambh" },
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470984/page-04_lzeoyd.jpg", label: "13th December: Carnival" },
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470984/page-05_wpjbnd.jpg", label: "13th December: Sagai" },
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470984/page-06_nne1la.jpg", label: "13th December: Aashirwad Samaroh" },
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470984/page-07_b89683.jpg", label: "14th December: Mayra" },
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470986/page-08_e9yysh.jpg", label: "14th December: Mangal Parinay" },
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470987/page-09_y0r99c.jpg", label: "The venue" },
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470987/page-10_dztiut.jpg", label: "With our families" },
  { src: "https://res.cloudinary.com/dwsv6ggaa/image/upload/v1796470987/page-11_bw1zkr.jpg", label: "Contacts" },
];
export const invitationPdf = "/documents/Varun-Radhika-Invitation.pdf";

export const familiesHeading = {
  eyebrow: "Mangal Parinay",
  heading: "Our Families",
  lead: "With the blessings of the Almighty and the elders, a joyous occasion has come to our families.",
};

export const families = [
  {
    side: "Groom's Family",
    name: "Varun",
    hindi: "वरुण",
    lines: [
      "Grandson of Smt. Dr. Puran Kanta Kabra & Shri Ramkrishna Kabra",
      "Son of Smt. Preeti & Shri Anand Kabra",
    ],
  },
  {
    side: "Bride's Family",
    name: "Radhika",
    hindi: "राधिका",
    lines: [
      "Granddaughter of Smt. Pushpadevi ji & Shri Sureshchand ji Rathi",
      "Daughter of Smt. Priyanka ji & Shri Sourabh ji Rathi",
    ],
  },
];

// Names exactly as printed (in Hindi). They are shown in both languages.
export const welcomeLists = [
  { side: "groom", title: "प्रतीक्षारत", english: "Awaiting your presence", names: ["सौ. डॉ. पूरण कांता काबरा - रामकृष्ण काबरा", "सौ. प्रीति काबरा - आनंद काबरा"], namesEn: ["Smt. Dr. Puran Kanta Kabra - Ramkrishna Kabra", "Smt. Preeti Kabra - Anand Kabra"] },
  { side: "groom", title: "दर्शनाभिलाषी", english: "With warm regards", names: ["सौ. लक्ष्मी देवी - श्री बालकृष्ण", "श्री जयकृष्ण", "श्रीमती शशि", "श्रीमती शारदा", "श्रीमती उषा", "श्रीमती वीणा (मुंबई)", "सौ. सरिता - डॉ. प्रवीण", "सौ. विनीता - मनीष"], namesEn: ["Smt. Laxmi Devi - Shri Balkrishna", "Shri Jaykrishna", "Smt. Shashi", "Smt. Sharda", "Smt. Usha", "Smt. Veena (Mumbai)", "Smt. Sarita - Dr. Praveen", "Smt. Vinita - Manish"] },
  { side: "groom", title: "स्वागतातुर", english: "Eagerly welcoming you", names: ["सौ. गीता - मनोज", "सौ. सरोज - राजीव", "सौ. रुचि - मनीष", "मनमोहन", "सौ. सारिका - अतुल", "सौ. पूजा - घनश्याम", "सौ. पूजा - रूपेश", "डॉ. मिलन - डॉ. सागर", "सौ. आकांक्षा - सार्थक"], namesEn: ["Smt. Geeta - Manoj", "Smt. Saroj - Rajeev", "Smt. Ruchi - Manish", "Manmohan", "Smt. Sarika - Atul", "Smt. Pooja - Ghanshyam", "Smt. Pooja - Rupesh", "Dr. Milan - Dr. Sagar", "Smt. Akanksha - Sarthak"] },
  { side: "groom", title: "युवा मेज़बान", english: "Young hosts", names: ["चाहत - रिया - अक्षत - आदित्य - अंशुमन", "प्रथम - शाश्वी"], namesEn: ["Chahat - Riya - Akshat - Aditya - Anshuman", "Pratham - Shashwi"] },
  { side: "groom", title: "स्नेहिल मनुहार", english: "Samast Kabra Parivar", names: ["सौ. वीणा - श्री गोपाल जी अजमेरा", "सौ. दीपाली - श्री श्याम जी मंत्री", "सौ. डॉ. कविता - सीए नितिन जी गांधी"], namesEn: ["Smt. Veena - Shri Gopal Ji Ajmera", "Smt. Deepali - Shri Shyam Ji Mantri", "Smt. Dr. Kavita - CA Nitin Ji Gandhi"] },
  { side: "bride", title: "विनीत", english: "With humble regards", names: ["श्रीमती पुष्पादेवी - सुरेशचंद्र राठी"], namesEn: ["Smt. Pushpadevi - Sureshchandra Rathi"] },
  { side: "bride", title: "प्रतीक्षारत", english: "Awaiting your presence", names: ["श्रीमती नलीनी देवी राठी", "श्रीमती प्रियंका - सौरभ राठी", "श्रीमती दिप्ती - प्रवीण राठी", "श्रीमती गरिमा - संदीप राठी", "श्रीमती मुक्ती - प्रशांत राठी"], namesEn: ["Smt. Nalini Devi Rathi", "Smt. Priyanka - Sourabh Rathi", "Smt. Dipti - Praveen Rathi", "Smt. Garima - Sandeep Rathi", "Smt. Mukti - Prashant Rathi"] },
  { side: "bride", title: "स्वागतातुर", english: "Eagerly welcoming you", names: ["श्रीमती संध्या - सुरेशचंद्रजी बाहेती", "श्रीमती सविता - राजेशजी मानधना", "श्रीमती संगीता - बनवारीजी सारडा", "श्रीमती पूजा - रितेशजी तोतला"], namesEn: ["Smt. Sandhya - Sureshchandraji Baheti", "Smt. Savita - Rajeshji Mandhana", "Smt. Sangeeta - Banwariji Sarda", "Smt. Pooja - Riteshji Totla"] },
  { side: "bride", title: "उल्लासित", english: "Filled with joy", names: ["इशिता, पार्थ, पुष्कर, पविका,", "जक्ष एवं समस्त राठी परिवार"], namesEn: ["Ishita, Parth, Pushkar, Pavika,", "Jaksh and the entire Rathi Parivar"] },
];
