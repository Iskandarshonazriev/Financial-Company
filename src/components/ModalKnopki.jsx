import React from 'react'
import Edit from "../components/Edit"
function ModalKnopki ({
  user,
  modalRef,
  handleInfoClick,
  handleEdit,
  users,
  setUsers,
  Delete,
  editUser
}){
  return (
  <div>
  <dialog
    ref={modalRef}
    className="
      absolute top-[120px] left-[50%] translate-x-[-50%]
      w-[220px]
      rounded-2xl
      border border-gray-200
      bg-white/95
      backdrop-blur-md
      shadow-2xl
      p-4
    "
  >
    {/* Header */}
    <div className="flex items-center justify-between mb-4 border-b pb-2">
      <h2 className="text-[18px] font-semibold text-gray-800">
        Actions
      </h2>

      <button
        onClick={() => modalRef.current.close()}
        className="
          w-[30px] h-[30px]
          rounded-full
          hover:bg-gray-100
          transition
          cursor-pointer
        "
      >
        ✕
      </button>
    </div>

    {/* Buttons */}
    <div className="flex flex-col gap-3">

      {/* INFO */}
      <button
        onClick={() => {
          handleInfoClick(user)
          modalRef.current.close()
        }}
        className="
          bg-blue-500
          hover:bg-blue-600
          text-white
          py-[10px]
          rounded-xl
          font-medium
          transition
          cursor-pointer
        "
      >
        Info
      </button>

      {/* EDIT */}
 <button
            onClick={() => {handleEdit(user); modalRef.current.close()}}
            className="bg-yellow-500 text-white px-[10px] py-[5px] rounded"
          >
            Edit
          </button>

      {/* DELETE */}
      <Delete
        userId={user.id}
        users={users}
        setUsers={setUsers}
        className="
          bg-red-500
          hover:bg-red-600
          text-white
          py-[10px]
          rounded-xl
          font-medium
          transition
          cursor-pointer
        "
      >
        Delete
      </Delete>

    </div>
  </dialog>

 {editUser && (
  <Edit
    editUser={editUser}
    users={users}
    setUsers={setUsers}
  />
)}
  

</div>
  )
}

export default ModalKnopki