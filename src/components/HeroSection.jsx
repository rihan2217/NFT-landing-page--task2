// components/HeroSection.jsx
import React from "react";

const HeroSection = () => {
  return (
    <section className="relative grid md:grid-cols-2 items-center px-6 py-12 md:px-10 md:py-16 gap-10 max-w-7xl mx-auto">
      <div className="absolute left-0 top-0 w-[200px] h-[200px] md:w-[300px] md:h-[300px] bg-purple-600/50 blur-[140px] rounded-full" />
      <div className="absolute right-0 top-10 w-[400px] h-[400px] md:w-[600px] md:h-[500px] bg-purple-500/70 blur-[100px] rounded-full" />
      <div className="text-center md:text-left z-10">
        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
          Discover Rare <br /> Collections Of <br /> Art & NFT’s
        </h1>

        <p className="text-gray-400 mt-6 text-base sm:text-lg">
          Create, Explore, & Collect Digital Art NFTs
        </p>

        <button className="mt-8 bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3 rounded-xl text-white font-semibold text-sm sm:text-base">
          EXPLORE
        </button>

        {/* Stats */}
        <div className="flex flex-wrap justify-center md:justify-start gap-10 mt-16 text-white">
          <div>
            <h2 className="text-3xl font-bold">32k+</h2>
            <p className="text-gray-400 text-sm">Artwork</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold">20k+</h2>
            <p className="text-gray-400 text-sm">Auctions</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold">10k+</h2>
            <p className="text-gray-400 text-sm">Artists</p>
          </div>
        </div>
      </div>
      <div className="relative w-full h-[420px] sm:h-[480px] md:h-[520px] lg:h-[580px]">
        {/* BACK CARD */}
        <div className="absolute left-6 sm:left-6 md:left-14 top-6 sm:top-8 md:top-10 rotate-[-8deg] z-0">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvX7GB4cVkivPiW-fGjzguhllOMDjPsjdWcw&s"
            className="w-[240px] sm:w-[210px] md:w-[240px] lg:w-[260px]
                 h-[220px] sm:h-[300px] md:h-[340px] lg:h-[360px]
                 object-cover border-2 border-white"
          />

          <div className="bg-transparent/70 backdrop-blur-md px-3 py-1 w-full flex justify-between text-white">
            
            <div className="flex items-center gap-2 flex-col">
            
              <img
                src="https://i.pravatar.cc/40"
                className="rounded-full w-7 h-7"
              />
              <div>
                
                <p className="text-xs font-semibold">Laura</p>
                <p className="text-[10px]">0.21 Weth</p>
              </div>
              <div className="mt-2 flex justify-between items-center">
                <p className="text-xs font-semibold">2.8 ETH</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-col">
              <div className="mt-4 text-sm">Remaining Time</div>
              <div className="font-semibold">18h : 57m : 14s</div>
              <button className="mt-2 w-full bg-gray-200 text-black py-1 rounded text-xs">
                
                BID
              </button>
            </div>
          </div>
        </div>

        <div className="absolute right-2 sm:right-4 md:right-0 top-2 sm:top-4 md:top-0 z-10">
          <img
            src="https://static.vecteezy.com/system/resources/previews/020/883/038/non_2x/seamless-pattern-with-colorful-geometric-shapes-abstract-backgrounds-illustration-portrait-background-with-geometric-patterns-such-as-triangles-squares-parallelograms-vector.jpg"
            className="w-[240px] sm:w-[230px] md:w-[270px] lg:w-[300px]
                 h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px]
                 object-cover border-2 border-white"
          />

          <div className="bg-transparent/70 backdrop-blur-md px-3 py-1 w-full flex justify-between text-white">
          
            <div className="flex items-center gap-2 flex-col">
              
              <img
                src="https://i.pravatar.cc/40"
                className="rounded-full w-7 h-7"
              />
              <div>
                <p className="text-xs font-semibold">Laura</p>
                <p className="text-[10px]">0.21 Weth</p>
              </div>
              <div className="mt-2 flex justify-between items-center">
                
                <p className="text-xs font-semibold">2.8 ETH</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-col">
              
              <div className="mt-4 text-sm">Remaining Time</div>
              <div className="font-semibold">18h : 57m : 14s</div>
              <button className="mt-2 w-full bg-gray-200 text-black py-1 rounded text-xs">
                
                BID
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
