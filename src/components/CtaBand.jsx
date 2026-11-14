import Button from './Button.jsx'
import Photo from './Photo.jsx'
import { FadeUp, RevealLines } from './Motion.jsx'

export default function CtaBand({ title = 'Ready for your new look?', text, buttonLabel = 'Book appointment', image = 'studio-03', alt = '' }) {
  return (
    <section className="relative overflow-hidden bg-ink py-[clamp(5rem,16vh,9rem)] text-paper">
      <div className="absolute inset-0">
        <Photo name={image} alt={alt} reveal={false} parallax={9} className="size-full" />
      </div>
      <div className="absolute inset-0 bg-ink/65" />
      <div className="gutter relative text-center">
        <RevealLines lines={[title]} className="display display-2xl" />
        <FadeUp delay={0.15}>
          {text && <p className="mx-auto mt-4 max-w-md leading-relaxed text-paper/80">{text}</p>}
          <div className="mt-8">
            <Button to="/contact" tone="solid">{buttonLabel}</Button>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
