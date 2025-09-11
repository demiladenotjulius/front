import React from 'react';
import {  ChevronDown, Copy } from 'lucide-react';
import { Link } from "react-router-dom";
import { Wallet } from "lucide-react";
import { BiLogOut } from "react-icons/bi";
import Trend from "../assets/Trend.svg"
import Desk from "../assets/Desk.svg"
import Icon from "../assets/Icon.png"
import Qr from "../assets/Qr.png"
import Bitcoin from "../assets/Bitcoin.svg"

export default function Purchase(){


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
                   <Link to="/dashboard" className="flex items-center py-5 px-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl border-l-4 border-blue-400 shadow-lg transform transition-all hover:scale-[1.02]">
                     <svg className="w-7 h-7 mr-4" fill="currentColor" viewBox="0 0 20 20">
                       <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
                     </svg>
                     <span className="font-semibold text-xl">Dashboard</span>
                   </Link>
       
                   <Link to="/analytics" className="flex items-center py-5 px-6 text-gray-600 hover:text-gray-800 hover:bg-gray-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02]">
                     <svg className="w-7 h-7 mr-4" fill="currentColor" viewBox="0 0 20 20">
                       <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"></path>
                     </svg>
                     <span className="font-medium text-xl">Analytics</span>
                   </Link>
       
                   <Link to="/available" className="flex items-center py-5 px-6 text-gray-600 hover:text-gray-800 hover:bg-gray-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02]">
                     <img src={Desk} className="mr-4 w-7 h-7" />
                     <span className="font-medium text-xl">Available Assets</span>
                   </Link>
       
                   <Link to="/assets" className="flex items-center py-5 px-6 text-gray-600 hover:text-gray-800 hover:bg-gray-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02]">
                     <Wallet className="mr-4 w-7 h-7" />
                     <span className="font-medium text-xl">My Assets</span>
                   </Link>
       
                   <Link to="/trending" className="flex items-center py-5 px-6 text-gray-600 hover:text-gray-800 hover:bg-gray-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02]">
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
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 space-y-4 lg:space-y-0">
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

        {/* Buy Assets Content */}
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold  mb-4 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Buy assets</h2>
            <p className="text-gray-500 text-xl">Transfer assets amount to the wallet address bellow</p>
          </div>

          {/* Main Buy Assets Card */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-12 lg:p-16 rounded-3xl shadow-xl border border-gray-200/50">
            {/* Currency Selection */}
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 rounded-full flex items-center justify-center bg-white shadow-lg">
                  <img src={Bitcoin} alt="Bitcoin" className='w-14 h-14'/>
                </div>
                <span className="text-3xl font-bold text-gray-900">BTC</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-600">
                <span className="text-3xl font-light">0.00000000</span>
                <ChevronDown className="w-8 h-8" />
              </div>
            </div>

            {/* QR Code */}
            <div className="flex justify-center mb-12">
              <div className="bg-white p-10 rounded-3xl shadow-xl">
                <div className="w-64 h-64 bg-black flex items-center justify-center rounded-2xl overflow-hidden shadow-lg">
                  <div className="w-full h-full relative bg-white">
                    <img src={Qr} alt="QR Code" className='w-full h-full object-cover' />
                  </div>
                </div>
              </div>
            </div>

            {/* Deposit Address */}
            <div className="mb-12">
              <label className="block text-gray-600 text-xl font-semibold mb-4">Deposit Address (BTC)</label>
              <div className="flex items-center justify-between bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                <span className="text-gray-900 font-mono text-xl flex-1 pr-4 break-all">283h976qwe9ry25r817gf31f4fk17f9g</span>
                <button 
                
                  className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-all"
                >
                  <Copy className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Hold Duration */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <span className="text-gray-700 text-xl font-semibold">Hold For:</span>
                <span className="text-gray-900 font-bold text-2xl">+300%</span>
              </div>
              <div className="mb-4">
                <span className="text-blue-600 font-bold text-2xl">6 Months</span>
              </div>
              <div className="w-full bg-gray-300 rounded-full h-4 shadow-inner">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full shadow-lg transition-all duration-300" style={{width: '35%'}}></div>
              </div>
            </div>

            {/* Note Section */}
            <div className="mb-12">
              <div className="text-center mb-6">
                <span className="text-red-500 font-bold text-2xl">Note:</span>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                <div className="text-center text-gray-700 space-y-3 text-lg leading-relaxed">
                  <div className="font-medium">1. Confirm wallet address before sending token</div>
                  <div className="font-medium">2. Confirm token amount before sending</div>
                  <div className="font-medium">3. Assets will appear on your dashboard 5mins after deposit confirmation</div>
                </div>
              </div>
            </div>

            {/* Confirm Button */}
            <div className="flex justify-center">
              <button 
              
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-16 py-6 rounded-2xl font-bold text-xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-[1.02] shadow-xl"
              >
                Confirm Deposit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}