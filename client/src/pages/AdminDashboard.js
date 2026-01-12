import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAll = async () => {
      const token = localStorage.getItem("token");

      console.log("Token from localStorage:", token);

      if (!token) {
        alert("Please log in as admin to access the dashboard.");
        return navigate("/login");
      }

      try {
        // Optional: Fetch user info to check role
        const profileRes = await axios.get("http://localhost:5000/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (profileRes.data.role !== "admin") {
          alert("Access denied: Admins only.");
          return navigate("/");
        }

        // If admin, proceed to fetch dashboard data
        const [usersRes, donationsRes, volunteersRes] = await Promise.all([
          axios.get("http://localhost:5000/api/admin/users", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:5000/api/admin/donations", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:5000/api/admin/volunteers", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        console.log("Users from API:", usersRes.data);

        setUsers(usersRes.data);
        setDonations(donationsRes.data);
        setVolunteers(volunteersRes.data);
      } catch (err) {
        alert("Access denied or session expired.");
        navigate("/login");
      }
    };

    fetchAll();
  }, [navigate]);

  return (
    <>
      <div className="admincontainer">
        <h2>Admin Dashboard</h2>

        <h3>Registered Users</h3>
        {Array.isArray(users) && users.length > 0 ? (
          users.map((u, i) => (
            <p key={i}>
              {u.name} ({u.email}) - Role: {u.role}
            </p>
          ))
        ) : (
          <p>No users found or still loading...</p>
        )}

        <h3>Food Donations</h3>
        {Array.isArray(donations) && donations.length > 0 ? (
          donations.map((d, i) => (
            <p key={i}>
              {d.foodType}, Qty: {d.quantity}, Location: {d.location}, Status: {d.status}
            </p>
          ))
        ) : (
          <p>No donations found or still loading...</p>
        )}

        <h3>Volunteers</h3>
        {Array.isArray(volunteers) && volunteers.length > 0 ? (
          volunteers.map((v, i) => (
            <p key={i}>
              {v.name}, {v.city} - {v.phone}
            </p>
          ))
        ) : (
          <p>No volunteers found or still loading...</p>
        )}
      </div>
    </>
  );
}

export default AdminDashboard;
