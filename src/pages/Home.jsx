import Hero from '../components/Hero';
import Section from '../components/Section';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function Home() {
  return (
    <>
      <Hero
        title="Discover Taniti"
        subtitle="Taniti is a small, tropical island in the Pacific. While the island has an area of less than 500 square miles, the terrain is varied and includes both sandy and rocky beaches, a small but safe harbor, lush tropical rainforests, and a mountainous interior that includes a small, active volcano. Taniti has an indigenous population of about 20,000. Until a recent increase in tourism, most the Tanitian economy was dominated by fishing or agriculture.."
        ctaLabel="Plan Your Trip"
        ctaHref="/book"
        className="hero"
      />

      

      <Section title="Start Exploring">
        <div className="cards">
          <Link to="/attractions" className="card">
            <h3>Things to Do</h3>
            <p>Beaches, rainforest tours, volcano hikes, and nightlife.</p>
          </Link>
          <Link to="/lodging" className="card">
            <h3>Lodging</h3>
            <p>
              Hostels, family-owned hotels, B&amp;Bs, and a four-star resort.
            </p>
          </Link>
        </div>
      </Section>
    </>
  );
}

export default Home;
