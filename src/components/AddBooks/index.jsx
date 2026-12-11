import './add_books.style.css'

export function AddBooks({ children }) {
   return (
      <button className="button">
         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#F3F3F3"><path d="M11,13H5V11h6V5h2v6h6v2H13v6H11V13Z"/></svg>
         { children }
      </button>
   )
}