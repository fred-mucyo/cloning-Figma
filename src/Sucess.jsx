import { Dot, ArrowRight , ArrowLeft} from 'lucide-react';

function Success(){


    return (

<div className="px-20">

<div className="space-y-5">
<div className="text-2xl font-bold">Trusted by Thousands of <br/> Happy Customers</div>

<div className="text-sm font-light">These are the stories of our Customers who have joined us with great <br/>
pleasure when using this crazy feature.
</div>
</div>

<div className=" flex justify-between py-10 px-10 gap-8">

<div class="flex flex-col justify-between border-3 border-red-500 w-110 h-52 p-4 rounded-2xl ">

  <div class="flex justify-between items-center">
  
    <div class="flex items-center space-x-4">
      <img src='/images/m.png' class="w-12 h-12 rounded-full" alt="User profile"/>
      <div>
        <div class="font-bold ">Viezh Robert</div>
        <div class="text-sm text-gray-500">Warsaw, Poland</div>
      </div>
    </div>

    <div class="flex items-center space-x-1">
      <div class="font-semibold">4.5</div>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className=" text-orange-400">
        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>
      </svg>
    </div>
  </div>


  <div className="text-black font-normal mt-3 font-['rubik']">“Wow... I am very happy to use this VPN, it
     turned out to be more than my expectations
      and so far there have been no problems.
       LaslesVPN always the best”.</div>
</div>





{/* Second card */}




<div class="flex flex-col justify-between border-3 border-gray-300 w-110 h-52 p-4 rounded-2xl ">

  <div class="flex justify-between items-center">
  
    <div class="flex items-center space-x-4">
      <img src='/images/m3.png' class="w-12 h-12 rounded-full" alt="User profile"/>
      <div>
        <div class="font-bold ">Yessica Christy</div>
        <div class="text-sm text-gray-500">Shanxi, China</div>
      </div>
    </div>

    <div class="flex items-center space-x-1">
      <div class="font-semibold">4.5</div>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className=" text-orange-400">
        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>
      </svg>
    </div>
  </div>


  <div className="text-black font-normal mb-8 font-['rubik']">“I like it because I like to travel far and still can connect with high speed.”..</div>
</div>

{/* Third card */}

<div class="flex flex-col justify-between border-3 border-gray-300 w-110 h-52 p-4 rounded-2xl bg-white ">

  <div class="flex justify-between items-center">
  
    <div class="flex items-center space-x-4">
      <img src='/images/m2.png' class="w-12 h-12 rounded-full" alt="User profile"/>
      <div>
        <div class="font-bold ">Kim Young Jou</div>
        <div class="text-sm text-gray-500">Seoul, South Korea</div>
      </div>
    </div>

    <div class="flex items-center space-x-1">
      <div class="font-semibold">4.5</div>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className=" text-orange-400">
        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>
      </svg>
    </div>
  </div>

  <div className="text-black font-norma py-4 font-['rubik']">“This is very unusual for my business that currently requires a virtual private network that has high security.”.</div>
</div>

 </div>


 <div className="flex px-2 ">
                <section className="flex items-center text-gray-600 ml-10" >
                <Dot className="w-7 h-2 border-2 bg-red-500 rounded-2xl text-red-500"/>
                <Dot />
                <Dot />
                <Dot/> 

                </section>
                <section className="ml-150 flex gap-2 ">
                  <ArrowLeft className="w-10 h-10 border-2 rounded-3xl text-red-500 p-3"/>
                  <ArrowRight className="w-10 h-10 rounded-3xl bg-red-500 text-white p-3"/>
                </section>
            </div>
    </div>
)

}


export default Success