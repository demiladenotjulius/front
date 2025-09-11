import React from 'react';
import {  Link } from "react-router-dom";

import { Wallet } from "lucide-react";
import { BiLogOut } from "react-icons/bi";
import Trend from "../assets/Trend.svg"
import Desk from "../assets/Desk.svg"
import Icon from "../assets/Icon.png"
import Silver from "../assets/Silver.jpg"
import Fluctuate from "../assets/Fluctuate.jpg"
import Circle from "../assets/Circle.jpg"
import Pc from "../assets/Pc.jpg"
import Phone from "../assets/Phone.jpg"
import Coin from "../assets/Coin.jpg"
import Bit from "../assets/Bit.jpg"

export default function TrendingNews(){


  return(
    <section className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <div className="w-full lg:w-80 bg-white/90 backdrop-blur-lg shadow-xl border-r border-gray-200/50">
        {/* Logo */}
        <div className="flex items-center px-6 py-6 border-b border-gray-100">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-600 rounded-xl mr-4 flex items-center justify-center shadow-lg">
              <div className="w-6 h-6 bg-white rounded-md"></div>
            </div>
            <span className="font-bold text-2xl text-gray-800">urCrypto</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4">
                         <div className="space-y-3">
                           <Link to="/dashboard" className="flex items-center py-5 px-6  text-gray-600 rounded-xl  transform transition-all hover:scale-[1.02]">
                             <svg className="w-7 h-7 mr-4" fill="currentColor" viewBox="0 0 20 20">
                               <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
                             </svg>
                             <span className="font-semibold text-xl">Dashboard</span>
                           </Link>
               
                           <Link to="/analytics" className="flex items-center py-5 px-6 text-gray-600 hover:bg-gray-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02]">
                             <svg className="w-7 h-7 mr-4" fill="currentColor" viewBox="0 0 20 20">
                               <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path>
                             </svg>
                             <span className="font-medium text-xl">Analytics</span>
                           </Link>
               
                           <Link to="/available" className="flex items-center py-5 px-6 text-gray-600 hover:bg-gray-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02]">
                             <img src={Desk} className="mr-4 w-7 h-7" />
                             <span className="font-medium text-xl">Available Assets</span>
                           </Link>
               
                           <Link to="/assets" className="flex items-center py-5 px-6 text-gray-600 hover:bg-gray-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02]">
                             <Wallet className="mr-4 w-7 h-7" />
                             <span className="font-medium text-xl">My Assets</span>
                           </Link>
               
                           <Link to="/trending" className="flex items-center py-5 px-6  text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:text-white  hover:bg-gray-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02]">
                             <img src={Trend} className="mr-4 w-7 h-7" />
                             <span className="font-medium text-xl">Trending news</span>
                           </Link>
                         </div>
               
                         <div className="mt-16 pt-8 border-t border-gray-100 space-y-3">
                           <Link to="/settings" className="flex items-center py-5 px-6 text-gray-600 hover:text-gray-800 hover:bg-gray-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02]">
                             <svg className="w-7 h-7 mr-4" fill="currentColor" viewBox="0 0 20 20">
                               <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd"></path>
                             </svg>
                             <span className="font-medium text-xl">Settings</span>
                           </Link>
               
                           <button className="flex items-center py-5 px-6 text-red-600 hover:text-red-700 hover:bg-red-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02] w-full text-left">
                             <BiLogOut className="mr-4 text-3xl"/>
                             <span className="font-medium text-xl">Log out</span>
                           </button>
                         </div>
                       </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 lg:p-8 overflow-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 space-y-4 lg:space-y-0">
          <div className="space-y-2">
            <p className="text-gray-500 text-xl">Hope you are healthy and happy today...</p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full sm:w-80 pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-3 focus:ring-blue-500/30 focus:border-blue-500 bg-white/80 backdrop-blur-sm shadow-sm transition-all text-lg"
              />
              <svg className="w-6 h-6 text-gray-400 absolute left-4 top-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path>
              </svg>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button className="p-3 text-gray-400 hover:text-gray-600 bg-white/80 rounded-xl shadow-sm hover:shadow-md transition-all">
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"></path>
                  </svg>
                </button>
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full animate-pulse"></span>
              </div>
              <div className="flex items-center space-x-3 bg-white/80 p-2 rounded-xl shadow-sm">
                <img className="w-12 h-12 rounded-full ring-2 ring-gray-100" src={Icon} alt="Profile" />
                <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
          {/* Main News Content */}
          <div className="xl:col-span-2">
            {/* Title with line */}
            <div className="flex items-center mb-16">
              <h1 className="text-5xl font-bold text-gray-900 mr-8">Trending News</h1>
              <div className="flex-1 h-px bg-gradient-to-r from-gray-300 to-transparent"></div>
            </div>

            {/* Featured Articles Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
              {/* Article 1 - Pervez Musharraf */}
              <div className="relative rounded-3xl overflow-hidden h-[500px] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <img 
                  src={Coin}
                  alt="Death"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                  <h3 className="text-3xl font-bold mb-6 leading-tight">Pervez Musharraf, Former Military Ruler of Pakistan, Dies at 79</h3>
                  <p className="text-xl opacity-90 mb-4 leading-relaxed">The former Pakistani president and military leader who seized power in a bloodless coup dies after prolonged illness.</p>
                  <div className="flex items-center text-xl opacity-90">
                    <span>By Ginny Dennis</span>
                    <span className="mx-4">•</span>
                    <span>Feb. 4, 2023</span>
                  </div>
                </div>
              </div>

              {/* Article 2 - Fears mount */}
              <div className="relative rounded-3xl overflow-hidden h-[500px] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <img 
                  src={Phone} 
                  alt="Crypto trading"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                  <h3 className="text-3xl font-bold mb-6 leading-tight">Fears mount around 'catastrophic' abortion pills case as decision nears</h3>
                  <p className="text-xl opacity-90 mb-4 leading-relaxed">Supreme Court decision could impact access to medication abortion nationwide as legal challenges continue.</p>
                  <div className="flex items-center text-xl opacity-90">
                    <span>By Ginny Dennis</span>
                    <span className="mx-4">•</span>
                    <span>Feb. 4, 2023</span>
                  </div>
                </div>
              </div>
            </div>

            {/* News Articles Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-8">
                {/* U.S. SEC Article */}
                <article className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                  <h3 className="text-2xl font-bold text-blue-600 mb-4 hover:text-blue-700 cursor-pointer leading-tight">
                    U.S. SEC Unveils Agenda to Revamp Crypto Policies, Ease Wall Street Rules
                  </h3>
                  <div className="flex items-center text-lg text-gray-600 mb-6">
                    <span>By Ginny Dennis</span>
                    <span className="mx-3">•</span>
                    <span>Feb. 4, 2023</span>
                  </div>
                  <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                    <p><strong className="text-gray-900">What's going on:</strong> On September 4, 2025, the U.S. Securities and Exchange Commission (SEC) released its rulemaking agenda aiming to modernize crypto regulation and reduce compliance burdens for Wall Street. Reuters +1</p>
                    <p><strong className="text-gray-900">Key Proposals:</strong></p>
                    <p>Introduce clearer rules, including exemptions and safe harbors, for the offering and sale of digital assets.</p>
                    <p>Clarifying how broker-dealer rules apply to cryptocurrencies.</p>
                  </div>
                </article>
              </div>

              {/* Right Column */}
              <div className="space-y-8">
                {/* Crypto Markets Article */}
                <article className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                  <h3 className="text-2xl font-bold text-blue-600 mb-4 hover:text-blue-700 cursor-pointer leading-tight">
                    Crypto Markets Today: XRP, SOL Seen Moving 4% as Payroll Jobs Report Looms
                  </h3>
                  <div className="flex items-center text-lg text-gray-600 mb-6">
                    <span>By Ginny Dennis</span>
                    <span className="mx-3">•</span>
                    <span>Feb. 4, 2023</span>
                  </div>
                  <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                    <p>SEC Chair Paul Atkins emphasized support for innovation, capital formation, market efficiency, and investor protection—a notable departure from the prior administration's enforcement-first approach. Lawsuits against major players like Coinbase and Binance have been dropped.</p>
                    <p>SEC Chair Paul Atkins emphasized support for innovation, capital formation, market efficiency, and investor protection—a notable departure from the prior administration's enforcement-first approach. Lawsuits against major players like Coinbase and Binance have been dropped.</p>
                  </div>
                </article>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Trending Headlines */}
          <div className="xl:col-span-1">
            <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100 sticky top-8 h-fit">
              <div className="flex items-center justify-between mb-10">
                <h2 className="text-3xl font-bold text-gray-900">Trending Headlines</h2>
                <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl text-xl font-semibold hover:from-blue-700 hover:to-blue-800 transform hover:scale-[1.02] transition-all shadow-lg">
                  View All
                </button>
              </div>

              <div className="space-y-8">
                {/* Headline 1 */}
                <div className="flex space-x-6 p-6 hover:bg-gray-50 rounded-2xl transition-all duration-200 cursor-pointer">
                  <img 
                    src={Pc}
                    alt="Coinbase news"
                    className="w-24 h-24 rounded-2xl object-cover flex-shrink-0 shadow-md"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-blue-600 text-xl mb-3 hover:text-blue-700 leading-tight">
                      14 New & Upcoming Coinbase Listings in September 2025
                    </h4>
                    <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                      China called the vessel's showing "an excessive reaction" and said it "retains the right to respond further."
                    </p>
                    <div className="flex items-center text-lg text-gray-500">
                      <span>By Caleb Huffman</span>
                      <span className="mx-3">•</span>
                      <span>Feb 5, 2023</span>
                    </div>
                  </div>
                </div>

                {/* Headline 2 */}
                <div className="flex space-x-6 p-6 hover:bg-gray-50 rounded-2xl transition-all duration-200 cursor-pointer">
                  <img 
                    src={Bit}
                    alt="Bitcoin news"
                    className="w-24 h-24 rounded-2xl object-cover flex-shrink-0 shadow-md"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-blue-600 text-xl mb-3 hover:text-blue-700 leading-tight">
                      Bitcoin Slowly Grinding at $112,000; AI Crypto Back in the Spotlight
                    </h4>
                    <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                      A mysterious portrait of the Virgin Mary and Jesus may have been painted by the master Raphael, facial recognition finds. But many art historians reject the claim.
                    </p>
                    <div className="flex items-center text-lg text-gray-500">
                      <span>By Allyn Cyrielle</span>
                      <span className="mx-3">•</span>
                      <span>Feb 5, 2023</span>
                    </div>
                  </div>
                </div>

                {/* Headline 3 */}
                <div className="flex space-x-6 p-6 hover:bg-gray-50 rounded-2xl transition-all duration-200 cursor-pointer">
                  <img 
                    src={Silver}
                    alt="Ethereum news"
                    className="w-24 h-24 rounded-2xl object-cover flex-shrink-0 shadow-md"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-blue-600 text-xl mb-3 hover:text-blue-700 leading-tight">
                      Ethereum Nears $5K, Pepe Whales Return, BlockDAG Presale Leads
                    </h4>
                    <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                      The Los Angeles Lakers star has embraced the often harsh spotlight of celebrity in recent years, though he also recognizes it can be "challenging at times."
                    </p>
                    <div className="flex items-center text-lg text-gray-500">
                      <span>By Jude Matthewson</span>
                      <span className="mx-3">•</span>
                      <span>Feb 4, 2023</span>
                    </div>
                  </div>
                </div>

                {/* Headline 4 */}
                <div className="flex space-x-6 p-6 hover:bg-gray-50 rounded-2xl transition-all duration-200 cursor-pointer">
                  <img 
                    src={Fluctuate}
                    alt="Crypto market news"
                    className="w-24 h-24 rounded-2xl object-cover flex-shrink-0 shadow-md"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-blue-600 text-xl mb-3 hover:text-blue-700 leading-tight">
                      Crypto Market on Standby: Could Ukraine's News Unlock Q4 Altcoin Season?
                    </h4>
                    <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                      Helmed by an Ukranian as it sets at defending itself against Russia is the swiftest path to achieving peace, the British foreign secretary said Wednesday, stressing...
                    </p>
                    <div className="flex items-center text-lg text-gray-500">
                      <span>By Jude Matthewson</span>
                      <span className="mx-3">•</span>
                      <span>Feb 5, 2023</span>
                    </div>
                  </div>
                </div>

                {/* Headline 5 */}
                <div className="flex space-x-6 p-6 hover:bg-gray-50 rounded-2xl transition-all duration-200 cursor-pointer">
                  <img 
                    src={Circle}
                    alt="Dogecoin news"
                    className="w-24 h-24 rounded-2xl object-cover flex-shrink-0 shadow-md"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-blue-600 text-xl mb-3 hover:text-blue-700 leading-tight">
                      Shiba Inu & Dogecoin Lose Steam as Remittix Gains PayFi Traction
                    </h4>
                    <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                      When NASA's Orion spacecraft returned to Earth from its trip around the moon last month, it was moving blazingly fast, nearly 25,000 mph relative to our planet...
                    </p>
                    <div className="flex items-center text-lg text-gray-500">
                      <span>By Jude Matthewson</span>
                      <span className="mx-3">•</span>
                      <span>Feb 5, 2023</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}