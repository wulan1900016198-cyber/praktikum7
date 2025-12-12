import img1 from "../assets/frame 18.png";
import img2 from "../assets/frame 27.png";
import img3 from "../assets/frame 4.png";

function CardGallery() {
  const cards = [
    { img: img1 },
    { img: img2 },
    { img: img3},
  ];

  return (
    <section className="px-6 py-10">
      <h2 className="text-3xl font-bold mb-6">Gallery</h2>

      <div className="flex flex-col gap-6">
        {cards.map((c, i) => (
          <div key={i} className="shadow rounded-xl overflow-hidden bg-white">
            <img
              src={c.img}
              alt={c.title}
              className="w-full h-auto object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold">{c.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CardGallery;
