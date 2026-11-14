import { useEffect } from 'react'
import { useContent } from './ContentContext.jsx'

export default function usePageTitle(title) {
  const { site, seo } = useContent()
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : seo.title || site.name
  }, [title, site.name, seo.title])
}
