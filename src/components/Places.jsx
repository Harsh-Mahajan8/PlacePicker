export default function Places({ title, subTitle, places, onSelectPlace }) {
  return (
    <div className="border">
      <h2 className="text-cyan-200">{title}</h2>
      {places.length == 0 && subTitle != null && <p>{subTitle}</p>}

      <ul className="flex flex-wrap gap-6">
        {places.map((place) => (
          <li
            key={place.id}
            className="relative hover:opacity-100 hover:shadow-2xl hover:shadow-amber-200
  hover:rotate-2 hover:box-border transition-transform duration-300"
          >
            <button onClick={() => onSelectPlace(place)} className="relative">
              <img
                className={"img"}
                src={place.image.src}
                alt={place.image.alt}
              />
              <h3 className="absolute right-4 mb-3 me-2 text-white bg-black bg-opacity-75 px-2 py-1 rounded">
                {place.title}
              </h3>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
