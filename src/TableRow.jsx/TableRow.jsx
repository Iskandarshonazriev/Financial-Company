import React, {  useRef, useState } from 'react'
import { Button } from "@/components/ui/button"
import Search from "../components/search"
import Delete from "../components/Delete"
import Info from "../components/Info"
import ModalKnopki from '@/components/ModalKnopki'
import {

  DialogClose,

  DialogDescription,
  DialogFooter,
 
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import SelectStatus from '@/components/Select'
import AddModal from '@/components/AddModal'



function UserTable() {

 const modalRef = useRef();

  const [users, setUsers] = useState([
    {
      id: 1,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnTQ04WdzI8_nx_D7_gGQK5nyjsunQOHNm5g&s",
      figma:"figma",
      site: "figma.com",
      email: "iskandargmail.com",
      name: "Mansur",
      namev:"Visa",
      visa: "4444444444444444",
      price:2131,
      company: "Tcell",
      date: "2022-01-01",
      status: "Active"
    },

    {
      id: 2,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnTQ04WdzI8_nx_D7_gGQK5nyjsunQOHNm5g&s",
      figma:"figma",
      email: "iskandargmail.com",
      namev:"Visa",
      name: "Iskandar",
      visa: "4444444444444444",
      price:2131,
      company: "Tcell",
      date: "2022-01-01",
      status: "Active"
    },
      {
      id: 3,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnTQ04WdzI8_nx_D7_gGQK5nyjsunQOHNm5g&s",
      figma:"figma",
      namev:"Visa",
      email: "iskandargmail.com",
      name: "Iskandar",
      visa: "4444444444444444",
      price:2131,
      company: "Tcell",
      date: "2022-01-01",
      status: "Active"
    },
      {
      id: 4,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnTQ04WdzI8_nx_D7_gGQK5nyjsunQOHNm5g&s",
      figma:"figma",
      namev:"Visa",
      email: "iskandargmail.com",
      name: "Iskandar",
      visa: "4444444444444444",
      price:2131,
      company: "Tcell",
      date: "2022-01-01",
      status: "Inactive"
    },
      {
      id: 5,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnTQ04WdzI8_nx_D7_gGQK5nyjsunQOHNm5g&s",
      figma:"figma",
      email: "iskandargmail.com",
      namev:"Visa",
      name: "Iskandar",
      visa: "4444444444444444",
      price:2131,
      company: "Tcell",
      date: "2022-01-01",
      status: "Inactive"
    },
  ])
 const [search,setSearch] = useState("")
  const [selectedUser, setSelectedUser] = useState(null)
const [editUser, setEditUser] = useState(null)

  const [filteredUsers, setFilteredUsers] = useState(users);


function handleCancel() {
  setSelectedUser(null)
  setEditUser(null)
}


function handleEdit(user) {
  setEditUser(user)
}
function handleInfoClick(user) {
  setSelectedUser(user)
}
  function handleDelete(id) {
  const filtered = users.filter((user) => user.id !== id)
  setUsers(filtered)
}

const filteredUser = filteredUsers.filter((user)=>
  user.name.toLowerCase().includes(search.toLowerCase())
)

  return (
    <div className='max-w-[1400px] m-auto mt-[100px]'>
        <div >
  
<section className='flex items-center justify-between'>
 <Search search={search} setSearch={setSearch}/>
   <Dialog>
      <form>
     
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" name="name" defaultValue="Pedro Duarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">Username</Label>
              <Input id="username-1" name="username" defaultValue="@peduarte" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
<SelectStatus
  users={users}
  setFilteredUsers={setFilteredUsers}
/>
</section>


</div>
  
    <AddModal/>
      <Table>

        <TableCaption>
          A list of your recent invoices.
        </TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Card</TableHead>
            <TableHead>gmail</TableHead>
            <TableHead>Data</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Price</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filteredUser.map((user) => (
            <TableRow key={user.id}>

<TableCell className="font-medium">
  <section className='flex items-center gap-[10px]'>
    <img
      className='w-[50px] h-[50px] rounded-full'
      src={user.img}
      alt=""
    />

    <section>
      <p>{user.figma}</p>
      <p className='text-gray-400'>{user.site}</p>
    </section>
  </section>
</TableCell>
<TableCell className="font-medium">
  <section className='flex items-center gap-[10px]'>

    <section>
      <p>{user.namev}</p>
    <p className='text-[16px] text-gray-400'>
  {`**** **** **** ${user.visa.slice(-4)}`}
</p>
    </section>
  </section>
</TableCell>

              <TableCell className="font-medium">


    <section>
      <p>{user.name}</p>
    <p className='text-[16px] text-gray-400'>
  {user.email}
</p>

  </section>
</TableCell>

    <TableCell className="font-medium">


    <section>
      <p>{user.date}</p>
    <p className='text-[16px] text-gray-400'>
 
</p>

  </section>
</TableCell>
   <TableCell className="font-medium">


    <section>
     
    <p className= {`flex items-center gap-[10px] text-[16px] text-gray-400 ${user.status =="Active" ?"text-green-500":"text-red-500"}`}>
        
  {user.status }
</p>

  </section>
</TableCell>

              <TableCell className="text-right">
                {user.price}
              </TableCell>

<TableCell>
  <button
    onClick={() => modalRef.current.showModal()}
    className="flex flex-col gap-[4px] cursor-pointer"
  >
    <span className="w-[6px] h-[6px] bg-gray-700 rounded-full"></span>
    <span className="w-[6px] h-[6px] bg-gray-700 rounded-full"></span>
    <span className="w-[6px] h-[6px] bg-gray-700 rounded-full"></span>
  </button>

  {/* Modal */}
</TableCell>
 <ModalKnopki user={user} modalRef={modalRef} handleInfoClick={handleInfoClick} handleEdit={handleEdit} users={users} setUsers={setUsers} Delete={Delete}/>
            </TableRow>
          ))}
        </TableBody>

        <TableFooter>
          <TableRow>
            <TableCell colSpan={4}>
              Total Users: {users.length}
            </TableCell>
          </TableRow>
        </TableFooter>

      </Table>
      

  {
  selectedUser && (
    <section className="max-w-[400px] bg-white shadow-xl rounded-2xl p-6 mt-6 border border-gray-200">
      


      {/* Info */}
  <Info user={selectedUser} setSelectedUser={setSelectedUser}/>
 
    </section>
    
  )
}
    </div>
  )
}

export default UserTable