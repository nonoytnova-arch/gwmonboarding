/*
export default function AnimatedBackground() {
  return (
    <div className="animated-background" aria-hidden="true">
      
      <div className="aurora aurora-one"></div>
      <div className="aurora aurora-two"></div>
      <div className="aurora aurora-three"></div>

      
      <div className="light-orb orb-one"></div>
      <div className="light-orb orb-two"></div>
      <div className="light-orb orb-three"></div>
      <div className="light-orb orb-four"></div>

      
      <div className="background-grid"></div>

      
      <div className="particle particle-one"></div>
      <div className="particle particle-two"></div>
      <div className="particle particle-three"></div>
      <div className="particle particle-four"></div>
      <div className="particle particle-five"></div>
      <div className="particle particle-six"></div>

      
      <div className="background-vignette"></div>
    </div>
  );
}
*/

export default function AnimatedBackground() {
  return (
    <div className="animated-background" aria-hidden="true">

      {/* Ambient lighting */}
      <div className="aurora aurora-one"></div>
      <div className="aurora aurora-two"></div>
      <div className="aurora aurora-three"></div>

      {/* Floating light orbs */}
      <div className="light-orb orb-one"></div>
      <div className="light-orb orb-two"></div>
      <div className="light-orb orb-three"></div>
      <div className="light-orb orb-four"></div>

      {/* Technical grid */}
      <div className="background-grid"></div>

      {/* 24 Floating particles */}
      <div className="particles">
        {Array.from({ length: 24 }, (_, index) => (
          <span
            className="particle"
            key={index}
          ></span>
        ))}
      </div>

      {/* Soft vignette */}
      <div className="background-vignette"></div>

    </div>
  );
}
