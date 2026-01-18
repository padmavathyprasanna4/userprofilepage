import React, { useState, useEffect } from 'react';
import './UserProfile.css';

const UserProfile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Fetch user data from an API (e.g., JSONPlaceholder or your backend)
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then(response => response.json())
      .then(data => setUser(data));
  }, []);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="user-profile">
      <div className="profile-header">
        <img 
          src={`https://i.pravatar.cc/150?img=${user.id}`} // Example user image from pravatar
          alt={user.name} 
          className="profile-picture" 
        />
        <h2>{user.name}</h2>
        <p className="username">@{user.username}</p>
      </div>
      <div className="profile-body">
        <p className="bio">{user.company.catchPhrase}</p>
        <p className="email">Email: {user.email}</p>
      </div>
    </div>
  );
};

export default UserProfile;
