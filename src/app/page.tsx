export default function Home (){
    return(
     <section>
    <nav className="p-5 bg-black flex justify-end items-center">
     <ul className="flex justify-center items-center text-2xl gap-4 text-white">
       <li><a href="/home">Home</a></li>
       <li><a href="/contatos">Contato</a></li>
       <li><a href="/sobre">Sobre</a></li>
       <li><a href="/">Voltar</a></li>
     </ul>
    </nav>
   
    <h1> PAGINA HOME</h1>
    </section>
    );
   }