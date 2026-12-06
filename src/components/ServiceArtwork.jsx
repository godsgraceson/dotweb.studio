const illustrations = {
  web: (
    <div className="service-browser">
      <div className="service-browser-bar"><i /><i /><i /></div>
      <div className="service-browser-page"><span /><span /><span /></div>
    </div>
  ),
  social: (
    <div className="service-posts">
      <span />
      <span />
      <span />
    </div>
  ),
  search: (
    <div className="service-results">
      <div className="service-search-bar"><span /><i /></div>
      <span />
      <span />
      <span />
    </div>
  ),
  strategy: (
    <div className="service-roadmap">
      <span />
      <span />
      <span />
    </div>
  ),
}

export function ServiceArtwork({ visual, icon: Icon }) {
  return (
    <div className={`service-art service-art-${visual}`} aria-hidden="true">
      {illustrations[visual]}
      <span className="service-icon"><Icon size={23} strokeWidth={1.65} /></span>
    </div>
  )
}
