"use client";

function UserTable({ users }) {
  const keys = Object.keys(users[0]).slice(1, 5);

  return (
    <table className="user-table w-full min-w-[960px] overflow-x-auto">
      <thead>
        <tr>
          <th>رقم</th>
          {Object.values(users[0])
            .slice(1, 5)
            .map((key, index) => (
              <th key={index}>{key}</th>
            ))}
          <th>تفاصيل</th>
        </tr>
      </thead>
      <tbody>
        {users.slice(1).map((user, index) => (
          <tr key={user.id}>
            <th scope="row">{index + 1}</th>
            <td>{user[keys[0]]}</td>
            <td>{user[keys[1]]}</td>
            <td>{user[keys[2]]}</td>
            <td>{user[keys[3]]}</td>
            <td>
              <button className="bg-primary-400 hover:bg-primary-500 text-white py-1 px-2 rounded-lg cursor-pointer">
                المزيد
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;
