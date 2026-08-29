const bioText =
  "I'm a Computer Science student at Northeastern University who enjoys solving problems that challenge me and creating a community while doing it!";

export default function Bio() {
  return (
    <div className="text-stone-600 leading-relaxed text-lg">
      <p className="animate-fade-up">{bioText}</p>
    </div>
  );
}
