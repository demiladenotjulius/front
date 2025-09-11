import React from 'react';
import { Link } from "react-router-dom";
import Bitcoin from "../assets/Bitcoin.svg"
import Bnb from "../assets/Bnb.svg"
import Eth from "../assets/Eth.svg"
import { Wallet, ArrowUpSquare, ArrowDownSquare } from "lucide-react";
import { BiLogOut } from "react-icons/bi";
import Trend from "../assets/Trend.svg"
import Desk from "../assets/Desk.svg"
import Icon from "../assets/Icon.png"
import Market from "../assets/Market.svg"
import Shiba from "../assets/Shiba.svg"
import Tether from "../assets/Tether.svg"
import Solona from "../assets/Solona.svg"
import Terra from "../assets/Terra.svg"
import Cardano from "../assets/Cardano.svg"

const Assets = () => {
  const assets = [
    { name: 'Bitcoin',  symbol: 'BTC', value: '$23,3B', percentage: 71.68, icon: <img src={Bitcoin}  className='w-16 h-16' /> },
    { name: 'Ethereum', symbol: 'ETH', value: '$23,3B', percentage: 71.68,  icon: <img src={Eth} className='w-16 h-16' /> },
    { name: 'Shiba', symbol: 'SHIB', value: '$23,3B', percentage: 71.68,  icon: <img src={Shiba} className='w-16 h-16'  /> },
    { name: 'Solona', symbol: 'SOL', value: '$23,3B', percentage: 71.68,  icon: <img src={Solona} className='w-16 h-16'/> },
    { name: 'Tether', symbol: 'USDT', value: '$23,3B', percentage: 71.68,  icon: <img src={Tether} className='w-16 h-16' /> }
  ];

  const availableAssets = [
    { name: 'BNB', symbol: 'BNB', price: '$41,263.00', change: '+35.74%', marketCap: '$784,393M',  icon : <img src={Bnb} className='w-16 h-16' /> },
    { name: 'Bitcoin', symbol: 'BTC', price: '$41,263.00', change: '+35.74%', marketCap: '$784,393M',  icon: <img src={Bitcoin} className='w-16 h-16' /> },
    { name: 'Ethereum', symbol: 'ETH', price: '$41,263.00', change: '+35.74%', marketCap: '$784,393M',  icon: <img src={Eth} className='w-16 h-16' /> },
    { name: 'Terra', symbol: 'LUNA', price: '$41,263.00', change: '+35.74%', marketCap: '$784,393M',  icon: <img src={Terra} className='w-16 h-16' /> },
    { name: 'Cardano', symbol: 'ADA', price: '$41,263.00', change: '+35.74%', marketCap: '$784,393M',  icon: <img src={Cardano} className='w-16 h-16' /> }
  ];



  return (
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
        
                    <Link to="/assets" className="flex items-center py-5 px-6  text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:text-white  hover:bg-gray-50/80 rounded-xl transition-all duration-200 hover:transform hover:scale-[1.02]">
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

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* My Assets */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">My Assets</h2>
              <div className="space-y-6">
                {assets.map((asset, index) => (
                  <div key={index} className="flex items-center justify-between hover:bg-gray-50/50 p-3 rounded-xl transition-all">
                    <div className="flex items-center space-x-4">
                      <div className={`w-16 h-16 flex items-center justify-center text-white font-bold `}>
                       {asset.icon}
                      </div>
                      <span className="font-semibold text-xl text-gray-800">{asset.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-xl text-gray-900">{asset.value}</div>
                      <div className="text-lg text-gray-500">{asset.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl mt-8 hover:from-blue-700 hover:to-blue-800 transition-all font-semibold text-lg shadow-lg transform hover:scale-[1.02]">
                View All
              </button>
              
              {/* Quick Transfer */}
              <div className="mt-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Transfer</h3>
                <div className="mb-6">
                  <label className="block text-lg text-gray-600 mb-3">Amount</label>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3  rounded-xl px-4 py-3">
                      <div className="w-8 h-8  rounded-full flex items-center justify-center text-white text-lg font-bold">
                        <img src={Bitcoin} className='w-8 h-8' />
                      </div>
                      <span className="text-lg font-medium">BTC</span>
                    </div>
                    <input
                      type="text"
                      placeholder="0.00000000"
                      className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-right text-lg focus:outline-none focus:ring-3 focus:ring-blue-500/30 focus:border-blue-500"
                    />
                  </div>
                </div>
                <Link to="/purchase">
                   <button className="w-full bg-gradient-to-r cursor-pointer from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all font-semibold text-lg shadow-lg transform hover:scale-[1.02]">
                  Buy Asset
                </button>
                </Link>
             
              </div>
            </div>
          </div>

          {/* Market Overview */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Market Overview</h2>
              </div>
              <div className="w-full max-w-full">
                <img src={Market} alt="Market Chart" className="w-full h-auto object-contain rounded-2xl" />
              </div>
            </div>

            {/* Available Assets Table */}
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 space-y-3 sm:space-y-0">
                <h2 className="text-3xl font-bold text-gray-900">Available Assets</h2>
                <button className="text-blue-600 hover:text-blue-700 font-semibold text-lg bg-blue-50 px-6 py-3 rounded-xl hover:bg-blue-100 transition-all">
                  View more markets
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                  <thead>
                    <tr className="text-left text-gray-500 text-xl font-semibold border-b border-gray-200">
                      <th className="pb-8 pr-8">Token</th>
                      <th className="pb-8 pr-8">Symbol</th>
                      <th className="pb-8 pr-8">Last Price</th>
                      <th className="pb-8 pr-8">24H Change</th>
                      <th className="pb-8">Market Cap</th>
                    </tr>
                  </thead>
                  <tbody className="text-lg">
                    {availableAssets.map((asset, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50/50 transition-all">
                        <td className="py-8 pr-8">
                          <div className="flex items-center space-x-4">
                            <div className={`w-16 h-16  flex items-center justify-center text-white font-bold shadow-lg`}>
                              {asset.icon}
                            </div>
                            <span className="font-semibold text-2xl text-gray-800">{asset.name}</span>
                          </div>
                        </td>
                        <td className="py-8 pr-8 text-gray-600 font-medium text-xl">{asset.symbol}</td>
                        <td className="py-8 pr-8 font-bold text-2xl text-gray-900">{asset.price}</td>
                        <td className="py-8 pr-8">
                          <div className="flex items-center text-green-600 gap-2">
                            <ArrowUpSquare className="w-6 h-6" />
                            <span className="font-semibold text-lg">{asset.change}</span>
                          </div>
                        </td>
                        <td className="py-8 text-gray-600 font-medium text-xl">{asset.marketCap}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Assets;