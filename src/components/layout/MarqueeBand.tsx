import VelocityMarquee from "../animations/VelocityMarquee";

function MarqueeBand() {
  return (
    <div className="marquee-band theme-blue">
      <VelocityMarquee
        text="FULL-STACK DEVELOPER · CLOUD ENGINEER · BUILDING DIGITAL EXPERIENCES"
        baseVelocity={1.4}
      />
    </div>
  );
}

export default MarqueeBand;
