const reduced = matchMedia('(prefers-reduced-motion: reduce)')
if (!reduced.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      target.classList.add('enter')
      const n = target.querySelector('[data-end]')
      if (!n) continue
      const final = n.textContent, start = performance.now()
      const precision = final.includes('.') ? 1 : 0
      const suffix = final.endsWith('%') ? '%' : ''
      function count(t) {
        const p = Math.min(1, Math.max(0,(t-start)/1250))
        if (p===1 || reduced.matches) { n.textContent=final; return }
        n.textContent = (Number(n.dataset.end)*(1-(1-p)**3)).toFixed(precision)+suffix
        requestAnimationFrame(count)
      }
      count(start)
    }
  }, {rootMargin:'0px 0px -4% 0px'})
  document.querySelectorAll('article,.stats a,.finding figure,.finding .wrap>div,.lesson,#about img').forEach(el=>observer.observe(el))
}
const box=document.querySelector('.case dialog')
if(box && box.showModal){
  document.querySelectorAll('figure a').forEach(a=>a.onclick=e=>{
    e.preventDefault()
    const pic=box.querySelector('img')
    pic.src=a.href
    pic.alt=a.querySelector('img').alt
    box.showModal()
  })
  box.onclick=e=>{if(e.target.tagName!=='IMG')box.close()}
}
