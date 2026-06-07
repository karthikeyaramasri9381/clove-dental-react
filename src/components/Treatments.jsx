import { treatments } from '../data/siteData.js';

export default function Treatments() {
  return (
    <section className="section" id="treatments">
      <div className="sectionHead left">
        <div>
          <h2>Types of Root Canal Treatments</h2>
          <p>
            We offer specialized root canal treatments tailored to your specific needs,
            using the latest technology for painless procedures.
          </p>
        </div>
        <a href="#pricing">View all services →</a>
      </div>

      <div className="cards three">
        {treatments.map((item) => {
          const Icon = item.icon;

          return (
            <article className="card" key={item.title}>
              <img className="treatImg" src={item.image} alt={item.title} />

              <h3 className="cardTitle">
                <Icon className="treatmentIcon" />
                {item.title}
              </h3>

              <p>{item.text}</p>
              <button>Learn More</button>
            </article>
          );
        })}
      </div>
    </section>
  );
}