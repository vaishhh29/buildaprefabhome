import CountUp from "react-countup";

const stats = [
  { label: "homes & cottages delivered", value: 600, suffix: "+" },
  { label: "Sq Ft manufactured & assembled", value: 300000, suffix: "+" },
  { label: "cities in India covered", value: 50, suffix: "+" },
];

export default function Stats() {
  return (
    <section className="hero-stats-attached">
      <h2 className="hero-stats-title">
        Prefab Modular Homes for Modern Living in India
      </h2>

      <div className="hero-stats-grid">
        {stats.map((item, index) => (
          <div key={index} className="stat-box">
            <h3 aria-label={`${item.value}${item.suffix}`}>
              <CountUp
                end={item.value}
                duration={1.8}
                separator=","
                suffix={item.suffix}
                enableScrollSpy
                scrollSpyOnce
              />
            </h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
    
  );
}
