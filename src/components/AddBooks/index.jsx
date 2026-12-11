import './add_books.style.css'

export function AddBooks({ children }) {
   return (
      <button className="button">
         { children }
      </button>
   )
}