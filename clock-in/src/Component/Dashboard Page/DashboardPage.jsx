import React from 'react'
import ProfileWidget from './ProfileWidget'
import Button from './Button'
import History from './History'

function handleCheckIn() {
  console.log("Check in diklik");
}

function handleCheckOut() {
  console.log("Check out diklik");
}

export default function DashboardPage() {
  return (
    <div className="bg-background min-h-dvh w-full flex items-center flex-col">
      <div className="self-start">
        <h1 className="text-black! text-4xl! font-bold! pt-2! text-left pl-6">
          Dashboard
        </h1>
      </div>

      <div className="w-full px-6">
        <ProfileWidget />
      </div>

      <div className="grid w-full grid-cols-2 gap-12 pt-9 px-6">
        <Button onClick={handleCheckIn}>Check In</Button>
        <Button variant="outline" onClick={handleCheckOut}>Check Out</Button>
      </div>

      <div className="w-full mt-auto">
      <History />
      </div>

    </div>
  )
}

