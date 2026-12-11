import './button_filter.style.css'

export function ButtonFilter({ children }) {
   return(
      <button className="filter_item">
         { children }
      </button>
   )
}