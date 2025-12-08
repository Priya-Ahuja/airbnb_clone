import { useState } from 'react';

const sampleListings = [
  {
    id: 'prop_1',
    title: 'Cozy studio in downtown',
    city: 'San Francisco',
    pricePerNight: 180,
  },
  {
    id: 'prop_2',
    title: 'Beachfront escape',
    city: 'San Diego',
    pricePerNight: 240,
  },
  {
    id: 'prop_3',
    title: 'Mountain cabin retreat',
    city: 'Denver',
    pricePerNight: 210,
  },
];

export default function Listings() {
  const [dates, setDates] = useState({ checkIn: '', checkOut: '' });

  return (
    <section className="card">
      <div className="calendar-bar">
        <div className="calendar-field">
          <label>Check-in</label>
          <input
            type="date"
            value={dates.checkIn}
            onChange={(e) => setDates((d) => ({ ...d, checkIn: e.target.value }))}
          />
        </div>
        <div className="calendar-field">
          <label>Check-out</label>
          <input
            type="date"
            value={dates.checkOut}
            onChange={(e) => setDates((d) => ({ ...d, checkOut: e.target.value }))}
          />
        </div>
      </div>

      <div className="grid">
        {sampleListings.map((listing) => (
          <article key={listing.id} className="listing-card">
            <div className="listing-cover" />
            <div className="listing-body">
              <h3>{listing.title}</h3>
              <p className="muted">{listing.city}</p>
              <p className="price">${listing.pricePerNight}/night</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

