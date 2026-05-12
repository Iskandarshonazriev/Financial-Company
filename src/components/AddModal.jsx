import React from "react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog"

import { Button } from "./ui/button"
import { Input } from "./ui/input"

const AddModal = ({
  handleAdd,
  name,
  setName,
  img,
  setImg,
  visa,
  setVisa,
  price,
  setPrice,
  date,
  setDate,
  status,
  setStatus,
}) => {
    
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-black text-white hover:bg-gray-800">
          + Add User
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[700px] rounded-2xl">

        {/* HEADER */}
        <DialogHeader>
          <DialogTitle className="text-[28px] font-bold">
            Add New Card
          </DialogTitle>
        </DialogHeader>

        {/* FORM */}
        <div className="grid grid-cols-2 gap-[20px] mt-[20px]">

          {/* NAME */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[15px] font-medium">
              Name
            </label>

          <Input
  type="text"
  placeholder="Enter name"
  className="h-[45px]"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

          </div>

          {/* CARD */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[15px] font-medium">
              Card
            </label>

           <Input
  type="text"
  placeholder="**** **** **** 4444"
  className="h-[45px]"
  value={visa}
  onChange={(e) => setVisa(e.target.value)}
/>
          </div>

          {/* ASSIGNED */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[15px] font-medium">
              Assigned to
            </label>

            <Input
              type="text"
              placeholder="Assigned person"
              className="h-[45px]"
            />
          </div>

          {/* LAST TRANSACTION */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[15px] font-medium">
              Last Transaction
            </label>

            <Input
              type="date"
              className="h-[45px]"
            />
          </div>

          {/* STATUS */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[15px] font-medium">
              Status
            </label>

            <select className="border rounded-md h-[45px] px-[10px]">
              <option value="">
                Select Status
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>
            </select>
          </div>

          {/* TOTAL */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[15px] font-medium">
              Total Used
            </label>

            <Input
              type="number"
              placeholder="$ 0"
              className="h-[45px]"
            />
          </div>

          {/* IMAGE */}
          <div className="flex flex-col gap-[8px] col-span-2">
            <label className="text-[15px] font-medium">
              Image URL
            </label>

            <Input
              type="text"
              placeholder="https://image-url.com"
              className="h-[45px]"
            />
          </div>

        </div>

        {/* FOOTER */}
        <DialogFooter className="mt-[30px]">

          <DialogClose asChild>
            <Button
              variant="outline"
              className="w-[120px]"
            >
              Cancel
            </Button>
          </DialogClose>

          <Button className="w-[120px] bg-black hover:bg-gray-800">
            Save
          </Button>

        </DialogFooter>

      </DialogContent>
    </Dialog>
  )
}

export default AddModal