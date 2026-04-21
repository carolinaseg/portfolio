import Button from "../components/ui/Button"
import { useNavigation } from "../hooks/useNavigate";

function Contact() {
  const { goTo } = useNavigation();
  return (
    <section id="contact" className="px-8 py-20 max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold mb-6">Contact</h3>

        <p className="text-white/70 mb-4">
          Open to frontend roles in product-driven teams.
        </p>

        <div className="space-y-2 text-white/60">
          <p>Email: yourmail@example.com</p>
          <p>LinkedIn: /your-profile</p>
          <p>GitHub: /your-github</p>
        </div>

        <div className="mt-8 flex gap-4">
          <Button 
            onClick={() => goTo("/")}
            aria-label="Go back"
            className="p-2 text-white/60 hover:text-pink transition"
            variant="primary"
          >
            Back to Home
          </Button>
        </div>
      </section>
  )
}
export default Contact