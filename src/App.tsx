import { useEffect, useState } from 'react';
import './App.css';

interface ClienteProps{
  id:number;
  nome:string;
  frequencia:string;

}


function App() {

  const[clientes,setClientes]=useState<ClienteProps[]>(()=>{
    const clientesSalvos = localStorage.getItem("@clientes")

      if (clientesSalvos) {
               
       return JSON.parse(clientesSalvos) as ClienteProps[]
       
      }

      return []
  });
  const[nome,setNome] = useState("");

  useEffect(()=>{

    localStorage.setItem("@clientes",JSON.stringify(clientes))

  },[clientes])




  function adicionar() {
    
    if (nome==="") {
      return
    }

    const cliente:ClienteProps ={
      id:Date.now(),
      nome:nome,
      frequencia:"1"
    }
    setClientes([...clientes,cliente])
    setNome("")
    
  }

  function editandoNome(id:number,nomeNovo:string) {

    let clienteEditado = clientes.map((item) => {
      if (item.id === id) {
        return{...item,nome:nomeNovo}
      }
      return item
    })

    setClientes(clienteEditado)
    
  }

  function editandoQuantidade(id:number,quantidadeNova:string) {
    

    let clienteEditado = clientes.map((item) => {
      if (item.id === id) {
        if (quantidadeNova=== "") {
          return{...item,frequencia:""}
        }
        return{...item,frequencia:quantidadeNova}
      }
      return item
    })

    
    ordem(clienteEditado)
  }

  const ordem = (cliente:ClienteProps[]) =>{
    const ordenados = [...cliente].sort((a,b)=>(Number(b.frequencia) - Number(a.frequencia)))

    setClientes(ordenados)
  }

  function excluir(id:number){

    let novaLista = clientes.filter(item => item.id !== id)
    
    setClientes(novaLista)
  }

 

    


  console.log(clientes)


  return (
    <div className='bg-[#16171d]  min-h-screen'>
      <main className=' flex flex-col pt-9 items-center min-h-screen' >
        <h1 className='text-[#efc847] mb-4 font-bold text-2xl flex'> <img src="acai.png" alt="icone açai" className='w-7'/>Meus clientes</h1>
        <section className='w-11/12 max-w-96 border border-[#101410] bg-[#2f303a80] shadow-2xl  shadow-black flex flex-col p-2 rounded-md'>

          <div className='m-auto mb-5'>

            <form onSubmit={(e)=>{e.preventDefault(); adicionar() }}>
              <input type="text" className='w-3xs pl-2 rounded-l-lg p-1.5 bg-[#16171d] text-[#f3f4f6] outline-none' value={nome} onChange={(e)=>setNome(e.target.value)} placeholder='novo cliente'/>

            <button type='submit' className='rounded-r-lg'><i className='bi bi-plus bg-[#1e531f] text-[#55a630] border p-1.5 rounded-r-lg cursor-pointer'></i></button>
            </form>

          </div>

          <div className='border-b-2 border-b-[#16171d]'></div>

            {clientes.length === 0 ?"" :  clientes.map((item)=>(
            <div key={item.id} tabIndex={0} className='rounded-md border p-0.5 mt-5 bg-[#16171d] w-80 max-w-96 m-auto focus-within:ring-2 focus-within:ring-[#c084fc]/60' >
            <input type="number" className='border-r-[#2e303a] border-r w-12 text-[#f3f4f6] bg-[#16171d] pl-1 outline-none' value={item.frequencia} onChange={(e)=>editandoQuantidade(item.id,e.target.value)}/>

            <input type="text" className='p-1.5 bg-[#16171d] text-[#f3f4f6] outline-none w-60'value={item.nome} onChange={(e)=>editandoNome(item.id,e.target.value)}/>

            <button onClick={()=>excluir(item.id)} className='pr-1'><i className="cursor-pointer bi bi-trash text-[#c084fc] text-lg"></i></button>
          </div>
          ))}

        </section>
      </main>
    </div>
  )
}

export default App
