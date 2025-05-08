"use client";

import UserTableRaw from "./UserTableRaw";

function UserTable({ users }) {
  // const keys = Object.keys(users[0]).slice(1, 5);

  return (
    <table className="user-table w-full min-w-[960px] overflow-x-auto">
      <thead>
        <tr>
          <th>رقم</th>
          {/* {Object.values(users[0])
            .slice(1, 5)
            .map((key, index) => (
              <th key={index}>{key}</th>
            ))} */}
          <th>{users[0].name}</th>
          <th>{users[0].companyName}</th>
          <th>{users[0].phone}</th>
          <th>{users[0].dateJoined}</th>
          <th>تفاصيل</th>
        </tr>
      </thead>
      <tbody>
        {users.slice(1).map((user, index) => (
          <UserTableRaw
            key={user.id}
            user={user}
            index={index}
            // keys={keys}
            labels={users[0]}
          />
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;
