import FeaturedProject from './FeaturedProject'
import ProjectGrid from './ProjectGrid'
import { Section } from './ui'

export default function Work() {
  return (
    <Section id="work" index="01" title="Work" aside="A featured research project, then a few things built around it.">
      <FeaturedProject />
      <ProjectGrid />
    </Section>
  )
}
