import React from 'react'
import Login from './Login'

export default function Page() {
  return (
    <div className="bg-background-login min-h-dvh w-full flex items-center flex-col">
      <h1 className="text-white text-6xl font-bold pt-40">Lorem Ipsum</h1>

      <div className="mt-auto pb-[18dvh]">
        <Login />
      </div>
    </div>
  )
}
