import './button_filter.style.css'

export function ButtonFilter({ children, isActive, onClick }) {
   return(
      <button 
         type="button"
         onClick={onClick}
         className={`filter_item ${isActive ? "active" : ""}`}
      >
         { children }
      </button>
   )
}