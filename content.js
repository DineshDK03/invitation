/* =====================================================================
   EDIT EVERYTHING HERE. Change the words inside the quotes, then save.
   Where you see ['English', 'Tamil'], the first is English, the second Tamil.
   ===================================================================== */
const SITE = {

  // ---------- RSVP ----------
  whatsapp: '919787114775',   // number that receives RSVPs, with 91 and no + sign
  sheetUrl: '',               // optional: Google Apps Script link (see rsvp-sheet-script.txt)

  // ---------- Couple ----------
  seal:  ['தி', 'ச'],
  groom: ['Dineshkumar', 'தினேஷ்குமார்'],
  bride: ['Saranya', 'சரண்யா'],
  groomFull: ['Dineshkumar K', 'கு.தினேஷ்குமார்'],
  brideFull: ['Saranya M', 'ம.சரண்யா'],
  groomWork: ['B.E., VVDN Technologies, Chennai', 'B.E., VVDN Technologies, சென்னை'],
  brideWork: ['B.E., M.Tech., GE Vernova, Chennai', 'B.E., M.Tech., GE Vernova, சென்னை'],
  groomParents: ['Son of Mr. S. Kumaresan & Mrs. K. Ananthi, Dindigul', 'ச.குமரேசன் – கு.ஆனந்தி அவர்களின் புதல்வன், திண்டுக்கல்'],
  brideParents: ['Daughter of Mr. K. Maharaja & Mrs. M. Mallika, Sevalpatti', 'க.மகாராஜா – ம.மல்லிகா அவர்களின் புதல்வி, செவல்பட்டி'],

  // ---------- Cover and first screen ----------
  coverTitle: ['Wedding invitation', 'திருமண அழைப்பிதழ்'],
  coverLine:  ['With love, from our family to yours', 'உங்கள் வருகைக்காக அன்புடன் காத்திருக்கிறோம்'],
  tap:        ['Tap to open', 'திறக்க தொடவும்'],
  dear:       ['Dear', 'அன்புள்ள'],
  heroLine:   ['We are getting married', 'எங்கள் திருமண விழா'],
  scroll:     ['Scroll', 'கீழே செல்லவும்'],

  // ---------- Invitation message ----------
  messageTitle: ['Together with our families', 'அன்புடன் அழைக்கிறோம்'],
  message: ['Two families, one celebration, and a day we have been waiting for. It will feel complete only with you there. Please come with your family and bless us as we begin our life together.',
            'எங்கள் திருமண விழாவிற்கு தாங்கள் குடும்பத்துடன் வந்திருந்து, மணமக்களை வாழ்த்த வேண்டுமாய் அன்புடன் அழைக்கிறோம்.'],
  kural: ['அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை', 'பண்பும் பயனும் அது.'],   // the two lines of the kural
  kuralNote: ['Where a home holds love and virtue, it has both its grace and its purpose. Thirukkural 45', 'திருக்குறள் 45'],

  // ---------- Date ----------
  scratchTitle: ['When is the big day?', 'அந்த இனிய நாள் எது?'],
  scratchHint:  ['Scratch the three gold coins', 'மூன்று தங்க நாணயங்களையும் சுரண்டவும்'],
  scratchSkip:  ['Show me the date', 'தேதியைக் காட்டவும்'],
  coins: [['24', '24'], ['Jan', 'ஜன'], ['2027', '2027']],
  revealed: ['Sunday, 24 January 2027', '24 ஜனவரி 2027, ஞாயிற்றுக்கிழமை'],
  countdownTo: '2027-01-24T07:00:00+05:30',      // year-month-dayThour:minute, India time
  countTitle: ['Counting down to the muhurtham', 'முகூர்த்தத்திற்கு இன்னும்'],
  countDone:  ['Our wedding day is here', 'எங்கள் திருமண நாள்'],
  units: [['days', 'நாட்கள்'], ['hours', 'மணி'], ['minutes', 'நிமிடம்'], ['seconds', 'விநாடி']],

  // ---------- Photos (file names in this folder; add or remove lines freely) ----------
  heroPhoto:  'hero.jpg',
  bandPhoto:  'hands.jpg',
  couplePhotos: ['photo1.jpg', 'photo2.jpg'],
  coupleTitle: ['It began with a promise', 'ஒரு வாக்குறுதியில் தொடங்கியது'],
  coupleLine:  ['We exchanged rings on 13 December 2026.', '13 டிசம்பர் 2026 அன்று எங்கள் நிச்சயதார்த்தம் நடைபெற்றது.'],
  galleryTitle: ['Our moments', 'எங்கள் நினைவுகள்'],
  gallery: ['photo3.jpg', 'hero.jpg', 'photo5.jpg', 'hands.jpg', 'photo4.jpg', 'photo2.jpg', 'photo1.jpg'],

  // ---------- Events ----------
  eventsTitle: ['The celebrations', 'விழா நிகழ்வுகள்'],
  events: [
    { name: ['Reception', 'வரவேற்பு'],
      date: ['Saturday, 23 January 2027', '23 ஜனவரி 2027, சனிக்கிழமை'],
      time: ['6.00 pm onwards', 'மாலை 6.00 மணிக்குமேல்'],
      start: '2027-01-23T18:00', end: '2027-01-23T21:00',        // used by "Add to calendar"
      rsvp: ['Reception, Sat 23 evening', 'வரவேற்பு, 23 சனி மாலை'] },
    { name: ['Muhurtham', 'சுப முகூர்த்தம்'],
      date: ['Sunday, 24 January 2027', '24 ஜனவரி 2027, ஞாயிற்றுக்கிழமை'],
      time: ['7.00 to 8.15 am, Kumbha Lagnam', 'காலை 7.00 மணிக்குமேல் 8.15 மணிக்குள், கும்ப லக்னம்'],
      start: '2027-01-24T07:00', end: '2027-01-24T08:15',
      rsvp: ['Muhurtham, Sun 24 morning', 'முகூர்த்தம், 24 ஞாயிறு காலை'] }
  ],
  calendar: ['Add to calendar', 'காலெண்டரில் சேர்க்க'],

  // ---------- Venue ----------
  venueTitle: ['Where to find us', 'நிகழ்விடம்'],
  venue:   ['Chithara Mahal', 'சித்தாரா திருமண மண்டபம்'],
  address: ['Natham Road, Dindigul', 'நத்தம் ரோடு, திண்டுக்கல்'],
  mapUrl:  'https://maps.app.goo.gl/rRG5i5yQimt5hYsN8',
  mapButton: ['Open in Google Maps', 'வழி காண'],

  // ---------- Closing ----------
  closing: ['வாருங்கள்! வாழ்த்துங்கள்!', 'வாருங்கள்! வாழ்த்துங்கள்!'],
  contacts: [
    { who: ["Groom's family", 'மணமகன் வீட்டார்'], phone: '97871 14775' },
    { who: ["Bride's family", 'மணமகள் வீட்டார்'], phone: '95669 40244' }
  ],

  music: 'music.mp3'          // replace this file with your own song, same name
};
