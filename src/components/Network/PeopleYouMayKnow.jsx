import React, { useEffect, useState } from "react";
import axios from "axios";

export default function PeopleYouMayKnow() {
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    loadSuggestions();
  }, []);

  const loadSuggestions = async () => {
    try {
      const token = localStorage.getItem("access");
      const response = await axios.get(
        "http://127.0.0.1:8000/api/recommend/people-you-may-know/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuggestions(response.data.results || []);
    } catch (error) {
      console.error("Error loading PYMK:", error);
    }
  };

  const sendConnectionRequest = async (toUser) => {
    try {
      const token = localStorage.getItem("access");
      await axios.post(
        "http://127.0.0.1:8000/api/connections/send-request/",
        { to_user: toUser },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Connection request sent!");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="pymk-container">
      <h2>People You May Know</h2>

      {suggestions.length === 0 && <p>No suggestions available.</p>}

      {suggestions.map((user) => (
        <div key={user.user_id} className="pymk-card">
          <img
            src={`https://api.multiavatar.com/${user.user_id}.png`}
            alt="avatar"
            className="pymk-avatar"
          />

          <div className="pymk-info">
            <h4>{user.name}</h4>
            <p>{user.headline}</p>
            <small>{user.location}</small>

            <button
              className="pymk-btn"
              onClick={() => sendConnectionRequest(user.user_id)}
            >
              Connect
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
