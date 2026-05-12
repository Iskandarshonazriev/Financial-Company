import React from "react";

function SelectStatus({ users, setFilteredUsers }) {

  function handleStatus(status) {

    if (status === "") {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter((user) => {
      return user.status === status;
    });

    setFilteredUsers(filtered);
  }

  return (
    <select
      onChange={(e) => handleStatus(e.target.value)}
      className="border px-[10px] py-[5px] rounded-[5px]"
    >
      <option value="">Select Status</option>

      <option value="Active">
        Active
      </option>

      <option value="Inactive">
        Inactive
      </option>
    </select>
  );
}

export default SelectStatus;