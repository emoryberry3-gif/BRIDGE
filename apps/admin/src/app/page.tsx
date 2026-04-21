const cards = [
  { label: 'Today Check-ins', value: '128' },
  { label: 'RSVP Attending', value: '214' },
  { label: 'Waitlist', value: '19' },
  { label: 'Open Reports', value: '3' }
];

export default function AdminHomePage() {
  return (
    <main style={{ padding: 24, fontFamily: 'Inter, sans-serif' }}>
      <h1>BRIDGE Admin Dashboard</h1>
      <p>Manage events, check-ins, communications, and member engagement.</p>
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 16 }}>
        {cards.map((card) => (
          <article key={card.label} style={{ border: '1px solid #ddd', borderRadius: 12, padding: 16 }}>
            <div style={{ fontSize: 12, color: '#666' }}>{card.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{card.value}</div>
          </article>
        ))}
      </section>
    </main>
  );
}
