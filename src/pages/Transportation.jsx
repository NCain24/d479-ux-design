import Section from '../components/Section';

function Transportation() {
  return (
    <>
      <Section title="Getting to Taniti">
        <p>
          Most visitors arrive by air via Taniti’s small airport. Some arrive by
          cruise ship that docks overnight in Yellow Leaf Bay.
        </p>
      </Section>

      <Section title="Getting Around the Island">
        <ul className="list">
          <li>Public buses in Taniti City from 5 a.m. to 11 p.m.</li>
          <li>Private buses serving the rest of the island.</li>
          <li>Taxis and local car rentals near the airport.</li>
          <li>Bikes and helmets for rent (helmets required by law).</li>
        </ul>
        <p>Taniti City and Merriton Landing are flat and very walkable.</p>
      </Section>

      <Section title="Practical Tips">
        <ul className="list">
          <li>Power outlets: 120V (same as the United States).</li>
          <li>Currency: U.S. dollar; many places also accept euros and yen.</li>
          <li>
            Alcohol cannot be sold or served between midnight and 9:00 a.m.; the
            drinking age is 18 and lightly enforced.
          </li>
          <li>
            One hospital and several clinics; the hospital has many multilingual
            employees.
          </li>
        </ul>
      </Section>
    </>
  );
}

export default Transportation;
