// The artwork is traced from the salon's logo and lives in /public/logo.svg.
const Symbol = ({ id, viewBox, className, label }) => (
  <svg
    viewBox={viewBox}
    className={className}
    fill="currentColor"
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
  >
    <use href={`/logo.svg#${id}`} />
  </svg>
)

export const Mark = ({ className, label }) => (
  <Symbol id="mark" viewBox="0 0 644 644" className={className} label={label} />
)

export const Name = ({ className, label }) => (
  <Symbol id="name" viewBox="0 0 1080 270" className={className} label={label} />
)

export const Script = ({ className, label }) => (
  <Symbol id="script" viewBox="0 0 1080 270" className={className} label={label} />
)
