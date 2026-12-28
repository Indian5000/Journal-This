import './App.css';
import { useState, useRef } from 'react'; 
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
  //time reset button logic
  function resetTime() {
    const now = new Date();
    setHour(now.getHours());
    setMin(now.getMinutes());
  }
  const [entryText, setEntryText] = useState("");
  //time logic for timestamp card
    const [mins,setMin]= useState(()=> new Date().getMinutes())
    const [hours,setHour]= useState(()=> new Date().getHours())
    let holdFlagHour= useRef(false);
    let holdFlagMin= useRef(false);
    function sleep(ms) {
      return new Promise(function (resolve) {
        setTimeout(resolve, ms);
      });
    }
    async function Hour(type){
      if(type!="up"){
        const id = Date.now();
        holdFlagHour.current=id;
        (type=="add")?addHour():subHour();
        await sleep(400);
        while(holdFlagHour.current===id){
          (type=="add")?addHour():subHour();
          await sleep(80);
        }
      }else{
        holdFlagHour.current=false;
      }
    }
    async function Min(type){
      if(type!="up"){
        const id = Date.now();
        holdFlagMin.current=id;
        (type=="add")?addMin():subMin();
        await sleep(400);
        while(holdFlagMin.current===id){
          (type=="add")?addMin():subMin();
          await sleep(80);
        }
      }else{
        holdFlagMin.current=false;
      }
    }
    function subHour() {
      setHour((h) => {
        if (h === 0) {
          return 23;
        } else {
          return h - 1;
        }
      });
    }
    function addHour() {
      setHour((h) => {
        if (h === 23) {
          return 0;
        } else {
          return h + 1;
        }
      });
    }
    function subMin() {
      setMin((h) => {
        if (h === 0) {
          return 23;
        } else {
          return h - 1;
        }
      });
    }
    function addMin() {
      setMin((h) => {
        if (h === 59) {
          return 0;
        } else {
          return h + 1;
        }
      });
    }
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
    //logic for button and menu states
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
        <div className="header fixed bg-stone-900 w-full h-1/11 rounded-t-lg flex items-center justify-between border-b border-stone-700">
          <div className="p-2 font-array-wide text-3xl text-slate-200">Create New Journal Entry</div>
          <CloseButton onClick={OnClose} className="h-full! w-auto! aspect-square" />
        </div>
        <div className="absolute top-[calc(100%/11)] bottom-[calc(100%/120)] left-0 right-0 flex">
          <div className="left bar bg-stone-900 w-1/12 h-full border-r border-stone-800">
            { }
          </div>
          { }
          <textarea value={entryText} onChange={(e) => setEntryText(e.target.value)} className="flex-1 h-full bg-transparent text-stone-200 placeholder:text-stone-600 p-6 text-base leading-relaxed resize-none outline-none overflow-y-auto">
          </textarea>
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
              <div className="font-array text-5xl text-center w-full">
                {(hours<10)?"0"+hours:hours}:{(mins<10)?"0"+mins:mins}
              </div>
              <div className="grid grid-cols-2 gap-1.5 w-full mt-2">
                <button className={`${ButtBase} flex w-full border-stone-700`} onPointerDown={()=> Hour("add")} onPointerUp={()=> Hour("up")} onPointerLeave={() => Hour("up")} onPointerCancel={() => Hour("up")}>
                  +1hr
                </button>
                <button className={`${ButtBase} flex w-full border-stone-700`} onPointerDown={()=> Min("add")} onPointerUp={()=> Min("up")} onPointerLeave={() => Min("up")} onPointerCancel={() => Min("up")}>
                  +1min
                </button>
                <button className={`${ButtBase} flex w-full border-stone-700` } onPointerDown={()=> Hour("sub")} onPointerUp={()=> Hour("up")} onPointerLeave={() => Hour("up")} onPointerCancel={() => Hour("up")}>
                  -1hr
                </button>
                <button className={`${ButtBase} flex w-full border-stone-700`} onPointerDown={()=> Min("sub")} onPointerUp={()=> Min("up")} onPointerLeave={() => Min("up")} onPointerCancel={() => Min("up")}>
                  -1min
                </button>
              </div>
              <div className="flex items-center gap-1 pt-1">
                <button className={`${ButtBase} border-amber-600 bg-amber-400 text-stone-950 text-center flex-1 text-4xl font-semibold`}>
                  Add
                </button>
                <button className={`${ButtBase} border-stone-700`} onClick={resetTime}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} color={"currentColor"} fill={"none"}>
                    <path d="M20.4879 15C19.2524 18.4956 15.9187 21 12 21C7.02943 21 3 16.9706 3 12C3 7.02943 7.02943 3 12 3C15.7292 3 18.9286 5.26806 20.2941 8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M15 9H18C19.4142 9 20.1213 9 20.5607 8.56066C21 8.12132 21 7.41421 21 6V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </button>
              </div>
            </div>
            <div className={getSlideClass(2)}>
              <div>Not now</div>
              <div className="gap-2 w-full flex items-center justify-center">
              <button className={`${ButtBase} border-stone-700`}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffff" className="size-6">
                  <path d="M9.195 18.44c1.25.714 2.805-.189 2.805-1.629v-2.34l6.945 3.968c1.25.715 2.805-.188 2.805-1.628V8.69c0-1.44-1.555-2.343-2.805-1.628L12 11.029v-2.34c0-1.44-1.555-2.343-2.805-1.628l-7.108 4.061c-1.26.72-1.26 2.536 0 3.256l7.108 4.061Z" />
                </svg>
              </button>
              <button className={`${ButtBase} border-stone-700`}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} color={"#ff0000"} fill={"#ff0000"}>
                  <circle cx="12" cy="12" r="8" stroke="#ff0000" strokeWidth="3" strokeLinejoin="round"></circle>
                </svg>
              </button>
              <button className={`${ButtBase} border-stone-700`}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#ffff" className="size-6">
                  <path d="M5.055 7.06C3.805 6.347 2.25 7.25 2.25 8.69v8.122c0 1.44 1.555 2.343 2.805 1.628L12 14.471v2.34c0 1.44 1.555 2.343 2.805 1.628l7.108-4.061c1.26-.72 1.26-2.536 0-3.256l-7.108-4.061C13.555 6.346 12 7.249 12 8.689v2.34L5.055 7.061Z" />
                </svg>
              </button>
              </div>
            </div>
            <div className={getSlideClass(3)}>
              <div>Not now</div>
              <div>Not now</div>
              <div>Not now</div>
            </div>
            <div className={getSlideClass(4)}>
              <div className="gap-1 flex">
                <button className={`${ButtBase} border-stone-700`}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-6" fill="none">
                    <path fillRule="evenodd" clipRule="evenodd" d="M21.8205 10.4127C22.062 11.8519 22.1827 12.5715 21.2423 13.9326C21.1459 14.0722 20.8966 14.3713 20.777 14.4911C19.6103 15.6586 18.4308 15.6586 16.0716 15.6586H14.1392C13.5085 15.6586 13.1931 15.6586 12.9639 15.7142C11.9586 15.9581 11.3031 16.9391 11.453 17.9755C11.4872 18.2118 11.6043 18.5085 11.8386 19.102C11.9345 19.3449 11.9824 19.4664 12.0136 19.7304C12.1292 20.7084 11.0869 21.9508 10.1158 21.9926C9.85358 22.0039 9.83681 22.0002 9.80326 21.9926C7.66174 21.51 5.66204 20.3123 4.18389 18.4421C0.736789 14.0808 1.43146 7.71364 5.73548 4.22064C10.0395 0.727643 16.323 1.43156 19.7701 5.79289C20.868 7.1819 21.5457 8.77438 21.8205 10.4127Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <path d="M7.36719 7.74976H7.24219M7.49219 7.74976C7.49219 7.88783 7.38026 7.99976 7.24219 7.99976C7.10412 7.99976 6.99219 7.88783 6.99219 7.74976C6.99219 7.61169 7.10412 7.49976 7.24219 7.49976C7.38026 7.49976 7.49219 7.61169 7.49219 7.74976Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M7.36719 15.7498H7.24219M7.49219 15.7498C7.49219 15.8878 7.38026 15.9998 7.24219 15.9998C7.10412 15.9998 6.99219 15.8878 6.99219 15.7498C6.99219 15.6117 7.10412 15.4998 7.24219 15.4998C7.38026 15.4998 7.49219 15.6117 7.49219 15.7498Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M11.8672 5.74976H11.7422M11.9922 5.74976C11.9922 5.88783 11.8803 5.99976 11.7422 5.99976C11.6041 5.99976 11.4922 5.88783 11.4922 5.74976C11.4922 5.61169 11.6041 5.49976 11.7422 5.49976C11.8803 5.49976 11.9922 5.61169 11.9922 5.74976Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M16.3672 7.74976H16.2422M16.4922 7.74976C16.4922 7.88783 16.3803 7.99976 16.2422 7.99976C16.1041 7.99976 15.9922 7.88783 15.9922 7.74976C15.9922 7.61169 16.1041 7.49976 16.2422 7.49976C16.3803 7.49976 16.4922 7.61169 16.4922 7.74976Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M18.3672 11.7498H18.2422M18.4922 11.7498C18.4922 11.8878 18.3803 11.9998 18.2422 11.9998C18.1041 11.9998 17.9922 11.8878 17.9922 11.7498C17.9922 11.6117 18.1041 11.4998 18.2422 11.4998C18.3803 11.4998 18.4922 11.6117 18.4922 11.7498Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M5.86719 11.7498H5.74219M5.99219 11.7498C5.99219 11.8878 5.88026 11.9998 5.74219 11.9998C5.60412 11.9998 5.49219 11.8878 5.49219 11.7498C5.49219 11.6117 5.60412 11.4998 5.74219 11.4998C5.88026 11.4998 5.99219 11.6117 5.99219 11.7498Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button className={`${ButtBase} border-stone-700`}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                  </svg>
                </button>
                <button className={`${ButtBase} border-stone-700`}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} color={"currentColor"} fill={"none"}>
                    <path d="M9 6V18M9 6C9 4.89543 9.89543 4 11 4M9 6C9 4.89543 8.10457 4 7 4M9 18C9 19.1046 9.89543 20 11 20M9 18C9 19.1046 8.10457 20 7 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M12 8H18C19.8856 8 20.8284 8 21.4142 8.58579C22 9.17157 22 10.1144 22 12C22 13.8856 22 14.8284 21.4142 15.4142C20.8284 16 19.8856 16 18 16H12M6 16C4.11438 16 3.17157 16 2.58579 15.4142C2 14.8284 2 13.8856 2 12C2 10.1144 2 9.17157 2.58579 8.58579C3.17157 8 4.11438 8 6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </button>
                <button className={`${ButtBase} border-stone-700`}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} color={"currentColor"} fill={"none"}>
                    <path d="M7.51462 8.95508L4.95245 11.5499C3.64347 12.8756 2.98898 13.5384 2.99156 14.358C2.99414 15.1776 3.6528 15.8363 4.97011 17.1537L6.83693 19.0206C8.15423 20.338 8.81289 20.9967 9.63242 20.9993C10.4519 21.0019 11.1147 20.3474 12.4403 19.0383L15.035 16.4759" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M16.9434 3.77829C17.8285 2.78049 19.3712 2.73439 20.3143 3.67758C21.2575 4.62078 21.2113 6.16362 20.2136 7.04881L17.4641 9.48805C16.9296 9.96225 16.6623 10.1994 16.5923 10.5129C16.5806 10.565 16.5732 10.618 16.5701 10.6712C16.5512 10.992 16.743 11.2934 17.1267 11.8963L17.5847 12.6161C17.8696 13.0638 18.012 13.2877 18.0887 13.5118C18.2799 14.071 18.2124 14.6864 17.9044 15.1908C17.781 15.3929 17.5933 15.5805 17.2181 15.9558C16.9888 16.1851 16.8742 16.2998 16.7539 16.367C16.4526 16.5356 16.0853 16.5356 15.784 16.367C15.6637 16.2998 15.5491 16.1851 15.3198 15.9558L8.03689 8.6723C7.80763 8.44302 7.693 8.32838 7.62576 8.20813C7.45724 7.90675 7.45724 7.53948 7.62576 7.23809C7.693 7.11784 7.80763 7.0032 8.03689 6.77392C8.41214 6.39864 8.59976 6.211 8.80184 6.08758C9.30626 5.77952 9.92161 5.71197 10.4808 5.90326C10.7049 5.9799 10.9287 6.12237 11.3765 6.4073L12.0962 6.86535C12.699 7.24897 13.0003 7.44078 13.3211 7.42194C13.3743 7.41881 13.4273 7.41139 13.4794 7.39976C13.7929 7.32972 14.03 7.06247 14.5042 6.52796L16.9434 3.77829Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></path>
                    <path d="M7.63999 19.3295L9.13053 17.8389" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                    <path d="M4.65952 16.3477L7.14375 13.8633" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"></path>
                  </svg>
                </button>
                <button className={`${ButtBase} border-stone-700`}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={24} height={24} color={"currentColor"} fill={"none"}>
                    <path d="M13.3382 10H10.6618C9.1273 10 8.36006 10 8.08543 9.49297C7.8108 8.98594 8.21743 8.32019 9.0307 6.9887L10.3689 4.79773C11.101 3.59924 11.467 3 12 3C12.533 3 12.899 3.59924 13.6311 4.79773L14.9693 6.9887C15.7826 8.32019 16.1892 8.98594 15.9146 9.49297C15.6399 10 14.8727 10 13.3382 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    <circle cx="17.5" cy="17.5" r="3.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"></circle>
                    <path d="M9.66294 20.1111C10 19.6067 10 18.9045 10 17.5C10 16.0955 10 15.3933 9.66294 14.8889C9.51702 14.6705 9.32952 14.483 9.11114 14.3371C8.60669 14 7.90446 14 6.5 14C5.09554 14 4.39331 14 3.88886 14.3371C3.67048 14.483 3.48298 14.6705 3.33706 14.8889C3 15.3933 3 16.0955 3 17.5C3 18.9045 3 19.6067 3.33706 20.1111C3.48298 20.3295 3.67048 20.517 3.88886 20.6629C4.39331 21 5.09554 21 6.5 21C7.90446 21 8.60669 21 9.11114 20.6629C9.32952 20.517 9.51702 20.3295 9.66294 20.1111Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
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
        <div className="footer fixed w-full h-1/12 bg-stone-900 bottom-0 rounded-b-md flex items-center justify-between object-center border-t border-stone-700">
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
