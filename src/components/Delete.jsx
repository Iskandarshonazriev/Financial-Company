function Delete({ userId, users, setUsers }) {

  function handleDelete(id) {
    const filtered = users.filter((user) => user.id !== id)

    setUsers(filtered)
  }

  return (
    <button
      onClick={() => handleDelete(userId)}
      className='border px-[10px] py-[5px] rounded-[5px] cursor-pointer bg-red-500 text-white'
    >
      Delete
    </button>
  )
}

export default Delete