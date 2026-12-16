import React from 'react'

export default function Button({children, variant="solid", onClick}) {
  const style = variant ==="outline"
    ? "border-background-login bg-white text-black"
    : "border-transparent bg-background-login text-white";
  
    return (
    <button
    type="button"
    onClick={onClick}
    className={`min-h-12 sm:min-h-14 rounded-lg border px-4 py-2 font-semibold ${style}`}>
        {children}
    </button>
  )
}
