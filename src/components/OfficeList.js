import React, { useState } from "react";
import "./OfficeList.css";

// Featured office object
const singleOffice = {
  name: "Prestige Tech Park",
  rent: 75_000,
  address: "Whitefield, Bangalore",
};

// Office listings
const offices = [
  {
    id: 1,
    name: "Prestige Tech Park",
    rent: 75_000,
    address: "Whitefield, Bangalore",
    image: "/image.png",
  },
  {
    id: 2,
    name: "DLF Cyber City",
    rent: 58_000,
    address: "Gurugram, Haryana",
    image: "/image4.png"
  },
  {
    id: 3,
    name: "MindSpace",
    rent: 65_000,
    address: "HiTech City, Hyderabad",
    image: "/image2.png",
  },
];

const OfficeList = () => {
  const [search, setSearch] = useState("");

  // Filter offices by search string (name or address), case-insensitive
  const filteredOffices = offices.filter(
    (office) =>
      office.name.toLowerCase().includes(search.toLowerCase()) ||
      office.address.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="section">
      <h2>Featured Office</h2>
      <div className="office-card">
        <img src="/image.png" alt={singleOffice.name} className="office-img" />
        <div>
          <p><strong>Name:</strong> {singleOffice.name}</p>
          <p>
            <strong>Rent:</strong>{" "}
            <span style={{
              color: singleOffice.rent < 60_000 ? "red" : "green",
              fontWeight: 600,
            }}>
              ₹{singleOffice.rent}
            </span>
          </p>
          <p><strong>Address:</strong> {singleOffice.address}</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-bar-wrapper">
        <input
          type="text"
          placeholder="Search by office name or city..."
          value={search}
          className="search-bar"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <h2>Other Office Spaces</h2>
      <div className="office-list">
        {filteredOffices.length > 0 ? (
          filteredOffices.map((office) => (
            <div className="office-card" key={office.id}>
              <img src={office.image} alt={office.name} className="office-img" />
              <div>
                <p><strong>Name:</strong> {office.name}</p>
                <p>
                  <strong>Rent:</strong>{" "}
                  <span style={{
                    color: office.rent < 60_000 ? "red" : "green",
                    fontWeight: 600,
                  }}>
                    ₹{office.rent}
                  </span>
                </p>
                <p><strong>Address:</strong> {office.address}</p>
              </div>
            </div>
          ))
        ) : (
          <div style={{ marginLeft: "16px", marginTop: "12px" }}>
            <strong>No office spaces found.</strong>
          </div>
        )}
      </div>
    </section>
  );
};

export default OfficeList;
