import React from 'react'
export function Tooltip({label, children}){
  const [show,setShow] = React.useState(false)
  return <span className="relative inline-flex" onMouseEnter={()=>setShow(true)} onMouseLeave={()=>setShow(false)}>
    {children}
    {show && <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap">{label}</span>}
  </span>
}
