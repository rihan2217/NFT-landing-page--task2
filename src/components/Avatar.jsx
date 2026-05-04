function Avatar({ artist }) {
  return (
    <div className="flex flex-col items-center gap-2 w-16 md:w-24 lg:w-36">

      {/* Avatar Image */}
      <div
        className="w-16 h-16 md:w-26 md:h-26 lg:w-36 lg:h-36
                   rounded-full border-2 border-white/20 overflow-hidden
                   shadow-lg hover:scale-105 transition-transform duration-300" >
        <img
          src={artist.img}
          alt={artist.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name */}
      <span className="text-white/80 text-xs md:text-sm lg:text-base text-center leading-tight">
        {artist.name}
      </span>
    </div>
  );
}

export default Avatar;