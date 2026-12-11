import './App.css';
import { useState } from 'react';

export function HamButton({onToggle}){
  return <button onClick={onToggle} className="flex items-center justify-center bg-amber-500 hover:bg-amber-700 transition-all h-10 w-10 rounded-lg shadow-sm shadow-gray-500"><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 24 24">
<path d="M 2 5 L 2 7 L 22 7 L 22 5 L 2 5 z M 2 11 L 2 13 L 22 13 L 22 11 L 2 11 z M 2 17 L 2 19 L 22 19 L 22 17 L 2 17 z"></path>
</svg>
</button>
}
export function HamBarger({isOpen}){
  return <aside className={`fixed ${isOpen?"translate-x-0":"-translate-x-full"} transition duration-150 flex left-0 top-16 w-60 bottom-0 z-67 flex-col gap-1 pt-1 pb-1 pr-0 overflow-auto shadow-lg bg-stone-800`}></aside>
}
export function Header({onToggle}){
  return(
    <header className="fixed top-0 left-0 right-0 w-screen h-16 bg-stone-900 border-b border-stone-800 px-6 flex items-center justify-between z-69 shadow-sm">
      <HamButton onToggle={onToggle}/>
      <div className="text-gray-100 font-array text-6xl">Journal This</div>
    </header>);
}
export default function Main(){
  const[isOpen, setOpen]=useState(false);
  function HamburgerLink() {
    setOpen(!isOpen);
  }
  return(
    <div className="min-h-screen bg-stone-950">
      <Header onToggle={HamburgerLink}/>
      <HamBarger isOpen={isOpen}/>
    </div>
    
  )
}
