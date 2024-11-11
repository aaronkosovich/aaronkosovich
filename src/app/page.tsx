import Image from 'next/image';

export const metadata = {
  title: 'Aaron Kosovich',
  description: 'The personal website of Aaron Kosovich',
};

export default function Home() {
  const tumLink = "https://www.tum.de/en/"
  const nextJsLink = "https://nextjs.org"
  const shadcnLink = "https://ui.shadcn.com"
  const reschematicLink = "https://www.reschematic.com"

  return (
    <div>
      <main className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-600">Aaron Kosovich</h1>
        <br></br>
        <p className="mt-4 text-left">
          I currently live in Melbourne and model complex systems. 
          
          <br></br>
          <br></br>

          I grew up in Bunbury, Western Australia and studied economics 
          in Germany at the {' '} 
          <a href={tumLink} target="_blank" className="text-blue-500 underline">
            <b>Technical University of Munich</b>
          </a>. 
          
          <br></br>
          <br></br>
          
          I built this site in an evening using {' '}
          <a href={nextJsLink} target="_blank" className="text-blue-500 underline">
            <b>Next.js</b>
          </a>{' '} and {' '}
          <a href={shadcnLink} target="_blank" className="text-blue-500 underline">
            <b>shadcn</b>
          </a>{' '} components, and will add more content to it over time.

          <br></br>
          <br></br>

          I'm currently building {' '}
          <a href={reschematicLink} target="_blank" className="text-blue-500 underline">
            <b>Reschematic</b>
          </a>
          .
        </p>
        <br></br>
        <br></br>
        <Image
          src = "/images/CloisterAndechs.jpeg"
          alt='AaronKosovich2015'
          width={1086}
          height={722}
          className='rounded-lg'
        />
      </main>
    </div>
  );
}