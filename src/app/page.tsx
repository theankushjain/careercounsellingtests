import Link from 'next/link';
import TestimonialCard from '../components/TestimonialCard';
import { ArrowRight, Brain, Target, Compass, BookOpen, GraduationCap, Sparkles } from 'lucide-react';

const emptyFAQSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What age group is this for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "SankalpEd is specifically designed for Indian students in Class 10 and Class 12."
      }
    },
    {
      "@type": "Question",
      "name": "Are the tests free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! All 4 research-backed test modules are completely free to take."
      }
    }
  ]
};

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(emptyFAQSchema) }}
      />
      
      <main style={{ flex: 1 }}>
        {/* Hero Section */}
        <section style={{ padding: 'var(--spacing-3xl) 0', backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
          <div className="container flex-col items-center text-center" style={{ gap: 'var(--spacing-xl)', maxWidth: '800px' }}>
            
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-full)', color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 600 }}>
              <Sparkles size={14} />
              <span>SankalpEd AI-Powered Counseling</span>
            </div>

            <h1 style={{ color: 'var(--text-main)' }}>
              Find Your True North with SankalpEd
            </h1>
            
            <p className="text-muted" style={{ fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
              Research-backed career and academic guidance for Class 10 and 12 students in India. 
              Discover the path that perfectly aligns with your personality, strengths, and intelligence.
            </p>
            
            <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap', justifyContent: 'center', marginTop: 'var(--spacing-md)' }}>
              <Link href="/dashboard" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                Start Your Assessment <ArrowRight size={20} style={{ marginLeft: '8px' }} />
              </Link>
            </div>

          </div>
        </section>

        {/* How It Works Layer */}
        <section id="how-it-works" style={{ padding: 'var(--spacing-3xl) 0', backgroundColor: 'var(--background)' }}>
          <div className="container">
            <h2 className="text-center" style={{ marginBottom: 'var(--spacing-2xl)' }}>How It Works</h2>
            <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1">
              {[
                { icon: Brain, title: "1. Take Tests", desc: "Complete 4 research-backed test modules assessing your traits, aptitude, and intelligence." },
                { icon: Target, title: "2. Get Analyzed", desc: "Our core engine maps your data against the needs of 100+ Indian academic streams and courses." },
                { icon: Compass, title: "3. Discover Path", desc: "Receive a comprehensive PDF report recommending the exact stream or degree for your future." }
              ].map((item, i) => (
                <div key={i} className="card text-center flex-col items-center" style={{ gap: 'var(--spacing-md)' }}>
                  <div style={{ padding: '1rem', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-full)', color: 'var(--primary)' }}>
                    <item.icon size={32} />
                  </div>
                  <h3>{item.title}</h3>
                  <p className="text-muted" style={{ fontSize: '0.875rem' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="why-us" style={{ padding: 'var(--spacing-3xl) 0', backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
          <div className="container">
            <h2 className="text-center" style={{ marginBottom: 'var(--spacing-2xl)' }}>Why Choose SankalpEd?</h2>
            <div className="grid sm:grid-cols-2 grid-cols-1">
              
              <div style={{ display: 'flex', gap: 'var(--spacing-lg)' }}>
                <div style={{ flexShrink: 0, padding: '1rem', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-md)' }}>
                  <BookOpen size={28} className="text-primary" />
                </div>
                <div>
                  <h3 style={{ marginBottom: 'var(--spacing-xs)', fontSize: '1.25rem' }}>Tailored for India</h3>
                  <p className="text-muted" style={{ fontSize: '0.875rem' }}>Assessments mapped specifically to Indian board streams (PCM/PCB) and University degrees (B.Tech, B.Com, B.A).</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--spacing-lg)' }}>
                <div style={{ flexShrink: 0, padding: '1rem', backgroundColor: 'var(--secondary)', borderRadius: 'var(--radius-md)' }}>
                  <GraduationCap size={28} className="text-primary" />
                </div>
                <div>
                  <h3 style={{ marginBottom: 'var(--spacing-xs)', fontSize: '1.25rem' }}>Scientific Frameworks</h3>
                  <p className="text-muted" style={{ fontSize: '0.875rem' }}>Utilizing proven psychological tools like Holland Codes (RIASEC), Howard Gardner's Multiple Intelligences, and Big Five.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section style={{ padding: 'var(--spacing-3xl) 0', backgroundColor: 'var(--background)' }}>
          <div className="container">
            <h2 className="text-center" style={{ marginBottom: 'var(--spacing-2xl)' }}>Student Success Stories</h2>
            <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1">
              <TestimonialCard
                name="Rohan S."
                role="Class 10 Student"
                text="I was incredibly confused between Science and Commerce. The RIASEC test showed I have an 'Enterprising' trait. The report recommended Commerce, and I've never been happier with a decision."
                rating={5}
              />
              <TestimonialCard
                name="Aditi M."
                role="Class 12 Student"
                text="The career report detailed exactly why a B.Des degree suited my Spatial intelligence and Artistic personality. The PDF printout was super helpful to convince my parents!"
                rating={5}
              />
              <TestimonialCard
                name="Vikram P."
                role="Parent"
                text="A genuinely solid platform. It provided a structured, objective way to look at my son's capabilities instead of just following what everyone else is doing."
                rating={5}
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ padding: 'var(--spacing-3xl) 0', backgroundColor: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
          <div className="container" style={{ maxWidth: '800px' }}>
            <h2 className="text-center" style={{ marginBottom: 'var(--spacing-2xl)' }}>Frequently Asked Questions</h2>
            <div className="flex-col" style={{ gap: 'var(--spacing-md)' }}>
              <div className="card">
                <h3 style={{ marginBottom: 'var(--spacing-xs)' }}>What age group is this for?</h3>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>SankalpEd is specifically designed for Indian students approaching major academic decisions—primarily those in Class 10 and Class 12.</p>
              </div>
              <div className="card">
                <h3 style={{ marginBottom: 'var(--spacing-xs)' }}>Are the tests completely free?</h3>
                <p className="text-muted" style={{ fontSize: '0.875rem' }}>Yes! We believe quality career guidance should be accessible to all students. Our 4 research-backed test modules are completely free to take without any paywalls.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
