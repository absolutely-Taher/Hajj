"use client";

import UserListItem from "./UserListItem";

function UserList({ users }) {
  return (
    <ul className="flex flex-col gap-6">
      {users.map((user) => (
        <UserListItem key={user._id} user={user} />
      ))}
    </ul>
  );
}

export default UserList;
