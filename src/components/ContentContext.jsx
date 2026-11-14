import { createContext, useContext } from 'react'
import { defaultContent } from '../data/defaultContent.js'

const ContentContext = createContext(defaultContent)

export const ContentProvider = ({ value, children }) => (
  <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
)

export const useContent = () => useContext(ContentContext)
