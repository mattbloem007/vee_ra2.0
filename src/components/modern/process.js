import React from 'react';

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Find Your Ritual",
      description: "Choose the blend that suits your moment: Mood Magick for bright, steady energy, Moon Mylk for calm evenings, or Ritual Roots for a grounding coffee alternative."
    },
    {
      number: "02",
      title: "Prepare Slowly",
      description: "Warm your milk or water, add your blend, and take a moment to prepare it with care. Good things shouldn't be rushed."
    },
    {
      number: "03",
      title: "Savour the Moment",
      description: "Find a quiet spot, take a breath, and sip slowly. Let your daily cup become a small ritual of returning to yourself."
    }
  ];

  return (
    <section className="process">
      <div className="container">
        <div className="process__header">
          <h2 className="process__title">Your Daily Ritual</h2>
          <p className="process__subtitle">
            A slower, gentler rhythm — one cup at a time.
          </p>
        </div>
        <div className="process__steps">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="process-step__number">{step.number}</div>
              <div className="process-step__content">
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__description">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
