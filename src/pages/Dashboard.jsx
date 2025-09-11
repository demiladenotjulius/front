import React from "react";
import {  Link } from "react-router-dom";
import Asian from "../assets/Asian.png"
import Black from "../assets/Black.png"
import White from "../assets/White.png"
import Hispanic from "../assets/Hispanic.png"
import Graph from "../assets/Graph.svg"
import Bitcoin from "../assets/Bitcoin.svg"
import Bnb from "../assets/Bnb.svg"
import Eth from "../assets/Eth.svg"
import Holding from "../assets/Holding.svg"
import Litecoin from "../assets/Litecoin.svg"
import Spending from "../assets/Spending.svg"
import { Wallet, ArrowUpSquare, ArrowDownSquare } from "lucide-react";
import { BiLogOut } from "react-icons/bi";
import Trend from "../assets/Trend.svg"
import Desk from "../assets/Desk.svg"
import TrendingUp from "../assets/TrendingUp.svg"
import TrendingDown from "../assets/TrendingDown.svg"
import Icon from "../assets/Icon.png"

export default function Dashboard(){
  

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
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 space-y-4 lg:space-y-0">
          <div className="space-y-2">
            <h1 className="text-4xl lg:text-5xl font-bold  bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">Welcome Zarror!</h1>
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

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Stats Cards */}
          <div className="col-span-1 xl:col-span-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Balance Card */}
              <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-2xl transform transition-all hover:scale-[1.02]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                        <Wallet className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                      </div>
                      <span className="font-semibold text-lg sm:text-xl">Balance</span>
                    </div>
                    <img src={TrendingUp} alt="Trending up" className="w-8 h-8 sm:w-10 sm:h-10" />
                  </div>
                  <div className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold mb-3 sm:mb-4 leading-tight">$40,000.063</div>
                  <div className="flex items-center">
                    <span className="text-green-300 text-base sm:text-lg flex items-center gap-2 font-semibold">
                      <ArrowUpSquare className="w-5 h-5 sm:w-6 sm:h-6" /> 35.21%
                    </span>
                  </div>
                </div>
              </div>

              {/* Spending Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-gray-100 transform transition-all hover:scale-[1.02] hover:shadow-2xl">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-50 rounded-2xl flex items-center justify-center">
                      <img src={Spending} alt="Spending" className="w-8 h-8 sm:w-10 sm:h-10" />
                    </div>
                    <span className="font-semibold text-lg sm:text-xl text-gray-700">Spending</span>
                  </div>
                  <img src={TrendingDown} alt="Trending down" className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
                <div className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold mb-3 sm:mb-4 text-gray-900 leading-tight">-$103,000</div>
                <div className="flex items-center">
                  <span className="text-red-500 text-base sm:text-lg flex items-center gap-2 font-semibold">
                    <ArrowDownSquare className="w-5 h-5 sm:w-6 sm:h-6" /> 10.74%
                  </span>
                </div>
              </div>

              {/* Holdings Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-gray-100 transform transition-all hover:scale-[1.02] hover:shadow-2xl">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-50 rounded-2xl flex items-center justify-center">
                      <img src={Holding} alt="Holdings" className="w-8 h-8 sm:w-10 sm:h-10" />
                    </div>
                    <span className="font-semibold text-lg sm:text-xl text-gray-700">Holdings</span>
                  </div>
                  <img src={TrendingUp} alt="Trending up" className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
                <div className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold mb-3 sm:mb-4 text-gray-900 leading-tight">$103,000</div>
                <div className="flex items-center">
                  <span className="text-green-500 text-base sm:text-lg flex items-center gap-2 font-semibold">
                    <ArrowUpSquare className="w-5 h-5 sm:w-6 sm:h-6" /> 10.74%
                  </span>
                </div>
              </div>
            </div>

            {/* Revenue Chart - Made smaller and more professional */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 mb-8">
              <div className="mb-6">
                <h3 className="text-3xl font-semibold text-gray-900 mb-3">Portfolio Performance</h3>
                <p className="text-gray-500 text-xl">Revenue tracking over time</p>
              </div>
              <div className="w-full max-w-4xl mx-auto" style={{ height: '300px' }}>
                <img src={Graph} alt="Revenue Chart" className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Available Assets */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 space-y-3 sm:space-y-0">
                <h2 className="text-3xl font-bold text-gray-900">Available Assets</h2>
                <button className="text-blue-600 hover:text-blue-700 font-semibold text-lg bg-blue-50 px-6 py-3 rounded-xl hover:bg-blue-100 transition-all">
                  View more markets
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="text-left text-gray-500 text-xl font-semibold">
                      <th className="pb-8 pr-8">Token</th>
                      <th className="pb-8 pr-8">Symbol</th>
                      <th className="pb-8 pr-8">Last Price</th>
                      <th className="pb-8 pr-8">24H Change</th>
                      <th className="pb-8">Market Cap</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-gray-100 hover:bg-gray-50/50 transition-all">
                      <td className="py-8 pr-8">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm">
                            <img src={Bnb} alt="BNB" className="w-full h-full object-cover" />
                          </div>
                          <span className="font-semibold text-2xl">BNB</span>
                        </div>
                      </td>
                      <td className="py-8 pr-8 text-gray-600 font-medium text-xl">BNB</td>
                      <td className="py-8 pr-8 font-bold text-2xl">$41,263,00</td>
                      <td className="py-8 pr-8">
                        <span className="text-green-600  px-4 py-3 rounded-xl text-lg font-semibold flex items-center gap-2 w-fit">
                          <ArrowUpSquare className="w-6 h-6" /> +35.74%
                        </span>
                      </td>
                      <td className="py-8 text-gray-600 font-medium text-xl">$784,393M</td>
                    </tr>
                    <tr className="border-t border-gray-100 hover:bg-gray-50/50 transition-all">
                      <td className="py-8 pr-8">
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm">
                            <img src={Bitcoin} alt="Bitcoin" className="w-full h-full object-cover" />
                          </div>
                          <span className="font-semibold text-2xl">Bitcoin</span>
                        </div>
                      </td>
                      <td className="py-8 pr-8 text-gray-600 font-medium text-xl">BTC</td>
                      <td className="py-8 pr-8 font-bold text-2xl">$41,263,00</td>
                      <td className="py-8 pr-8">
                        <span className="text-green-600  px-4 py-3 rounded-xl text-lg font-semibold flex items-center gap-2 w-fit">
                          <ArrowUpSquare className="w-6 h-6" /> +35.74%
                        </span>
                      </td>
                      <td className="py-8 text-gray-600 font-medium text-xl">$784,393M</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-1 xl:col-span-4 space-y-8">
            {/* Quick Exchange */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Quick Exchange</h3>
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <label className="block text-lg text-gray-500 mb-3 font-medium">Ethereum Price</label>
                  <div className="text-4xl font-bold text-gray-900">$3,110.31</div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-5 border-2 border-gray-200 rounded-2xl hover:border-gray-300 transition-all bg-gray-50/50">
                    <span className="font-semibold text-xl">0.1824</span>
                    <div className="flex items-center space-x-3">
                      <img src={Bitcoin} alt="BTC" className="w-10 h-10 rounded-full" />
                      <span className="font-semibold text-xl">BTC</span>
                      <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <button className="p-4 border-2 border-gray-200 rounded-2xl hover:border-blue-500 bg-white hover:bg-blue-50 transition-all group">
                      <svg className="w-6 h-6 text-blue-600 group-hover:rotate-180 transition-transform duration-300" fill="currentColor" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"></path>
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-5 border-2 border-gray-200 rounded-2xl hover:border-gray-300 transition-all bg-gray-50/50">
                    <input type="text" value="0.1824" className="bg-transparent outline-none font-semibold text-xl flex-1" />
                    <div className="flex items-center space-x-3 ml-4">
                      <img src={Eth} alt="ETH" className="w-10 h-10 rounded-full" />
                      <span className="font-semibold text-xl">ETH</span>
                      <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-5 rounded-2xl font-semibold text-xl hover:from-blue-700 hover:to-blue-800 transform hover:scale-[1.02] transition-all shadow-lg">
                  Swap
                </button>
              </div>
            </div>

            {/* Quick Transfer */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Quick Transfer</h3>
              <div className="flex flex-wrap gap-4 mb-8">
                <img src={Black} alt="Black" className="w-16 h-16 rounded-2xl ring-2 ring-gray-100 hover:ring-blue-300 transition-all cursor-pointer" />
                <img src={Asian} alt="Asian" className="w-16 h-16 rounded-2xl ring-2 ring-gray-100 hover:ring-blue-300 transition-all cursor-pointer" />
                <img src={Hispanic} alt="Hispanic" className="w-16 h-16 rounded-2xl ring-2 ring-gray-100 hover:ring-blue-300 transition-all cursor-pointer" />
                <img src={White} alt="White" className="w-16 h-16 rounded-2xl ring-2 ring-gray-100 hover:ring-blue-300 transition-all cursor-pointer" />
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center hover:bg-gray-200 transition-all cursor-pointer">
                  <svg className="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd"></path>
                  </svg>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-lg text-gray-500 mb-4 font-medium">Amount</label>
                  <input
                    type="text"
                    value="$1,500"
                    className="w-full p-5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-3 focus:ring-blue-500/30 focus:border-blue-500 font-semibold text-xl bg-gray-50/50 transition-all"
                  />
                </div>
                <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-5 rounded-2xl font-semibold text-xl hover:from-blue-700 hover:to-blue-800 transform hover:scale-[1.02] transition-all shadow-lg flex items-center justify-center space-x-3">
                  <span>Transfer</span>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>

            {/* New Cryptocurrency */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-gray-900">New Cryptocurrency</h3>
                <button className="text-blue-600 hover:text-blue-700 text-lg font-semibold bg-blue-50 px-4 py-3 rounded-xl hover:bg-blue-100 transition-all">See all</button>
              </div>
              <div className="flex items-center justify-between p-5 hover:bg-gray-50 rounded-2xl transition-all cursor-pointer group">
                <div className="flex items-center space-x-5">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-sm">
                    <img src={Litecoin} alt="Litecoin" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="font-semibold text-xl text-gray-900">Litecoin</div>
                    <div className="text-lg text-gray-500">Added 2 minutes ago</div>
                  </div>
                </div>
                <svg className="w-7 h-7 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}