import './App.css';
import { useState } from 'react';

export function NewButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative overflow-hidden rounded-xl bg-linear-to-r sfrom-[#8e2de2] to-[#4a00e0] text-stone-100 font-medium text-base tracking-wide cursor-pointer active:scale-95 transition-transform before:content-[''] before:absolute before:top-0 before:-left-[10%] before:w-[120%] before:h-full before:bg-stone-900 before:skew-x-[30deg] before:transition-transform before:duration-400 before:ease-[cubic-bezier(0.3,1,0.8,1)] hover:before:translate-x-full"
    >
      <span className="relative z-10 inline-flex items-center px-5 py-3">
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 mr-2"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z" />
        </svg>
        New
      </span>
    </button>
  );
}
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
      <div className="flex items-center gap-3">
        <HamButton onToggle={onToggle}/>
        <NewButton />
      </div>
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
