import React, { useState } from "react";

function Edit({ editUser, setUsers, users }) {
  const [name, setName] = useState(editUser.name);
  const [job, setJob] = useState(editUser.job);

  function handleSave() {
    const newUser = users.map((user) => {
      if (user.id === editUser.id) {
        return {
          ...user,
          name: name,
          job: job,
        };
      }

      return user;
    });

    setUsers(newUser);
  }

  return (
    <dialog id="editModal" className="p-[20px] rounded-[10px]">
      <div className="flex flex-col gap-[10px]">
        <input
          type="text"
          placeholder="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-[5px]"
        />

        <input
          type="text"
          placeholder="job"
          value={job}
          onChange={(e) => setJob(e.target.value)}
          className="border p-[5px]"
        />

        <button
          onClick={handleSave}
          className="bg-blue-500 text-white p-[5px] rounded"
        >
          Save
        </button>
      </div>
    </dialog>
  );
}

export default Edit;