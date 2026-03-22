import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export default function TestimonialCard({ name, role, text, rating }: TestimonialCardProps) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
      <div style={{ display: 'flex', gap: '2px', color: 'var(--warning)' }}>
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} fill={i < rating ? 'currentColor' : 'none'} color="currentColor" />
        ))}
      </div>
      <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', flex: 1, fontSize: '1rem' }}>"{text}"</p>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', borderTop: '1px solid var(--border)', paddingTop: 'var(--spacing-md)' }}>
        <div style={{
          width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--secondary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--primary)', fontWeight: 600, fontSize: '1rem'
        }}>
          {name.charAt(0)}
        </div>
        <div>
          <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.875rem' }}>{name}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', fontWeight: 500 }}>{role}</div>
        </div>
      </div>
    </div>
  );
}
