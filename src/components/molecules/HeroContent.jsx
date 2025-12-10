import Heading from '../atoms/Heading'
import Paragraph from '../atoms/Paragraph'
import Button from '../atoms/Button'

const HeroContent = () => {
  return (
    <div className="flex flex-col gap-6">
      <Heading>Salut, je suis Chaima GHERIBALLAH</Heading>
      <Paragraph>
        Je suis développeur web passionné, spécialisé en React et Tailwind. Je crée des portfolios modernes et responsives.
      </Paragraph>
      <Button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
        Voir mes projets
      </Button>
    </div>
  )
}

export default HeroContent
