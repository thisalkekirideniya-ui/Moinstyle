const baseUrl = (
  import.meta.env.VITE_API_URL
  || (import.meta.env.DEV ? '/api' : 'https://moinstylebackend-new.vercel.app/api')
).replace(/\/+$/, '')

export const apiUrl = (path) => `${baseUrl}/${path.replace(/^\/+/, '')}`
