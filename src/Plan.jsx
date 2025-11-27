import React from "react"


function Plan() {
  return (

    <>

    <div className="mt-25 font-[Rubik] ">
<div className="font-bold text-2xl">Choose Your Plan</div>
 
 <div className="text-sm">
    Let's choose the package that is best for you and explore it happily and cheerfully.
 </div>
</div>

    <div className="flex flex-row justify-center px-20  gap-35">
        
      {/* Removed 'justify-center', kept 'items-start' (default) or explicitly set if needed */}



      <div className=" flex  justify-center border-2 border-blue-100 w-50 h-120 mt-15 rounded-xl">
      <div className="flex flex-col mt-17">

        <img src="/images/box.png" className="w-20 ml-9 "/>
        <div className="flex items-center ml-7 mt-5 font-bold">Free Plan</div>
        
        {/* Kept 'flex' and 'items-center' for vertical alignment within this single line */}

        <div className="mt-6 text-sm">
        <div className="flex items-center">
          <img src="/images/tick2.png" className="w-2"/>
          <span className="ml-2">Unlimited Bandwidth</span>
        </div>

        

        <div className="flex items-center">
          <img src="/images/tick2.png" className="w-2" alt="Tick icon" />
          <span className="ml-2">No Traffic Logs</span>
        </div>


          <div className="flex items-center">
          <img src="/images/tick2.png" className="w-2" alt="Tick icon" />
          <span className="ml-2">Works on All Devices</span>
        </div>

</div>

<div className="mt-20 space-y-1.5">
        <div className="font-bold">Free</div>
<button className="border-2 border-red-600  w-30 rounded-2xl text-red-600 font-bold">Select</button>
</div>
      </div>


      </div>



<div className=" flex  justify-center border-2 border-blue-100 w-50 h-120 mt-15 rounded-xl ">
      <div className="flex flex-col mt-17">

        <img src="/images/box.png" className="w-20 ml-9 "/>
        <div className="flex items-center ml-7 mt-5 font-bold">Standard Plan</div>
        
        {/* Kept 'flex' and 'items-center' for vertical alignment within this single line */}

        <div className="mt-6 text-sm">
        <div className="flex items-center">
          <img src="/images/tick2.png" className="w-2"/>
          <span className="ml-2">Unlimited Bandwidth</span>
        </div>

        

        <div className="flex items-center">
          <img src="/images/tick2.png" className="w-2" alt="Tick icon" />
          <span className="ml-2">No Traffic Logs</span>
        </div>


          <div className="flex items-center">
          <img src="/images/tick2.png" className="w-2" alt="Tick icon" />
          <span className="ml-2">Works on All Devices</span>
        </div>

</div>

<div className="mt-20 space-y-1.5">
        <div className="font-bold"><span className="font-bold">$9</span> <span className="text-sm font-normal">/mo</span></div>
<button className="border-2 border-red-600  w-30 rounded-2xl text-red-600 font-bold">Select</button>
</div>
      </div>


      </div>


<div className=" flex  justify-center border-2 border-red-600 w-50 h-120 mt-15 rounded-xl ">
      <div className="flex flex-col mt-17">

        <img src="/images/box.png" className="w-20 ml-9 "/>
        <div className="flex items-center ml-6 mt-5 font-bold">Premium Plan</div>
        
        {/* Kept 'flex' and 'items-center' for vertical alignment within this single line */}

        <div className="mt-6 text-sm">
        <div className="flex items-center">
          <img src="/images/tick2.png" className="w-2"/>
          <span className="ml-2">Unlimited Bandwidth</span>
        </div>

        

        <div className="flex items-center">
          <img src="/images/tick2.png" className="w-2" alt="Tick icon" />
          <span className="ml-2">No Traffic Logs</span>
        </div>


          <div className="flex items-center">
          <img src="/images/tick2.png" className="w-2" alt="Tick icon" />
          <span className="ml-2">Works on All Devices</span>
        </div>

</div>

<div className="mt-20 space-y-1.5">
        <div className="font-bold"><span className="font-bold">$12</span> <span className="text-sm font-normal">/mo</span></div>
<button className="border-2 border-red-600 bg-red-600 w-30 rounded-2xl text-white font-bold">Select</button>
</div>
      </div>


      </div>

</div>

</>
  );
}

export default Plan;
