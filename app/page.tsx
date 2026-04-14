import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-6">Hello Next.js!</h1>

    

     
      <Link href="/about" className=" hover:bg-cyan-600  transition-2s duration-500 hover:text-white hover:border-none  text-black font-normal align-center justify-cennter text-center pt-2 w-35 bg-white h-10 text-black rounded-lg  border-2  hover:underline">Go to About</Link> <br />
      <Link href="/contact" className= "text-black transition-2s duration-500 hover:bg-cyan-600 hover:text-white hover:border-none font-normal align-center justify-cennter text-center pt-2 w-35 bg-white h-10 text-black rounded-lg  border-2  hover:underline">Go to Contact</Link>
       </div>
   
  )
}