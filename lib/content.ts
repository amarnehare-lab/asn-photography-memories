export const brand={name:"ASN Photography Memories",city:"Nagpur, India",wa:"919049663755"};
export const waLink=(t="Hello ASN, I'd like to ask about wedding coverage.")=>`https://wa.me/${brand.wa}?text=${encodeURIComponent(t)}`;
export const galleryUrl="https://gallery.asndigitalmedia.com";
export const nav=[["HOME","/"],["PORTFOLIO","/#work"],["SERVICES","/#services"],["ACADEMY","/#academy"],["BOOKING","/#booking"],["CONTACT","/#contact"],["CLIENT GALLERY",galleryUrl]];
export const stories=[
 {slug:"tejashri-akshay",couple:"Tejashri & Akshay",place:"Engagement",text:"Ivory and gold, soft evening light and a quiet garden.",photos:4},
 {slug:"red",couple:"A celebration in red",place:"Wedding",text:"Red silk, temple jewellery and marigolds under an open sky.",photos:3},
 {slug:"varmala",couple:"The varmala moment",place:"Wedding",text:"White roses, hanging flowers and plenty of laughter.",photos:2}];
export const films=["Wedding film","Pre-wedding film","Highlights teaser"];
export const services=[["Wedding photography","Candid and traditional coverage of every ceremony."],["Wedding films","Highlight films and full-length edits."],["Pre-wedding shoots","A relaxed session for the two of you."],["Drone and LED wall","Aerial views and live screens, charged as extras."],["Wedding albums","Traditional and royal album design."]];
export const team=[["Amar Nehare","ASN Photography"],["Team member","Cinematographer"],["Team member","Editor"]];
export const awards:string[]=[]; // add real awards to show the section
export const quotes:string[][]=[]; // [quote, couple name]: add real reviews to show the section
export const faqs=[["Do you travel outside Nagpur?","Yes, ask us about your venue. Travel and stay are charged separately."],["What costs extra?","LED wall, drone, travel, stay and food."],["How do we check our date?","Send the enquiry form or message us on WhatsApp."],["When will we get photos and films?","Ask us for the current delivery schedule when you enquire."]];
