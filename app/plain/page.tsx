import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Hobbies from "@/components/Hobbies";

export const metadata: Metadata = {
  title: "Nicky Mosharaf (plain version)",
};

// Everything from the desktop as one ordinary scrolling page, for quick reads and screen readers.
export default function PlainPage() {
  return (
    <>
      <Navigation />
      <main>
        <About />
        <Experience />
        <Hobbies />
      </main>
    </>
  );
}
