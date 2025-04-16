const books = [
  { title: "Titan: The Life of John D. Rockefeller", link: "https://www.amazon.com/Titan-Life-John-Rockefeller-Sr/dp/1400077303" },
  { title: "The Laws of Human Nature", link: "https://www.amazon.com.au/Laws-Human-Nature-Robert-Greene/dp/0525428143" },
  { title: "Undisruptable", link: "https://www.amazon.com.au/Undisruptable-Timeless-business-thriving-non-stop/dp/176104219X" },
  { title: "Leonardo Da Vinci", link: "https://www.amazon.com.au/Leonardo-Vinci-Walter-Isaacson/dp/1501139169/ref=asc_df_1501139169/?tag=googleshopdsk-22&linkCode=df0&hvadid=712275285541&hvpos=&hvnetw=g&hvrand=13913836719418909208&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9071333&hvtargid=pla-524663854506&psc=1&mcid=cc670a8446d532738075414ffd65766d&gad_source=1" },
  { title: "The Innovators", link: "https://www.amazon.com.au/Innovators-Inventors-Hackers-Geniuses-Revolution/dp/1471138801/ref=asc_df_1471138801/?tag=googleshopdsk-22&linkCode=df0&hvadid=712272731659&hvpos=&hvnetw=g&hvrand=10171651941588560312&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9071333&hvtargid=pla-404766180919&psc=1&mcid=bb57f7ce79d1311fbd567fd5b7b8126d&gad_source=1" },
  { title: "Competition Policy", link: "https://www.amazon.com.au/Competition-Policy-Practice-Massimo-Motta/dp/0521016916" },
  { title: "The Mind of a Bee", link: "https://www.amazon.com.au/Mind-Bee-Lars-Chittka/dp/0691180474" },
  { title: "Ideaflow", link: "https://www.amazon.com.au/Ideaflow-Only-Business-Metric-Matters/dp/0593420586" },
  { title: "Intermediate Microeconomics", link: "https://www.amazon.com.au/Intermediate-Microeconomics-Approach-Hal-Varian/dp/0393934241" },
  { title: "Value Proposition Design", link: "https://www.amazon.com.au/Value-Proposition-Design-Products-Customers/dp/1118968050" },
  { title: "Hackers and Painters", link: "https://www.amazon.com.au/Hackers-Painters-Big-Ideas-Computer/dp/1449389554" },
  { title: "Steve Jobs", link: "https://www.amazon.com.au/Steve-Jobs-Walter-Isaacson/dp/8804680245/ref=asc_df_8804680245/?tag=googleshopdsk-22&linkCode=df0&hvadid=712243173492&hvpos=&hvnetw=g&hvrand=6602042776713253667&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9071333&hvtargid=pla-372537246228&psc=1&mcid=f1b5b1eb56c0368fa9760a4d32d465d6&gad_source=1" },
  { title: "A Study in Scarlet", link: "https://www.amazon.com.au/Study-Scarlet-Arthur-Conan-Doyle/dp/0140439080/ref=asc_df_0140439080?mcid=99b6017a4e57397c942ea97450fadfc8&tag=googleshopdsk-22&linkCode=df0&hvadid=712375406138&hvpos=&hvnetw=g&hvrand=5658446754720750651&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9112611&hvtargid=pla-501122439078&psc=1&gad_source=1" },
  { title: "The Book of Roads and Kingdoms", link: "https://www.amazon.com.au/Book-Roads-Kingdoms-Richard-Fidler-ebook/dp/B0B78CWZ91" },
  { title: "The Fabric of Reality", link: "https://www.amazon.com.au/Fabric-Reality-David-Deutsch/dp/0140146903/ref=asc_df_0140146903/?tag=googleshopdsk-22&linkCode=df0&hvadid=712370868602&hvpos=&hvnetw=g&hvrand=12655690240427802175&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9071333&hvtargid=pla-491213628406&psc=1&mcid=7ea3b22134d637e89cf08f78334f9106&gad_source=1" },
  { title: "Mastery", link: "https://www.amazon.com/Mastery-Robert-Greene/dp/014312417X" },
  { title: "The Cold Start Problem", link: "https://www.amazon.com.au/Cold-Start-Problem-Network-Effects/dp/0062969749" },
  { title: "Skunkworks", link: "https://www.amazon.com.au/Skunk-Works-Personal-Memoir-Lockheed/dp/0316743003" },
  { title: "The Book of Five Rings", link: "https://www.amazon.com.au/Book-Five-Rings-Miyamoto-Musashi/dp/1611806402/ref=asc_df_1611806402/?tag=googleshopdsk-22&linkCode=df0&hvadid=712356658775&hvpos=&hvnetw=g&hvrand=15830676487800765340&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9071333&hvtargid=pla-571435358777&psc=1&mcid=a79f4f0d8f6f39cd9b0d2fda871d87eb&gad_source=1" },
  { title: "Economics of Good and Evil", link: "https://www.amazon.com.au/Economics-Good-Evil-Economic-Gilgamesh/dp/019932218X" },
  { title: "The Psychology of Money", link: "https://www.amazon.com.au/Psychology-Money-Timeless-lessons-happiness/dp/1804091049/ref=asc_df_1804091049/?tag=googleshopdsk-22&linkCode=df0&hvadid=712259705004&hvpos=&hvnetw=g&hvrand=3938817484100447399&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9071333&hvtargid=pla-2331232252997&psc=1&mcid=7f75996c780134aea459f9a545def518&gad_source=1" },
];

export default function Recommended() {
  const sortedBooks = books.sort((a, b) => {
    // Remove leading "The" or "A" before sorting
    const titleA = a.title.replace(/^(The|A)\s+/i, "");
    const titleB = b.title.replace(/^(The|A)\s+/i, "");
    return titleA.localeCompare(titleB);
  });

  return (
    <div>
      <main className="flex flex-col items-left justify-left h-screen bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-600">Reading</h1>
        <br />
        <p className="mt-4 text-lg">Here are a few of my favourite books, in alphabetical order.</p>
        <br />
        {sortedBooks.map((book, index) => (
          <div key={index}>
            <a href={book.link} target="_blank" className="text-blue-500 underline">
              <u>{book.title}</u>
            </a>
            <br />
          </div>
        ))}
      </main>
    </div>
  );
}
