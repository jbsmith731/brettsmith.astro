interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Brett was a reliable partner on the projects we worked on together. He communicated clearly with both technical and non-technical stakeholders, met project timelines, and adapted when client needs changed. I appreciated his ability to explain complex issues and keep work moving.",
    author: "Mark Hayes",
    role: "Sr. Project Manager",
    company: "Elegant Seagulls",
  },
  {
    quote:
      "I always enjoyed Brett’s kind, professional, and proactive approach to working together. He is a doer and was always up for learning and sharing ownership",
    author: "Diego Aguilar",
    role: "",
    company: "Audible",
  },
];
