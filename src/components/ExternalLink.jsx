export default function ExternalLink({ href, className = 'text-link', children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  )
}
