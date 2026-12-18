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
      className={`cursor-pointer rounded-md bg-amber-500 hover:bg-amber-400 px-5 py-2.5 text-sm font-bold tracking-wide text-stone-950 shadow-[0_5px_0_0_#b45309] transition-all duration-100 ease-in-out active:translate-y-1.25 active:shadow-none ${className}`}
    >
      Save
    </button>
  );
}
export function Write({Toggle,OnClose}){
  //Formatting Buttons and Extras Buttons(Extras using only Base and Idle)
  const ButtBase    = "inline-flex size-8 items-center justify-center rounded-md border font-mono text-base shadow-md shadow-black/70 transition-all duration-100 cursor-pointer  active:translate-y-0.5 active:shadow-none active:inset-shadow-sm active:inset-shadow-black/80";
  const ButtActive  = "bg-amber-500/15 text-amber-400 border-amber-500/40 border-t-amber-400/60 hover:bg-amber-500/20";
  const ButtIdle    = "bg-stone-900 text-stone-400 border-stone-800 border-t-stone-700 hover:bg-stone-800 hover:text-stone-100";
  const getSlideClass = (i) => {
    const base= "col-start-1 row-start-1 w-full p-1 text-stone-200 transition-all duration-200 ease-out";
    if(i===tabIndex)return`${base} translate-x-0 opacity-100`;
    if(i<tabIndex)return`${base} -translate-x-full h-0 overflow-hidden opacity-0 pointer-events-none`;
    return`${base} translate-x-full h-0 overflow-hidden opacity-0 pointer-events-none`;
  };
  const [Format, setformat]=useState({
      bold:false,
      italic:false,
      underline: false,
      camera: false,
      time: false,
      voice: false,
      music: false,
      doodle: false,
      dropup: true,
    });
    const tabs=["camera","time","voice","music","doodle"];
    const [tabIndex,setTab]= useState(0);
    function FormatKey(key){
      const isExtra = key !== "bold" && key !== "italic" && key !== "underline" && key;
      const cp={
        bold:Format.bold,
        italic:Format.italic,
        underline:Format.underline,
        camera: Format.camera,
        time: Format.time,
        voice: Format.voice,
        music: Format.music,
        doodle: Format.doodle,
        dropup: Format.dropup,
      }
      if (key === "dropup") {
        cp.camera = false;
        cp.voice = false;
        cp.time = false;
        cp.music = false;
        cp.doodle = false;
        cp.dropup = true;
        setformat(cp);
        return;
      }
      cp[key]=!cp[key];
      if(cp[key] && isExtra)
      {
        cp["camera"]=false,
        cp["voice"]=false,
        cp["time"]=false,
        cp["music"]=false,
        cp["doodle"]=false,
        cp[key]=true,
        cp["dropup"]=false,
        setTab(tabs.indexOf(key))
      }
      else if(isExtra && !cp[key]){
        cp["dropup"]=true
      }
      setformat(cp);
    }
  return(
    <div onClick={()=>{if(!Format.dropup) FormatKey("dropup");}} className={`fixed ${Toggle?"opacity-100 pointer-events-auto":"opacity-0 pointer-events-none"} duration-150 h-screen w-screen bg-black/70 z-420 backdrop-blur-[2px]`}>
      <div className={`fixed ${Toggle?"scale-100":"scale-90"} overflow-hidden duration-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6/7 w-6/7 flex-row object-center bg-stone-950 rounded-lg z-421 border-stone-700 border shadow-mist-800 shadow`}>
        <div className="header fixed bg-stone-900 w-full h-1/11 rounded-t-lg flex items-center justify-between">
          <div className="p-2 font-array-wide text-3xl text-slate-200">Create New Journal Entry</div>
          <CloseButton onClick={OnClose} className="h-full! w-auto! aspect-square" />
        </div>
        <div onClick={(e) => e.stopPropagation()} className={`dropup-box-for-extras-button bottom-[calc(100%/12)] ${Format.dropup? "translate-y-full duration-200":"translate-0 delay-100 duration-250"} bg-stone-900 fixed w-46 left-30.5 pb-6 border border-b-0 border-stone-800 flex flex-col justify-center rounded-t-md overflow-hidden`}>
          <div className="grid overflow-hidden">
            <div className={getSlideClass(0)}>
              <div>
                <button
                  type="button"
                  className={`${ButtBase} flex w-full justify-between border-stone-700`}
                >
                  From Camera
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
                  </svg>
                </button>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  className={`${ButtBase} flex w-full justify-between border-stone-700`}
                >
                  From File
                </button>
              </div>
            </div>
            <div className={`${getSlideClass(1)}`}>
              <div className="font-array text-5xl pl-2.5">
                2:40 PM
              </div>
              <div className="grid grid-cols-2 gap-1.5 w-full mt-2">
                <button className={`${ButtBase} flex w-full border-stone-700`}>
                  +1hr
                </button>
                <button className={`${ButtBase} flex w-full border-stone-700`}>
                  -1hr
                </button>
                <button className={`${ButtBase} flex w-full border-stone-700`}>
                  +1min
                </button>
                <button className={`${ButtBase} flex w-full border-stone-700`}>
                  -1min
                </button>
              </div>
            </div>
            <div className={getSlideClass(2)}>
              <div>Not now</div>
              <div>Not now</div>
              <div>Not now</div>
            </div>
            <div className={getSlideClass(3)}>
              <div>Not now</div>
              <div>Not now</div>
              <div>Not now</div>
            </div>
            <div className={getSlideClass(4)}>
              <div>Hello there</div>
              <div>
                <button className={`${ButtBase} `}>

                </button>
              </div>
            </div>
          </div>
        </div>
        <div onClick={(e) => e.stopPropagation()} className={`indicator-bar-for-dropup bg-stone-950 h-6 ${Format.dropup? "translate-y-full delay-100 duration-250":"translate-0 duration-200"} text-stone-200 flex items-center justify-center rounded-t-md gap-1 border border-b-0 border-stone-800 bottom-[calc(100%/12)] fixed w-46 left-30.5`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 12"
              fill="currentColor"
              className={`w-8 h-3 transition-colors duration-100 ${
              Format.camera? "text-amber-400" : "text-stone-800"}`}>
                <rect width="32" height="12" rx="2" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 12"
              fill="currentColor"
              className={`w-8 h-3 transition-colors duration-100 ${
              Format.time ? "text-amber-400" : "text-stone-800"}`}>
                <rect width="32" height="12" rx="2" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 12"
              fill="currentColor"
              className={`w-8 h-3 transition-colors duration-100 ${
              Format.voice ? "text-amber-400" : "text-stone-800"}`}>
                <rect width="32" height="12" rx="2" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 12"
              fill="currentColor"
              className={`w-8 h-3 transition-colors duration-100 ${
              Format.music ? "text-amber-400" : "text-stone-800"}`}>
                <rect width="32" height="12" rx="2" />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 12"
              fill="currentColor"
              className={`w-8 h-3 transition-colors duration-100 ${
              Format.doodle ? "text-amber-400" : "text-stone-800"}`}>
                <rect width="32" height="12" rx="2" />
            </svg>
          </div>
        <div className="footer fixed w-full h-1/12 bg-stone-900 bottom-0 rounded-b-md flex items-center justify-between object-center">
          <div className="buttons-div flex justify-center items-center">
            <div className="style-buttons flex items-center gap-1 rounded-lg bg-stone-950 p-1 border border-stone-800 ml-1">
              <button
                type="button"
                title="Bold"
                aria-label="Bold"
                onClick={() => FormatKey("bold")}
                className={`${ButtBase} font-bold ${Format.bold ? ButtActive : ButtIdle}`}>
                B
              </button>
              <button
                type="button"
                title="Italics"
                aria-label="Italics"
                onClick={() => FormatKey("italic")}
                className={`${ButtBase} italic ${Format.italic ? ButtActive : ButtIdle}`}>
                I
              </button>
              <button
                type="button"
                title="Underline"
                aria-label="Underline"
                onClick={() => FormatKey("underline")}
                className={`${ButtBase} underline underline-offset-2 ${Format.underline ? ButtActive : ButtIdle}`}>
                U
              </button>
            </div>
            <div onClick={(e) => e.stopPropagation()} className="extras-button flex items-center gap-1 rounded-lg bg-stone-950 p-1 border border-stone-800 ml-1">
              <button
                type="button"
                title="Add Photo/Video"
                aria-label="Add Photo/Video"
                onClick= {()=> FormatKey("camera")}
                className={`${ButtBase} font-bold ${ButtIdle}`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
                </svg>
              </button>
              <button
                type="button"
                title="Add Timestamp"
                aria-label="Add Timestamp"
                onClick= {()=> FormatKey("time")}
                className={`${ButtBase} font-bold ${ButtIdle}`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </button>
              <button
                type="button"
                title="Add voicenote"
                aria-label="Add voicenote"
                onClick= {()=> FormatKey("voice")}
                className={`${ButtBase} font-bold ${ButtIdle}`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
                </svg>
              </button>
              <button
                type="button"
                title="Add music"
                aria-label="Add music"
                onClick= {()=> FormatKey("music")}
                className={`${ButtBase} font-bold ${ButtIdle}`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m9 9 10.5-3m0 6.553v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66a2.25 2.25 0 0 0 1.632-2.163Zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 0 1-.99-3.467l2.31-.66A2.25 2.25 0 0 0 9 15.553Z" />
                </svg>
              </button>
              <button
                type="button"
                title="Add a doodle"
                aria-label="Add a doodle"
                onClick= {()=> FormatKey("doodle")}
                className={`${ButtBase} font-bold ${ButtIdle}`}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
                </svg>
              </button>
            </div>
          </div>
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
