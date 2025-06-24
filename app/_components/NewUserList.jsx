"use client";

import NewUserListItem from "./NewUserListItem";

function NewUserList({ users }) {
  return (
    <section
      aria-label="قائمة المستخدمين الجدد"
      className="flex flex-col gap-8 mt-6"
    >
      {users.map((user) => (
        <NewUserListItem key={user._id} user={user} />
      ))}
    </section>
  );
}

export default NewUserList;
