// Change contact details here once. They update everywhere they are used.
export const SITE = {
  name: "Dialwala",
  email: "hello@dialwala.in",
  phone: "+91 81003 05708",
  whatsapp: "918100305708", // country code + number, no + or spaces
  hours: "Mon-Sat, 9 AM - 7 PM",
  responseTime: "2 hours",
};

export const waLink = (text = "Hi Dialwala, I have a question.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
