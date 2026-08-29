import Link from "next/link";
import PhotoStack from "./PhotoStack";
import Bio from "./Bio";

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center pt-20 px-8">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-16 w-full">
        <PhotoStack
          imagePaths={["/images/MOSHARAF_NICKY.jpeg", "/images/me_about.jpg"]}
          objectPositions={{ "/images/MOSHARAF_NICKY.jpeg": "center top" }}
          width="w-72 sm:w-80"
          align="center"
        />

        <div className="flex flex-col gap-10 text-center md:text-left">
          <h1 className="font-serif text-6xl sm:text-7xl lg:text-8xl font-semibold leading-none tracking-tight text-stone-900">
            Nicky
            <br />
            <span className="italic text-green">Mosharaf</span>
          </h1>
          <Bio />

          <Link
            href="/experience"
            className="inline-flex items-center gap-2 self-center md:self-start px-8 py-3 bg-green text-white text-sm font-medium tracking-wide hover:bg-green-hover transition-colors duration-200"
          >
            View my experience →
          </Link>
        </div>
      </div>
    </section>
  );
}
