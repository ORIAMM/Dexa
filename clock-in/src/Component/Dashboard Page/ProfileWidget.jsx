import React from 'react'
import defaulAvatar from '../../assets/DefaultAvatar.png'

// masih place holder, nanti diganti sama data dari backend
export default function ProfileWidget({name = "nama", photoUrl}) {
  return (
    <div className="bg-background-login rounded-lg shadow-md px-7 w-full h-30 flex items-center gap-7">
        <img 
        src={photoUrl || defaulAvatar}
        alt="Profile"
        className="size-14 shrink-0 rounded object-contain">
        </img>
        <div className= "flex flex-col text-left">
            <span className="text-2xl font-bold leading-tight text-white">
                Employee
            </span>
            <span className="text-2sm font-medium leading-tight text-white">
                {name}
            </span>
        </div>
    </div>
  )
}
