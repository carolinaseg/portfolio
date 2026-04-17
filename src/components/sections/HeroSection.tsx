import Button from "../ui/Button"

const HeroSection = () => {
  return (
    <section className="px-8 py-24 max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold leading-tight">
          Frontend Engineer
        </h2>

        <p className="text-white/70 mt-4 text-lg">
          React • TypeScript • Accessibility • AI-driven UX
        </p>

        <p className="mt-6 text-white/60 max-w-xl">
          Building accessible, scalable interfaces with modern AI-powered product experiences.
        </p>

        <div className="mt-8 flex gap-4">
          <Button href="#projects" variant="primary">
            View Projects
          </Button>

          <Button to="/contact" variant="secondary">
            Contact
          </Button>
        </div>
      </section>
  )
}
export default HeroSection