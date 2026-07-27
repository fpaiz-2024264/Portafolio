import { useEffect, useRef, useState } from 'react'

function ScrollReveal({ children, className = '', as: Component = 'div' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Component ref={ref} className={`${className} ${visible ? 'is-visible' : ''}`}>
      {children}
    </Component>
  )
}

export default ScrollReveal
