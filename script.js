const modalConfigs = [
  { openId: 'pelajari1', modalId: 'isiProker1', closeId: 'close1' },
  { openId: 'pelajari2', modalId: 'isiProker2', closeId: 'close2' },
  { openId: 'pelajari3', modalId: 'isiProker3', closeId: 'close3' },
  { openId: 'pelajari4', modalId: 'isiProker4', closeId: 'close4' },
  { openId: 'pelajari5', modalId: 'isiProker5', closeId: 'close5' }
]

modalConfigs.forEach(({ openId, modalId, closeId }) => {
  const openButton = document.getElementById(openId)
  const modal = document.getElementById(modalId)
  const closeButton = document.getElementById(closeId)

  if (!openButton || !modal || !closeButton) {
    return
  }

  openButton.addEventListener('click', () => {
    modal.classList.add('aktif')
  })

  closeButton.addEventListener('click', () => {
    modal.classList.remove('aktif')
  })
})

const navBar = document.getElementById('navMenu')
const bar = document.getElementById('bars')

if (bar && navBar) {
  bar.addEventListener('click', () => {
    navBar.classList.toggle('active')
  })

  document.addEventListener('click', (event) => {
    if (!navBar.contains(event.target) && !bar.contains(event.target)) {
      navBar.classList.remove('active')
    }
  })

  navBar.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navBar.classList.remove('active')
    })
  })
}