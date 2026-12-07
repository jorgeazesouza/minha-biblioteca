import './logo.style.css'

export function Logo() {
   return(
      <div className="logo">
         <img src="./public/logo_icon.png" alt="Logo" />
         <p className="logo_title">Minha<strong className="logo_title-strong">Biblioteca</strong></p>
      </div>
   )
}