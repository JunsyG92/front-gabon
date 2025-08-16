import { onMounted } from 'vue'

export function useMeta(meta) {
  onMounted(() => {
    // Update title
    if (meta.title) {
      document.title = meta.title
    }

    // Update or create meta tags
    const updateMetaTag = (name, content, property = false) => {
      if (!content) return
      
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`
      let tag = document.querySelector(selector)
      
      if (!tag) {
        tag = document.createElement('meta')
        if (property) {
          tag.setAttribute('property', name)
        } else {
          tag.setAttribute('name', name)
        }
        document.head.appendChild(tag)
      }
      
      tag.setAttribute('content', content)
    }

    // Standard meta tags
    updateMetaTag('description', meta.description)
    updateMetaTag('keywords', meta.keywords)
    updateMetaTag('author', meta.author)
    updateMetaTag('robots', meta.robots || 'index, follow')
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0')

    // Open Graph tags
    updateMetaTag('og:title', meta.title, true)
    updateMetaTag('og:description', meta.description, true)
    updateMetaTag('og:type', meta.type || 'website', true)
    updateMetaTag('og:url', meta.url || window.location.href, true)
    updateMetaTag('og:image', meta.image, true)
    updateMetaTag('og:site_name', meta.siteName || 'Vue Project', true)

    // Twitter Card tags
    updateMetaTag('twitter:card', meta.twitterCard || 'summary_large_image')
    updateMetaTag('twitter:title', meta.title)
    updateMetaTag('twitter:description', meta.description)
    updateMetaTag('twitter:image', meta.image)

    // Canonical URL
    if (meta.canonical) {
      let canonical = document.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', meta.canonical)
    }

    // Language
    if (meta.lang) {
      document.documentElement.setAttribute('lang', meta.lang)
    }
  })
}