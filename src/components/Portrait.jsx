import { PROFILE } from '../data/portfolio'

export default function Portrait() {
  const [first, middle, last] = PROFILE.name.split(' ')

  return (
    <div className="stage">
      <h1>
        <span className="sr-only">{PROFILE.name}</span>
        <span aria-hidden="true">
          <span className="stage-name name-first">{first}</span>
          <span className="stage-name name-middle">{middle}</span>
          <span className="stage-name name-last">{last}</span>
        </span>
      </h1>
      <img
        src={PROFILE.cutoutUrl}
        alt={`Portrait of ${PROFILE.name} in a navy Universitas Brawijaya blazer`}
        width="1005"
        height="1040"
        fetchPriority="high"
        className="stage-photo"
      />
      <div className="stage-front" aria-hidden="true">
        <span className="stage-name name-last">{last}</span>
      </div>
    </div>
  )
}
