// [column, label, input type or options]. "?" marks an optional field.
type Field=[string,string,string|string[]];
export const forms:Record<string,{title:string;table:string;adminOnly?:boolean;fields:Field[]}>={
 client:{title:"Add Client",table:"clients",fields:[["name","Name","text"],["phone","Phone","tel"],["whatsapp","WhatsApp number","tel?"],["email","Email","email?"],["birthday","Birthday","date?"],["partner_name","Partner name","text?"],["partner_phone","Partner phone","tel?"],["partner_birthday","Partner birthday","date?"],["wedding_date","Wedding date","date?"]]},
 booking:{title:"Create Booking",table:"bookings",fields:[["client_id","Client","clients"],["title","Event","text"],["event_date","Event date","date"],["venue","Venue","text?"],["status","Status",["tentative","confirmed","completed","cancelled"]]]},
 quotation:{title:"Create Quotation",table:"quotations",adminOnly:true,fields:[["client_id","Client","clients"],["details","Package details","text"],["amount","Amount (₹)","number"]]},
 payment:{title:"Record Payment",table:"payments",adminOnly:true,fields:[["booking_id","Booking","bookings"],["amount","Amount (₹)","number"],["status","Status",["received","due"]],["pay_date","Paid or due date","date"]]},
 expense:{title:"Add Expense",table:"expenses",adminOnly:true,fields:[["label","Expense","text"],["amount","Amount (₹)","number"],["spent_on","Date","date"]]},
 team:{title:"Add Team Member",table:"team_members",adminOnly:true,fields:[["name","Name","text"],["job","Role",["Traditional Photographer","Traditional Videographer","Cinematographer","Candid Photographer","Reel Content Creator","Assistant"]],["phone","Phone","tel?"]]},
};
