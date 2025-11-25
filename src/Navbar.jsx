import React from "react";


function Navbar(){

return (

<div className="px-25">


<div className="flex justify-between ml-30 ">

<img src="/images/logo.png" className="w-20 "  />

<div className="flex flex-row gap-9">
<div>About</div>
<div>Feature</div>
<div>Pricing</div>
<div>Testimonials</div>
</div>



<div className="flex flex-row gap-8">

<div className="font-bold">Sign in</div>
<button className="flex items-center justify-center-safe border-2 border-red-600 rounded-xl w-18 text-red-600 text-sm">Sign up</button>


</div>

<div/>


</div>





</div>










  
)


}

export default Navbar