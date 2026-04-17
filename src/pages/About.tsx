function About() {
  return (
    <section id="about" className="px-8 py-20 max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold mb-6">About</h3>

        <p className="text-white/70 leading-relaxed">
          Frontend engineer focused on scalable UI systems, accessibility, and AI-powered product experiences.
          I build interfaces where usability, clarity and system thinking come first.
        </p>

        <div className="mt-6 flex flex-wrap gap-2 text-sm text-white/60">
          <span>React</span>
          <span>TypeScript</span>
          <span>Accessibility</span>
          <span>Tailwind</span>
          <span>AI APIs</span>
        </div>
      </section>
  )
}
export default About