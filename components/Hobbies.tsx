import PhotoStack from "./PhotoStack";

const hobbies: {
  title: string;
  imagePaths: (string | null)[];
  captions?: (string | null)[];
}[] = [
  {
    title: "Sunsets",
    imagePaths: [
      "/images/sunsets/IMG_1632.jpg",
      "/images/sunsets/IMG_2432.jpg",
      "/images/sunsets/IMG_2630.jpg",
      "/images/sunsets/IMG_5287.jpg",
      "/images/sunsets/IMG_5772.jpg",
      "/images/sunsets/IMG_7946.jpg",
    ],
  },
  {
    title: "Travel",
    imagePaths: [
      "/images/travel_barcelona.jpg",
      "/images/travel_albania.jpg",
      "/images/london_me.jpg",
      "/images/travel_brazil.jpg",
      "/images/travel_costa_rica.jpg",
      "/images/travel_montreal.jpg",
      "/images/travel_dublin.jpg",
      "/images/travel_italy.jpg",
      "/images/travel_morocco.jpg",
    ],
    captions: [
      "Spain",
      "Albania",
      "England",
      "Brazil",
      "Costa Rica",
      "Canada",
      "Ireland",
      "Italy",
      "Morocco",
    ],
  },
  {
    title: "Food",
    imagePaths: [
      "/images/food_IMG_2726.jpg",
      "/images/food_IMG_1652.jpg",
      "/images/food_IMG_1396.jpg",
      "/images/food_IMG_0877.jpg",
      "/images/food_IMG_0945.jpg",
      "/images/food_IMG_1921.jpg",
    ],
  },
];

export default function Hobbies() {
  return (
    <section id="hobbies" className="pt-28 pb-16 px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16 border-b border-stone-200 pb-8">
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">
            Outside of work
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-900">
            Interests
          </h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {hobbies.map((hobby) => (
            <div key={hobby.title} className="flex flex-col items-center">
              <h3 className="font-serif text-lg font-semibold text-stone-900 mb-4">
                {hobby.title}
              </h3>
              <PhotoStack
                imagePaths={hobby.imagePaths}
                captions={hobby.captions}
                width="w-56"
                align="center"
                dotsGap="mt-8"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
