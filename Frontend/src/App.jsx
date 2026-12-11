import './App.css';
import { useState } from 'react';

export function HamButton({onToggle}){
  return <button onClick={onToggle} className="flex items-center justify-center bg-cyan-400 hover:bg-cyan-600 transition-all h-10 w-10 rounded-lg border border-blue-500 shadow-xl shadow-blue-500/40"><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 24 24">
<path d="M 2 5 L 2 7 L 22 7 L 22 5 L 2 5 z M 2 11 L 2 13 L 22 13 L 22 11 L 2 11 z M 2 17 L 2 19 L 22 19 L 22 17 L 2 17 z"></path>
</svg>
</button>
}
export function HamBarger({isOpen}){
  if (!isOpen) return null; 
  return <aside className="fixed flex left-0 top-16 w-60 bottom-0 z-67 flex-col gap-1 pt-1 pb-1 pr-0 overflow-auto shadow-lg bg-blue-600"></aside>
}
export function Header({onToggle}){
  return(
    <header className="fixed top-0 left-0 right-0 w-screen h-16 bg-cyan-100 border-b border-cyan-200 px-6 flex items-center justify-between z-69 shadow-sm">
      <HamButton onToggle={onToggle}/>
      <div>Journal This</div>
    </header>);
}
export default function Main(){
  const[isOpen, setOpen]=useState(false);
  function HamburgerLink() {
    setOpen(!isOpen);
  }
  return(
    <div>
      <Header onToggle={HamburgerLink}/>
      <HamBarger isOpen={isOpen}/>
    </div>
    
  )
}
