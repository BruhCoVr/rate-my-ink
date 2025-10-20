import React from "react";
export default function intro() {
  return (
    <div>
      <div className="mb-10">
         {/*title */}
        <h1  className="text-5xl mb-4">Welcome to Rate My Ink</h1>
        <h2> The website where you can rate your tattoo artist or find your new one!</h2>
      </div>

      {/*search bar */}
      <div className="flex px-4 py-3 rounded-md border-2 transition-colors duration-300 hover:border-blue-500 overflow-hidden max-w-md mx-auto mb-10">
       {/*add search bar img */}
        <input type="text" placeholder="Search Artist..." className="w-full outline-none bg-transparent text-white-600 text-sm" />
      </div>

       {/*grid of three explaining website*/}
      <div className="grid grid-cols-3 gap-4">
        <div className="justify-left">1 </div>
        <div className="justify-center">2</div>
        <div className="justify-right">3</div>
      </div>
    </div>    
  );
}
