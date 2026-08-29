const bioText =
  "I'm a Computer Science student at Northeastern University, energized by hard problems and good people.";

export default function Bio() {
  return (
    <div className="text-stone-600 leading-relaxed text-lg">
      <p className="animate-fade-up">{bioText}</p>
    </div>
  );
}
