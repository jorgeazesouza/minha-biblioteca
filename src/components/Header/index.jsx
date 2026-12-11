import { useState } from 'react'
import './header.style.css'

import { AddBooks } from '../AddBooks'
import { ButtonFilter } from '../ButtonFilter'
import { Logo } from '../Logo'
import { Search } from '../Search'

const FILTER_BUTTONS = [
   { id: 1, name: 'Todos' },
   { id: 2, name: 'Lidos' },
   { id: 3, name: 'Lendo' },
   { id: 4, name: 'Quero Ler'}
]

export function Header() {
   // Começa com o id: 1 ("Todos") ativo por padrão
   const [activeFilterId, setActiveFilterId] = useState(1)

   return(
      <section className="header">
         <Logo/>
         <Search 
            id="search"
            type="text"
            placeholder="Buscar por título, autor ou gênero..."
         />
         <div className="container_filter">
            {FILTER_BUTTONS.map((button) => {
               const isActive = activeFilterId === button.id

               return (
                  <ButtonFilter
                     key={button.id}
                     isActive={isActive}
                     onClick={() => setActiveFilterId(button.id)}   
                  >
                     {button.name}
                  </ButtonFilter>
               )
            })}
         </div>
         <AddBooks>Adicionar Livro</AddBooks>
      </section>
   )
}