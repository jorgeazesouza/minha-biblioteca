import './header.style.css'

import { AddBooks } from '../AddBooks'
import { ButtonFilter } from '../ButtonFilter'
import { Logo } from '../Logo'
import { Search } from '../Search'

const buttonFilter = document.querySelectorAll('.filter_item')

buttonFilter.forEach(button => console.log(button.textContent))

export function Header() {
   const buttons = [
      {
         id: 1,
         name: 'Todos'
      },
      {
         id: 2,
         name: 'Lidos'
      },
      {
         id: 3,
         name: 'Lendo'
      },
      {
         id: 4,
         name: 'Quero Ler'
      }
   ]

   return(
      <section className="header">
         <Logo/>
         <Search 
            id="search"
            type="text"
            placeholder="Buscar por título, autor ou gênero..."
         />
         <div className="container_filter">
            {buttons.map(function (button) {
               return( 
                  <ButtonFilter key={button.id}>
                     {button.name}
                  </ButtonFilter>
               )
            })}
         </div>
         <AddBooks>Adicionar Livro</AddBooks>
      </section>
   )
}