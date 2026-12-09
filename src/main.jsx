import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource-variable/jost'
import '@fontsource/mrs-saint-delafield/400.css'
import './index.css'
import App from './App.jsx'
import { ContentProvider } from './components/ContentContext.jsx'
import { defaultContent, withDefaults } from './data/defaultContent.js'
import { addStructuredData } from './data/structuredData.js'
import { apiUrl } from './data/api.js'

// The site's words, prices and photos come from the admin server. If it can't be
// reached in time, the built-in content is shown instead so the site never breaks.
async function loadContent() {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 4000)
  try {
    const response = await fetch(apiUrl('content'), { signal: controller.signal, cache: 'no-store' })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return withDefaults(defaultContent, await response.json())
  } catch {
    return defaultContent
  } finally {
    clearTimeout(timer)
  }
}

loadContent().then((content) => {
  const description = document.querySelector('meta[name="description"]')
  if (description && content.seo?.description) description.setAttribute('content', content.seo.description)
  addStructuredData(content)

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ContentProvider value={content}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ContentProvider>
    </StrictMode>,
  )
})
