import './button_filter.style.css'

export function ButtonFilter({ children }) {
   return(
      <button className="button_filter">
         { children }
      </button>
   )
}