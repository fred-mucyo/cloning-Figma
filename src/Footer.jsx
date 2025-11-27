function Footer() {
    return (
        <div className="bg-pink-50 pt-16 pb-8 px-20">
            
            
            <div className="max-w-4xl mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center justify-between bg-white p-8 rounded-lg shadow-xl gap-6">
                    <div>
                        <p className="font-bold text-2xl">Subscribe Now for</p>
                        <p className="font-bold text-2xl">Get Special Features!</p>
                        <p className="text-gray-500 mt-2">Let's subscribe with us and find the fun.</p>
                    </div>

                
                        <button className=" bg-red-500 text-white font-bold rounded-xl shadow-xl h-10 w-30 text-sm">Subscribe Now</button>
                   
                   
                </div>
            </div>

            <div className="max-w-6xl mx-auto mt-16 px-4 md:flex justify-between">
          
                <div className="flex flex-col w-full md:w-1/3 mb-10 md:mb-0">
                    <div className="flex items-center gap-2">
                        <img className="w-6" src="/images/log.png" />
                        <p className="font-black text-lg">Lasles<span>VPN</span></p>
                    </div>
                    <p className="text-gray-500 mt-4 max-w-xs">
                        LaslesVPN is a private virtual network that has unique features and has high security.
                    </p>

                    <div className="flex gap-4 mt-6">
                       
                        <img src="/images/facebook.png" alt="Facebook icon" className="w-15 h-10 cursor-pointer"/>
                        <img src="/images/twitter.png" alt="Twitter icon" className="w-15 h-10 cursor-pointer"/>
                        <img src="/images/ig.png" alt="Instagram icon" className="w-15 h-10 cursor-pointer"/>
                    </div>
                    <p className="text-gray-500 text-left">©2020LaslesVPN</p>
                </div>

              
                <div className="flex flex-wrap justify-between gap-10 md:gap-20">
                    <div>
                        <p className="font-bold mb-4">Product</p>
                        <ul className="space-y-3 text-gray-400">
                            <li>Download</li>
                            <li>Pricing</li>
                            <li>Locations</li>
                            <li>Server</li>
                            <li>Countries</li>
                            <li>Blog</li>
                        </ul>
                    </div>

                    <div>
                        <p className="font-bold mb-4">Engage</p>
                        <ul className="space-y-3 text-gray-400">
                            <li>LaslesVPN ?</li>
                            <li>FAQ</li>
                            <li>Tutorials</li>
                            <li>About Us</li>
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                        </ul>
                    </div>

                    <div>
                        <p className="font-bold mb-4">Earn Money</p>
                        <ul className="space-y-3 text-gray-400">
                            <li>Affiliate</li>
                            <li>Become Partner</li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Footer;
