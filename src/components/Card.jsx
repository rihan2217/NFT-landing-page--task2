function Card({ artist }) {

  return (
    <div
      className="w-full aspect-[3/2]
                rounded-xl overflow-hidden shadow-xl
                cursor-pointer transition-all duration-300
                sm:hover:-translate-y-1 sm:hover:shadow-purple-900/40 z-10"
    >
      {/* INNER CONTENT */}
      <div className="flex flex-col h-full">
        {/* Top text */}
        <div className="px-3 pt-3 pb-2 flex justify-between items-start">
          <div>
            <p className="text-white text-sm font-bold">{artist.name}</p>
            <p className="text-white/35 text-[10px]">{artist.label}</p>
          </div>
          <span className="text-purple-400 text-[10px]">{artist.eth}</span>
        </div>

        {/* Image */}
        <img
          src={artist.image}
          alt={artist.name}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}

export default Card;
