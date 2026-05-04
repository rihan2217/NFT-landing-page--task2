import React from "react";
import Avatar from "./Avatar";


function PopularitySection() {

    
const artists = [
  { id: "ferhat",  name: "Ferhat Deniz",   img: "https://th.bing.com/th/id/OIP.E6_B34HHbwOKShlREvIS5wHaLG?w=204&h=306&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", color: "#c8a060" },
  { id: "sebastian", name: "Sebastian",    img: "https://th.bing.com/th/id/OIP.pNIEG5LR-P_bVWBkchoOOwHaLI?w=203&h=306&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", color: "#e070a0" },
  { id: "javier",  name: "Javier Miranda", img: "https://th.bing.com/th/id/OIP.p4g7MLBiJfn7PkAHLojJNQHaLH?w=204&h=306&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", color: "#707080" },
  { id: "erick",   name: "Erick Butler",   img: "https://th.bing.com/th/id/OIP.z_4qPPAHgnXqyMTe96-bdQHaKX?w=208&h=291&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3", color: "#d0a060" },
];



  return (
    <div
  className="font-sans flex justify-center relative max-w-8xl mx-auto">
    <div className="absolute left-20 top-50 w-[200px] h-[300px] md:w-[480px] md:h-[600px] bg-purple-600/70 blur-[100px] rounded-full" />
  {/* CENTER CONTAINER */}
  <div className="w-full max-w-6xl px-6 md:px-10 lg:px-16 py-10 z-10">
      <section className="px-6 pt-8 pb-6">
        <div className="flex items-center justify-between mb-6">
          <h2
            className="text-white font-extrabold md:text-4xl text-3xl"
          >
            Popular Artists
          </h2>
          <button className="flex items-center gap-1.5 bg-white text-black text-[11px] font-semibold px-4 py-2 rounded-full hover:bg-purple-100 transition-colors duration-200">
            View All Artists
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Artists row */}
        <div className="flex gap-4 md:gap-16 md:px-4">
          {artists.map((a) => (
            <Avatar key={a.id} artist={a} />
          ))}
        </div>
      </section>

      <section className="px-6 py-8">
        <div className="flex items-center gap-6">
          <img src="https://as1.ftcdn.net/v2/jpg/05/41/44/38/1000_F_541443806_d8zfuhRVzRQc073gnHsesc91WsAkBU6l.jpg" alt="wave image" className="w-[100px] h-[100px] md:w-[320px] md:h-[320px] object-cover rounded-2xl shadow-2xl"/>

          {/* Text + button */}
          <div className="flex flex-col gap-4">
            <h3
              className="text-white font-extrabold md:text-3xl tex-2xl"
            >
              Join The Community And Get The Best NFT Collection
            </h3>
            <button
              className="self-start text-white text-[11px] font-bold px-5 py-2.5 rounded-full uppercase tracking-widest hover:brightness-125 transition-all duration-200"
              style={{
                background: "linear-gradient(90deg, #8b2cf5 0%, #6b1cd5 100%)",
                boxShadow: "0 4px 20px rgba(100, 30, 220, 0.5)",
              }}
            >
              Join Community
            </button>
          </div>
        </div>
      </section>
    </div>
    </div>
  );
}

export default PopularitySection;