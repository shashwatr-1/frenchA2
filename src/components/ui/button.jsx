import React from 'react'
export function Button({ children, className='', variant='default', ...props }){
  const cls = 'btn ' + (variant==='primary' ? 'btn-primary ' : '') + className
  return <button className={cls} {...props}>{children}</button>
}
