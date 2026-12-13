import './InfoCard.scss'

export interface InfoCardContent {
  title: string
  description: string
}

interface InfoCardProps extends InfoCardContent {
  index: number
}

export function InfoCard({ title, description, index }: InfoCardProps) {
  return (
    <article className="info-card">
      <span className="info-card__index">0{index + 1}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
