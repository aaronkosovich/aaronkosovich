import Image from 'next/image';

export const metadata = {
  title: 'Aaron Kosovich',
  description: 'The personal website of Aaron Kosovich',
};

export default function Home() {
  const tumLink = "https://www.tum.de/en/"
  const reschematicLink = "https://www.reschematic.com"

  return (
    <div>
      <main className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-600">Aaron Kosovich</h1>
        <br></br>
        <p className="mt-4 text-left">
          Aaron Kosovich is an Australian economist and software developer.
          
          <br></br>
          <br></br>

          Aaron runs <a href={reschematicLink} target="_blank" className="text-blue-500 underline">
            <b>Reschematic</b>
          </a>, a platform that generates interactive cost-benefit analyses.

          <br></br>
          <br></br>

          He specialised in Consumer Affairs 
          in Germany at the {' '} 
          <a href={tumLink} target="_blank" className="text-blue-500 underline">
            <b>Technical University of Munich</b>.
          </a>
          
          <br></br>
          <br></br>

          For any inquiries please contact: <b>aaron@reschematic.com</b>
        </p>
        <br></br>
        <div className="flex flex-col items-center">
          <Image
            src="/images/aaronkosovich.JPG"
            alt="AaronKosovichCBAForum2025"
            width={1086}
            height={722}
            className=""
          />
        </div>
        <br></br>
        <div className="text-sm text-gray-600">
          <i>Panel discussion on AI and economics at the Economic Society of Australia, 23 Sep 2025.</i>
        </div>
      </main>
    </div>
  );
}