import React from 'react';
import { useSelector } from 'react-redux';

const UserProfile = React.memo(({ user }) => {
  const theme = useSelector(state => state.theme);

  const styles = {
    background: theme === 'dark' ? '#333' : '#eee',
    color: theme === 'dark' ? '#fff' : '#000',
    padding: '10px',
    margin: '5px',
    borderRadius: '5px',
  };

  return (
    <div style={styles}>
      <p>{user.name}</p>
    </div>
  );
});

export default UserProfile;
