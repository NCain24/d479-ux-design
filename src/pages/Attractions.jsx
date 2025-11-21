import Section from '../components/Section';
import Hero from '../components/Hero';


function Attractions() {
  return (
    <>
      <Hero
        title="Discover Taniti"
        subtitle="White-sand beaches, rainforest adventures, and an active volcano—plan your perfect island escape."
        ctaLabel="Plan Your Trip"
        ctaHref="/book"
      />
      <Section title="Outdoor Adventures">
        <ul className="list">
          <li>Relax on the beaches around Yellow Leaf Bay.</li>
          <li>Guided rainforest hikes and zip-lining.</li>
          <li>Visit Taniti’s active volcano on a day tour.</li>
          <li>Snorkeling and chartered fishing tours.</li>
        </ul>
      </Section>

      <Section title="Culture & Nightlife">
        <ul className="list">
          <li>Local history museum and art galleries.</li>
          <li>Microbrewery, pubs, and a new dance club.</li>
          <li>
            Arcade, bowling, movie theater, and (soon) a 9-hole golf course.
          </li>
        </ul>
      </Section>
    </>
  );
}

export default Attractions;
