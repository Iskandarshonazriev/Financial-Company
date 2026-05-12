function Info({ user, setSelectedUser }) {

  function handleCancel() {
    setSelectedUser(null)
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <section className="w-[400px] bg-white shadow-xl rounded-2xl p-6 border border-gray-200 relative">

        <button
          onClick={handleCancel}
          className="absolute top-[10px] right-[10px] text-[20px] cursor-pointer"
        >
          ✕
        </button>

        {/* Avatar + Name */}
        <div className="flex items-center gap-4 border-b pb-4">
          <img
            className="w-[90px] h-[90px] rounded-full object-cover border-4 border-blue-500"
            src={user.img}
            alt=""
          />

          <div>
            <h1 className="text-[24px] font-bold text-gray-800">
              {user.name}
            </h1>

            <p className="text-gray-500 text-[14px]">
              {user.email}
            </p>

            <span
              className={`inline-block mt-2 px-3 py-1 rounded-full text-white text-[13px]
              ${
                user.status === "Active"
                  ? "bg-green-500"
                  : "bg-red-500"
              }`}
            >
              {user.status}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="mt-5 space-y-3">

          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500">Figma</span>
            <span className="font-medium">{user.figma}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500">Position</span>
            <span className="font-medium">{user.namev}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500">Visa</span>
            <span className="font-medium">
              **** {user.visa.slice(-4)}
            </span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="text-gray-500">Price</span>
            <span className="font-medium text-green-600">
              ${user.price}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Date</span>
            <span className="font-medium">{user.date}</span>
          </div>

          <button
            onClick={handleCancel}
            className="bg-blue-500 text-white px-[10px] py-[5px] rounded-[5px]"
          >
            Cancel
          </button>

        </div>
      </section>
    </div>
  )
}

export default Info