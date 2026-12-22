// To use REAL recordings later: put mp3 files in  public\audio\  and add
//   src: "/audio/hindi-real-estate.mp3"
// to a sample below. It will then play the file instead of the browser voice.
export const samples = [
  { id: 1, lang: "Hindi", title: "Real Estate Site Visit Follow-up", sub: "Outbound - Property inquiry", dur: 102, tag: "Hot Lead", voice: "Natural Hindi voice", outcome: "Converted", ok: true,
    lines: [["ai", "नमस्ते, क्या मैं राकेश जी से बात कर रही हूँ? मैं Dialwala से प्रिया बोल रही हूँ।"], ["user", "हाँ, बोलिए।"], ["ai", "आपने हमारे प्रोजेक्ट के बारे में पूछा था। क्या कल सुबह 11 बजे साइट विज़िट के लिए आ पाएंगे?"], ["user", "हाँ, 11 बजे ठीक रहेगा।"], ["ai", "बहुत बढ़िया! मैं आपको WhatsApp पर लोकेशन भेज देती हूँ।"]] },
  { id: 2, lang: "English", title: "Clinic Appointment Reminder", sub: "Outbound - Healthcare", dur: 58, tag: "Hot Lead", voice: "Natural English voice", outcome: "Confirmed", ok: true,
    lines: [["ai", "Hi, this is Ananya from CityCare Clinic. This is a friendly reminder for your appointment tomorrow at 10:30 AM with Dr. Mehta. Would you like to confirm?"], ["user", "Yes, please confirm."], ["ai", "Done! Your appointment is confirmed. We will see you tomorrow."]] },
  { id: 3, lang: "Bengali", title: "Coaching Admission Follow-up", sub: "Outbound - Education enquiry", dur: 75, tag: "Hot Lead", voice: "Natural Bengali voice", outcome: "Interested", ok: true,
    lines: [["ai", "নমস্কার, আমি ডায়ালওয়ালা থেকে রিয়া বলছি। আপনি কি নতুন ব্যাচে ভর্তির ব্যাপারে জানতে চেয়েছিলেন?"], ["user", "হ্যাঁ, ক্লাস কবে শুরু হবে?"], ["ai", "নতুন ব্যাচ আগামী সোমবার থেকে শুরু হচ্ছে। আপনি কি একটি ফ্রি ডেমো ক্লাসে আসতে চান?"], ["user", "হ্যাঁ, আসতে চাই।"]] },
  { id: 4, lang: "Hindi", title: "Salon Booking Reminder", sub: "Outbound - Beauty and wellness", dur: 49, tag: "Warm Lead", warm: true, voice: "Natural Hindi voice", outcome: "Confirmed", ok: true,
    lines: [["ai", "नमस्ते! मैं Glow Salon से बोल रही हूँ। आपकी बुकिंग कल शाम 5 बजे की है, क्या मैं इसे कन्फर्म कर दूँ?"], ["user", "हाँ, कर दीजिए।"], ["ai", "धन्यवाद! कल मिलते हैं।"]] },
  { id: 5, lang: "English", title: "Real Estate Price Drop Alert", sub: "Outbound - Property inquiry", dur: 64, tag: "Hot Lead", voice: "Natural English voice", outcome: "Visit booked", ok: true,
    lines: [["ai", "Hello Neha, this is Arjun from Skyline Developers. The 2BHK you enquired about just had a price drop. Would you like the details on WhatsApp?"], ["user", "Yes, please send them."], ["ai", "Sent! Would you like to schedule a site visit this weekend?"]] },
  { id: 6, lang: "Bengali", title: "Clinic Appointment Reminder", sub: "Outbound - Healthcare", dur: 41, tag: "Warm Lead", warm: true, voice: "Natural Bengali voice", outcome: "Confirmed", ok: true,
    lines: [["ai", "নমস্কার, আমি সিটিকেয়ার ক্লিনিক থেকে বলছি। আগামীকাল সকাল ১০টায় আপনার অ্যাপয়েন্টমেন্ট আছে, আপনি কি আসতে পারবেন?"], ["user", "হ্যাঁ, আসব।"], ["ai", "ধন্যবাদ! আপনার অ্যাপয়েন্টমেন্ট নিশ্চিত করা হলো।"]] },
];

export const trackFor = (id) => {
  const s = samples.find((x) => x.id === id);
  return { id: "s" + id, lang: s.lang, lines: s.lines, src: s.src };
};
