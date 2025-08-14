import React from 'react'
export function Progress({ value=0, className='' }){ return <div className={'progress ' + className}><span style={{width: `${Math.max(0, Math.min(100, value))}%`}}/></div> }
