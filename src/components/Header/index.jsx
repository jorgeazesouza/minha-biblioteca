import { ButtonFilter } from '../ButtonFilter'
import { Logo } from '../Logo'
import { Search } from '../Search'
import './header.style.css'

export function Header() {
   const buttons = ['Todos', 'Lidos', 'Lendo', 'Quero Ler']

   return(
      <section className="header">
         <Logo/>
         <Search 
            type="text"
            placeholder="Buscar por título, autor ou gênero..."
         />
         <div className="button">
            {buttons.map(function (button) {
               return <ButtonFilter>{button}</ButtonFilter>
            })}
         </div>
      </section>
   )
}