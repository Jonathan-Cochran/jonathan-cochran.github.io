(() => {
  const root = document.querySelector('.profile')
  if (!root) return
  const find = selector => root.querySelector(selector)
  const all = selector => [...root.querySelectorAll(selector)]
  const theme = document.querySelector('#theme-toggle')
  theme?.setAttribute('aria-label', 'Toggle light and dark mode')
  document.querySelector('.navbar-brand img')?.setAttribute('alt', '')
  document.querySelector('#navbarContent')?.addEventListener('click', event => {
    if (event.target.closest('a')) bootstrap.Collapse.getInstance(event.currentTarget)?.hide()
  })

  const cards = all('.work-grid article')
  const tags = all('.tags button')
  const reset = find('#reset-tags')
  function filterProjects(tag) {
    for (const card of cards) {
      card.hidden = !!tag && ![...card.querySelectorAll('button')].some(b => b.textContent === tag)
    }
    for (const b of tags) b.setAttribute('aria-pressed', b.textContent === tag)
    reset.hidden = !tag
  }
  for (const b of tags) {
    b.disabled = false
    b.title = 'Filter projects by ' + b.textContent
    b.onclick = () => {
      filterProjects(b.getAttribute('aria-pressed') === 'true' ? '' : b.textContent)
      find('#projects').scrollIntoView()
    }
  }
  if (reset) reset.onclick = () => filterProjects('')
  function revealProject() {
    const card = cards.find(item => '#' + item.id === location.hash)
    if (card?.hidden) {
      filterProjects('')
      card.scrollIntoView()
    }
  }
  window.addEventListener('hashchange', revealProject)
  all('.now a').forEach(link => link.onclick = () => filterProjects(''))

  const chapters = all('.timeline details')
  if (chapters.length) {
    const prev = find('#previous'), next = find('#next'), expand = find('#expand')
    let visible = chapters, active = 0, expanded = false
    function show(index, full = false) {
      active = index
      expanded = full
      chapters.forEach(item => {
        item.hidden = !visible.includes(item)
        item.open = !item.hidden && (full || item === visible[index])
      })
      prev.disabled = full || index === 0
      next.disabled = full || index === visible.length - 1
      expand.hidden = visible.length < 2
      expand.textContent = full ? 'View one chapter' : 'View full timeline'
    }
    find('.categories').hidden = find('.controls').hidden = false
    const categories = all('.categories button')
    for (const b of categories) b.onclick = () => {
      categories.forEach(other => other.setAttribute('aria-pressed', b === other))
      visible = chapters.filter(item => b.textContent === 'All' || b.textContent === item.dataset.category)
      show(0)
    }
    for (const item of chapters) item.querySelector('summary').onclick = event => {
      if (expanded || item.open) return
      event.preventDefault()
      show(visible.indexOf(item))
      item.scrollIntoView({block: 'nearest'})
    }
    function move(index, full) {
      show(index, full)
      visible[index].scrollIntoView({block: 'nearest'})
    }
    prev.onclick = () => move(active - 1)
    next.onclick = () => move(active + 1)
    expand.onclick = () => move(active, !expanded)
    show(0)
  }

  const lab = find('#lab')
  if (lab) {
    const input = find('#lab-headline')
    const buttons = all('.lab-steps button')
    const panels = all('.lab-stage')
    function selectStep(index) {
      panels.forEach((panel, i) => panel.hidden = i !== index)
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index))
    }
    buttons.forEach((button, i) => button.onclick = () => selectStep(i))
    selectStep(0)
    find('.lab-steps').hidden = find('.lab-edit').hidden = false

    function preview() {
      const headline = input.value
      find('#lab-yaml').textContent = JSON.stringify(headline)
      const example = find('#lab-preview')
      example.textContent = headline
      find('#lab-html').textContent = `<div class="headline">${example.innerHTML}</div>`
    }
    input.oninput = preview
    find('.lab-edit button').onclick = () => {
      input.value = input.defaultValue
      preview()
    }
    preview()
  }

  for (const b of all('[data-copy]')) {
    b.hidden = false
    const label = b.textContent
    b.onclick = async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy)
        b.textContent = 'Copied!'
      } catch {
        const range = document.createRange()
        range.selectNodeContents(b.parentNode.querySelector('a'))
        getSelection().removeAllRanges()
        getSelection().addRange(range)
        b.textContent = 'Selected for copying'
      }
      setTimeout(() => b.textContent = label, 2000)
    }
  }

  const dialog = find('dialog')
  const search = find('dialog input')
  const links = all('section[id] > h2, .section-head h2, .work-grid h3, #about h2, #lab h3').map(title => {
    const link = document.createElement('a')
    link.textContent = title.textContent
    link.href = '#' + title.closest('[id]').id
    link.onclick = () => {
      if (reset) filterProjects('')
      dialog.close()
    }
    find('dialog nav').append(link)
    return link
  })
  search.oninput = () => {
    links.forEach(link => link.hidden = !link.textContent.toLowerCase().includes(search.value.trim().toLowerCase()))
    find('dialog p').hidden = links.some(link => !link.hidden)
  }
  search.onkeydown = event => {
    if (event.key === 'Enter') links.find(link => !link.hidden)?.click()
  }
  function jump() {
    search.value = ''
    search.oninput()
    dialog.showModal()
    search.focus()
  }
  if (find('#jump')) {
    find('#jump').hidden = false
    find('#jump').onclick = jump
  }
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault()
      jump()
    }
  })
})()
