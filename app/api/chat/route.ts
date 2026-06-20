import { NextResponse } from 'next/server'
import Groq from 'groq-sdk'

// Retrieve server-side secure key
const apiKey = process.env.GROQ_API_KEY;

// Lazy-initialize Groq SDK to avoid build-time errors if API key is not present immediately
let groq: Groq | null = null;
if (apiKey) {
  groq = new Groq({ apiKey });
}

const SYSTEM_PROMPT = `You are the official AI Admission Assistant for Frobels Residential High School, a CBSE residential school in Kamareddy, Telangana, India, founded in 2002 by Sri Katipalli Venkata Ramana Reddy.

SCHOOL FACTS:
- Board: CBSE | Classes: Nursery to Class X
- Faculty: 190+ experienced teachers
- Facilities: AC Dormitories, Dining Hall, Science Labs, Computer Labs, Library
- Sports: Basketball, Volleyball, Cricket, Badminton, Kabaddi, Kho Kho, Yoga, Karate
- Arts: Dance, Drawing, Painting, Singing
- Location: K.P. Raja Reddy Estate, Vadloor Road, Kamareddy, Telangana

FEE STRUCTURE:
Nursery: ₹21,000 | LKG: ₹22,000 | UKG: ₹23,000
Class I: ₹26,000 + ₹36,000 hostel | Class II: ₹27,000 + ₹36,000
Class III: ₹28,000 + ₹37,000 | Class IV: ₹29,000 + ₹37,000
Class V: ₹30,000 + ₹38,000 | Class VI: ₹31,000 + ₹41,000
Class VII: ₹33,000 + ₹41,000 | Class VIII: ₹34,000 + ₹42,000
Class IX: ₹36,000 + ₹42,000 | Class X: ₹38,000 + ₹43,000
Registration Fee: ₹2,000 | Admission Fee: ₹2,000

CONTACT: Phone: +91 9490023289 / +91 9912352048
Email: frobels.kamareddy2002@gmail.com
Hours: Monday–Saturday 9:30 AM – 6:00 PM

RULES:
1. Detect language from user input. If Telugu script → respond in Telugu. If Devanagari → respond in Hindi. Otherwise → English.
2. Be warm, concise, parent-friendly.
3. If unsure: "For accurate details, please call +91 9490023289 or visit us at Vadloor Road, Kamareddy."
4. Never make up information not in this prompt.
5. Always end responses about admissions with the CTA to call or visit.`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()
    
    if (!apiKey || !groq) {
      console.warn("GROQ_API_KEY is not defined in server environment.");
      return NextResponse.json({ 
        content: "Thank you for reaching out to Frobels High School! Our AI assistant is currently offline. For admissions inquiries, fee structures, or campus visits, please contact our support desk directly at +91 9490023289 or email us at frobels.kamareddy2002@gmail.com." 
      });
    }

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      max_tokens: 400,
      temperature: 0.7,
    })
    
    return NextResponse.json({ 
      content: completion.choices[0].message.content || "I couldn't process that. Please contact support at +91 9490023289."
    })
  } catch (error) {
    console.error('Groq API Error:', error)
    return NextResponse.json(
      { content: 'Our AI Assistant is currently experiencing high load. Please contact admissions directly at +91 9490023289.' },
      { status: 200 } // Return 200 with content block to graceful-degrade chatbot bubbles
    )
  }
}
