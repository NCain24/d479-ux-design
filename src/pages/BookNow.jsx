import Section from '../components/Section';

function BookNow() {
  return (
    <Section title="Book Your Taniti Getaway">
      <form className="form">
        <label>
          Check-in
          <input type="date" name="checkIn" required />
        </label>
        <label>
          Check-out
          <input type="date" name="checkOut" required />
        </label>
        <label>
          Guests
          <input type="number" name="guests" min="1" defaultValue="2" />
        </label>
        <label>
          Lodging Type
          <select name="lodging">
            <option value="resort">Four-star resort</option>
            <option value="hotel">Family-owned hotel</option>
            <option value="bnb">Bed &amp; breakfast</option>
            <option value="hostel">Hostel</option>
          </select>
        </label>
        <label>
          Special Requests
          <textarea name="requests" rows="4" />
        </label>
        <button type="submit" className="btn-primary">
          Submit Request
        </button>
      </form>
      <p className="form-helper">
        A Taniti travel specialist will confirm availability and send booking
        details by email.
      </p>
    </Section>
  );
}

export default BookNow;
