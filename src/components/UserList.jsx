import React from 'react';
import { useSelector } from 'react-redux';
import UserProfile from './UserProfile';

const UserList = React.memo(() => {
  const users = useSelector(state => state.users);

  return (
    <div>
      <h2>Список користувачів</h2>
      {users.map(user => (
        <UserProfile key={user.id} user={user} />
      ))}
    </div>
  );
});

export default UserList;
