import React from "react";

const ArtworkSection = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-10 py-20 grid md:grid-cols-2 gap-16 items-center overflow-x-hidden">
        
      {/* 🔮 Purple Glow Background */}
        <div className="absolute left-10 top-5 w-[580px] h-[470px] bg-purple-600/70 blur-[100px] rounded-full" />
      

      {/* 🖼️ Image */}
      <div className="flex justify-center md:justify-start z-10">
        <img
          src="https://img.freepik.com/premium-vector/color-bitcoin-electronic-currency-transaction-with-hand-up-concept_1322553-96394.jpg?semt=ais_hybrid&w=740&q=80"
          alt="artwork"
          className="w-[520px] h-[520px] object-cover rounded-2xl shadow-2xl"
        />
      </div>

      {/* 📄 Content */}
      <div className="text-white">

        <h2 className="text-6xl md:text-8xl font-semibold leading-tight">
          Bitcoin <br /> Art Work
        </h2>

        <p className="mt-4 text-gray-400 text-2xl">
          Created by{" "}
          <span className="text-purple-400 font-medium">
            Jonathan Borba
          </span>
        </p>

        {/* 💰 Info Row */}
        <div className="flex items-center gap-10 mt-10">

          {/* Bid */}
          <div>
            <p className="text-gray-400 text-sm">Current Bid</p>
            <p className="text-2xl font-semibold">1.09 ETH</p>
            <p className="text-sm text-gray-500">$1,835</p>
          </div>

          {/* Divider */}
          <div className="w-[1px] h-14 bg-gray-600" />

          {/* Timer */}
          <div>
            <p className="text-gray-400 text-sm">Auction Ends In</p>

            <div className="flex gap-6 mt-2 text-center">
              <div>
                <p className="text-2xl font-semibold">18</p>
                <p className="text-xs text-gray-400">Hours</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">57</p>
                <p className="text-xs text-gray-400">Minutes</p>
              </div>
              <div>
                <p className="text-2xl font-semibold">14</p>
                <p className="text-xs text-gray-400">Seconds</p>
              </div>
            </div>
          </div>

        </div>

        {/* CTA */}
        <button className="mt-10 bg-white text-black px-6 py-3 rounded-lg font-medium flex items-center gap-2 hover:scale-105 transition">
          View Art Work ↗
        </button>

      </div>
    </section>
  );
};

export default ArtworkSection;