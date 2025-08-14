import React from 'react'
export function Card({ children, className='' }){ return <div className={'card ' + className}>{children}</div> }
export function CardHeader({ children, className='' }){ return <div className={'p-4 sm:p-5 border-b ' + className}>{children}</div> }
export function CardTitle({ children, className='' }){ return <div className={'text-lg font-semibold ' + className}>{children}</div> }
export function CardContent({ children, className='' }){ return <div className={'p-4 sm:p-5 space-y-3 ' + className}>{children}</div> }
