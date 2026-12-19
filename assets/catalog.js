(() => {
  const form = document.querySelector('#filters')
  const cards = [...document.querySelectorAll('#results article')]
  const count = document.querySelector('#count')
  const es = document.documentElement.lang === 'es'
  const normalize = text => text.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
  const items = cards.map(card => ({card, text:normalize(card.dataset.search)}))
  const params = new URLSearchParams(location.search)
  for (const field of form.elements) {
    if (field.name && params.has(field.name)) field.value = params.get(field.name)
  }
  function update() {
    const {q,category,level,minutes} = Object.fromEntries(new FormData(form))
    const words = normalize(q).trim().split(/\s+/)
    let total = 0
    for (const {card,text} of items) {
      const data = card.dataset
      card.hidden = !(words.every(w => text.includes(w)) &&
        (!category || category === data.category) && (!level || level === data.level) &&
        (!minutes || Number(data.minutes) <= Number(minutes)))
      if (!card.hidden) total++
    }
    count.textContent = es ? total + ' de ' + cards.length + ' habilidades' : total + ' of ' + cards.length + ' skills'
    document.querySelector('#empty').hidden = total > 0
    const query = new URLSearchParams()
    for (const [k,v] of new FormData(form)) if (v) query.set(k,v)
    const suffix = query.size ? '?' + query : ''
    document.querySelector('#locale').href = (es ? '/' : '/es/') + suffix + '#catalog'
    if (location.protocol !== 'file:') history.replaceState(null,'',location.pathname + suffix + location.hash)
  }
  form.hidden = false
  form.addEventListener('input',update)
  form.addEventListener('submit',e => { e.preventDefault(); update() })
  form.addEventListener('reset',event => {
    event.preventDefault()
    for (const field of form.elements) if (field.name) field.value = ''
    update()
    form.elements.q.focus()
  })
  update()
})()
