import { useEffect } from 'react'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | Moin's Style Studio`
      : "Moin's Style Studio | Hair, Beauty & Bridal in Sri Lanka"
  }, [title])
}
