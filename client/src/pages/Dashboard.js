import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Dashboard() {
  const [donations, setDonations] = useState([]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/donations', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDonations(res.data);
    } catch (error) {
      console.error("Fetch error:", error.response?.data || error.message);
      alert("Failed to fetch donations. Check if you're logged in.");
    }
  };

  const collectDonation = async (id) => {
    try {
      const token = localStorage.getItem('token');
      console.log("Collecting donation ID:", id); // Debug
      await axios.put(
        `http://localhost:5000/api/donations/${id}/collect`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchData();
    } catch (error) {
      console.error("Collect error:", error.response?.data || error.message);
      alert("Failed to mark donation as collected.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div className="container">
        <h2>Donations Dashboard</h2>
        {donations.length === 0 && <p>No donations available.</p>}
        {donations.map((d, i) => (
          <div key={i} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
            <p><strong>Food:</strong> {d.foodType}</p>
            <p><strong>Quantity:</strong> {d.quantity}</p>
            <p><strong>Location:</strong> {d.location}</p>
            <p><strong>Status:</strong> {d.status}</p>
            {d.status === 'pending' && (
              <button type="button" onClick={() => collectDonation(d._id)}>
                Mark as Collected
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default Dashboard;
