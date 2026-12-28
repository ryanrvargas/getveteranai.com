const menu = document.getElementById('menu')
const nav = document.getElementById('nav')
function toggleMenu(show) {
  menu.setAttribute('aria-expanded',String(show))
  nav.classList.toggle('open',show)
}
menu.addEventListener('click',()=>{
  const open=!nav.classList.contains('open')
  toggleMenu(open)
  if(open) nav.querySelector('a').focus({preventScroll:true})
})
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleMenu(false)})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')) {toggleMenu(false);menu.focus()}
})
document.addEventListener('focusin',e=>{if(!e.target.closest('header')) toggleMenu(false)})
for(const section of document.querySelectorAll('.panel')) {
  const dialog=document.createElement('dialog')
  dialog.setAttribute('aria-labelledby',section.id+'-heading')
  section.replaceWith(dialog)
  dialog.append(section)
  const close=section.querySelector('.dismiss')
  close.hidden=false
  close.addEventListener('click',()=>dialog.close())
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close()})
  const search=section.querySelector('input')
  if(search) {
    const places=Array.from(section.querySelectorAll('li'))
    const filter=()=>{
      const term=search.value.trim().toLowerCase().replace(/,? +nc$/,'')
      let count=0
      for(const place of places){
        place.hidden=!place.textContent.toLowerCase().includes(term)
        if(!place.hidden) count++
      }
      section.querySelector('#results').textContent=count===0?'No matching towns.':count===1?'1 location':count+' locations'
    }
    search.addEventListener('input',filter)
    dialog.addEventListener('close',()=>{search.value='';filter()})
    filter()
  }
  for(const trigger of document.querySelectorAll('[data-dialog="'+section.id+'"]')) {
    trigger.addEventListener('click',e=>{
      e.preventDefault()
      dialog.showModal()
      dialog.scrollTop=0
      if(search) search.focus()
    })
  }
}
