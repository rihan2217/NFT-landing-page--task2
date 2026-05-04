import React from "react";
import Card from "./Card";

const TrendingSection = () => {
  const leftArtists = [
    { id: "sebastian", name: "Sebastian", label: "Golden Forest", eth: "2.3 ETH", image:"https://thumbs.dreamstime.com/b/advanced-technology-inspired-visuals-featuring-gradient-glowing-elements-abstract-floating-lines-ai-ganerated-358414930.jpg" },
    { id: "javier", name: "Javier Miranda", label: "Golden Forest", eth: "2.3 ETH", image:"https://png.pngtree.com/thumb_back/fw800/background/20230516/pngtree-3d-animated-model-of-atoms-with-a-black-background-image_2577088.jpg" },
    { id: "miled", name: "Miled Fakurian", label: "Digital Force", eth: "2.3 ETH" ,image:"https://tse2.mm.bing.net/th/id/OIP.8I4xXD78MNniCJRfgl00qgHaEO?r=0&w=996&h=569&rs=1&pid=ImgDetMain&o=7&rm=3"},
  ];

  const rightArtists = [
    { id: "ferhat", name: "Ferhat Deniz", label: "Golden Forest", eth: "2.3 ETH", image:"https://thumbs.dreamstime.com/b/beautiful-golden-flower-background-abstract-259644099.jpg" },
    { id: "polina", name: "Polina Kondrakhova", label: "Golden Forest", eth: "2.3 ETH" ,image:"https://image.lexica.art/md/5e3bc0d0-12ae-47d8-8992-3c133f6a938b" },
    { id: "erick", name: "Erick Butler", label: "Golden Force", eth: "2.3 ETH",image:"https://tse1.mm.bing.net/th/id/OIP.ZdKaYMwzx7Vu5QgDN-32hwHaIU?r=0&w=557&h=626&rs=1&pid=ImgDetMain&o=7&rm=3" },
  ];

  return (
    <div className="relative overflow-hidden px-4 sm:px-6 md:px-10 lg:px-16 pt-10 md:pt-14 pb-14 font-sans max-w-8xl mx-auto">

      <div className="absolute left-0 top-140 w-[200px] h-[300px] md:w-[400px] md:h-[800px] bg-purple-600/70 blur-[100px] rounded-full" />
      <div className="absolute right-0 top-20 w-[400px] h-[400px] md:w-[600px] md:h-[500px] bg-purple-500/70 blur-[100px] rounded-full" />
      <div className="absolute right-0 top-[70vw] w-[400px] h-[400px] md:w-[600px] md:h-[500px] bg-purple-500/70 blur-[100px] rounded-full" />
      {/* Header */}
      <div className="mb-8 md:mb-10 max-w-full z-10">
        <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-extrabold mb-2">
          Trending This Week
        </h2>
        <p className="text-white/40 text-lg sm:text-sm leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing ut labore et dolore .<br/>magna aliqua elit, sed do
          eiusmod tempor incididunt<br/> ut labore et dolore magna aliqua.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 items-center ">
        
        {/* LEFT column */}
        <div className="flex flex-col gap-4 md:mt-14">
          {leftArtists.map((a) => (
            <Card key={a.id} artist={a} />
          ))}
        </div>

        {/* RIGHT column */}
        <div className="flex flex-col gap-4 md:-mt-32">
          {rightArtists.map((a) => (
            <Card key={a.id} artist={a} />
          ))}
          <div className="flex justify-center md:justify-end mt-10">
        <button className="flex items-center gap-2 bg-white text-black text-xs sm:text-sm font-medium px-4 sm:px-5 py-2.5 rounded-full hover:bg-purple-100 transition-colors duration-200">
          Explore More
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
        </div>
        
      </div>

      {/* Explore More */}
      
    </div>
  );
};

export default TrendingSection;