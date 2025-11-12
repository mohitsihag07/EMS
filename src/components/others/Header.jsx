import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = ({ props }) => {
  const [username, setUsername] = useState('User');

  // useEffect(() => {
  //   // Try to get the logged-in user from localStorage
  //   const storedUser = localStorage.getItem('loggedInUser');

  //   if (storedUser) {
  //     try {
  //       const parsedUser = JSON.parse(storedUser);
  //       if (parsedUser && parsedUser.name) {
  //         setUsername(parsedUser.name);
  //       } else if (typeof storedUser === 'string' && storedUser.trim() !== '') {
  //         setUsername(storedUser);
  //       }
  //     } catch {
  //       // If it's not JSON, just use the string
  //       setUsername(storedUser);
  //     }
  //   }
  // }, []);

  const logout = () => {
    localStorage.removeItem('loggedInUser');
    props.changeUser('')

    // window.location.reload();
  };

  return (
    <div className="header">
      <h1 className="header-title">
        Hello 👋<br />
        <span className="header-name">username</span>
      </h1>
      <button onClick={logout} className="logout-btn">Log Out</button>
    </div>
  );
};

export default Header;
