import React from 'react'
export function Tabs({ value, onValueChange, children, className='' }){
  const ctx = React.useMemo(()=>({value, onValueChange}),[value,onValueChange])
  return <div className={className}><TabsContext.Provider value={ctx}>{children}</TabsContext.Provider></div>
}
const TabsContext = React.createContext({value:'', onValueChange:()=>{}})
export function TabsList({ children, className='' }){ return <div className={'tablist ' + className}>{children}</div> }
export function TabsTrigger({ value, children }){
  const {value:active, onValueChange} = React.useContext(TabsContext)
  const cls = 'tab ' + (active===value ? 'active' : '')
  return <button className={cls} onClick={()=>onValueChange(value)}>{children}</button>
}
export function TabsContent({ value, children, className='' }){
  const {value:active} = React.useContext(TabsContext)
  if(active!==value) return null
  return <div className={className}>{children}</div>
}
