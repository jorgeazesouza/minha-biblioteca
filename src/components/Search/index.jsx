import './search.style.css'

export function Search(props) {
   return (
      <div className="search">
         <img className="search_icon" src="./public/search-icon.png" alt="" />
         <input className="search_input" {...props}/>
      </div>
   )
}