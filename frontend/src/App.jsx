import './App.css';
import { useState } from 'react';
export function HamButton({ isOpen, onToggle }) {
  return (
    /* Design from Uiverse.io by Shubh0408 */
    <label className="w-9 h-10 cursor-pointer flex flex-col items-center justify-center">
      <input
        className="hidden peer"
        type="checkbox"
        checked={isOpen}
        onChange={onToggle}
      />
      <div className="w-[50%] h-0.5 bg-stone-100 rounded-sm transition-all duration-300 origin-left translate-y-[0.45rem] peer-checked:-rotate-45"></div>
      <div className="w-[50%] h-0.5 bg-stone-100 rounded-md transition-all duration-300 origin-center peer-checked:hidden"></div>
      <div className="w-[50%] h-0.5 bg-stone-100 rounded-md transition-all duration-300 origin-left translate-y-[-0.45rem] peer-checked:rotate-45"></div>
    </label>
  );
}
export function HamBarger({isOpen}){
  return <aside className={`fixed ${isOpen?"translate-x-0":"-translate-x-full"} transition duration-150 flex left-0 top-16 w-60 bottom-0 z-67 flex-col gap-1 pt-1 pb-1 pr-0 overflow-auto shadow-lg bg-stone-800`}></aside>
}
export function Header({onToggle, newClick, isOpen}){
  return(
    <header className="fixed top-0 left-0 right-0 w-screen h-16 bg-stone-900 border-b border-stone-800 px-6 flex items-center justify-between z-69 shadow-sm">
      <div className="flex items-center gap-3">
        <HamButton onToggle={onToggle} isOpen={isOpen}/>
        <NewButton onClick={newClick}/>
      </div>
      <div className="text-gray-100 font-array text-5xl leading-none tracking-tight">Journal This</div>
    </header>);
}
export function NewButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative overflow-hidden rounded-xl bg-linear-to-r from-[#8e2de2] to-[#4a00e0] text-stone-100 font-medium text-base tracking-wide cursor-pointer active:scale-95 transition-transform before:content-[''] before:absolute before:top-0 before:left-[-10%] before:w-[120%] before:h-full before:bg-stone-900 before:skew-x-30 before:transition-transform before:duration-400 before:ease-[cubic-bezier(0.3,1,0.8,1)] hover:before:translate-x-full"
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
export function Footer(){
  return(
    <footer className="fixed bottom-0 left-0 right-0 w-screen h-12 bg-stone-900 border-b border-stone-800 px-6 flex items-center justify-end z-66 shadow-sm">
      <div className="text-xs text-stone-500">Made with ♥ by Indian5000</div>
    </footer>
  )
}
export function CloseButton({ onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Close"
      className={`group relative w-10 h-10 rounded-md hover:bg-red-600 active:bg-red-800 transition-colors duration-300 cursor-pointer ${className}`}
    >
      <span className="absolute top-1/2 left-1/2 w-5 h-[1.5px] bg-stone-100 -translate-x-1/2 -translate-y-1/2 rotate-45" />
      <span className="absolute top-1/2 left-1/2 w-5 h-[1.5px] bg-stone-100 -translate-x-1/2 -translate-y-1/2 -rotate-45" />

      <div className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded bg-stone-950 border border-stone-800 text-stone-100 text-xs whitespace-nowrap opacity-0 transition-opacity duration-200 delay-200 group-hover:opacity-100">
        Close
      </div>
    </button>
  );
}
// Adapted from Uiverse.io
export function SaveButton({ onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer rounded-md bg-amber-500 hover:bg-amber-400 px-5 py-2.5 text-sm font-bold tracking-wide text-stone-950 shadow-[0_5px_0_0_#b45309] transition-all duration-100 ease-in-out active:translate-y-[5px] active:shadow-none ${className}`}
    >
      Save
    </button>
  );
}
export function Write({Toggle,OnClose}){
  return(
    <div className={`fixed ${Toggle?"opacity-100 pointer-events-auto":"opacity-0 pointer-events-none"} duration-150 h-screen w-screen bg-black/70 z-420 backdrop-blur-[2px]`}>
      <div className={`fixed ${Toggle?"scale-100":"scale-90"} duration-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6/7 w-6/7 flex-row object-center bg-stone-950 rounded-lg z-421 border-stone-700 border shadow-mist-800 shadow`}>
        <div className="fixed bg-stone-900 w-full h-1/11 rounded-t-lg flex items-center justify-between">
          <div className="p-2 font-array-wide text-3xl text-slate-200">Create New Journal Entry</div>
          <CloseButton onClick={OnClose} className="h-full! w-auto! aspect-square" />
        </div>
        <div className="fixed w-full h-1/12 bg-stone-900 bottom-0 rounded-b-md flex items-center justify-end object-center">
          <SaveButton className="scale-90 mb-1"/>
        </div>
      </div>
    </div>
  )
}
export default function Main(){
  const[isOpen, setOpen]=useState(false);
  const[isWrite, setWrite]=useState(false);
  function HamburgerLink() {
    setOpen(!isOpen);
  }
  function NewLink(){
    setWrite(!isWrite);
  }
  return(
    <div className="min-h-screen bg-stone-950">
      <Header onToggle={HamburgerLink} newClick={NewLink} isOpen={isOpen}/>
      <HamBarger isOpen={isOpen}/>
      <Write Toggle={isWrite} OnClose={NewLink}/>
      <Footer/>
    </div>
    
  )
}
