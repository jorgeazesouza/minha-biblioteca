import './title_section.style.css'

export function TitleSection() {
   
   return(
      <section className="title">
         <img src="./public/book-title-icon.jpg" alt="" />
         <div className="title_item">
            <h2 className="title_item-subtitle">Meus Livros</h2>
            <p className="title_item-p">Aqui estão todos os livros da sua biblioteca.</p>
         </div>
      </section>
   )
}
