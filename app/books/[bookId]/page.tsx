"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, ShoppingCart, Star, Heart } from "lucide-react";
import ChapaPayment from "@/components/ui/chapa-payment";

// Book data - this should match the data in the main books page
const books = [
  {
    id: 1,
    title: "ሪቫይቫል", // Walking in Faith in Amharic
    description: "በእለታዊ ልምዶች እና በመጽሐፍ ቅዱስ ጥበብ በኩል ከእግዚአብሔር ጋር ያለዎትን ግንኙነት ለማጠናከር አጠቃላይ መመሪያ።",
    fullDescription: "ይህ መጽሐፍ የእምነት ጉዞን በዝርዝር የሚያብራራ ሲሆን፣ በእለታዊ ህይወት ውስጥ እግዚአብሔርን እንዴት እንደምናገለግል እና ከእርሱ ጋር ያለንን ግንኙነት እንዴት እንደምናጠናክር ያስተምራል። መጽሐፉ የተሞላ ነው በተግባራዊ ምክሮች፣ በመጽሐፍ ቅዱስ ጥናቶች እና በግላዊ ማሰላሰል ጥያቄዎች።",
    price: 299,
    image: "/books/ba1.png",
    category: "መንፈሳዊ እድገት",
    author: "GFUNM Ministry",
    pages: 240,
    language: "አማርኛ"
  },
  {
    id: 2,
    title: "ባለ ራእይነት - ክፍል 1", // Prayers for the Nations in Amharic
    description: "በዓለም ዙሪያ ያሉ ያልደረሰባቸውን የህዝብ ቡድኖች ለመድረስ ኃይለኛ ጸሎቶች እና የምልጃ ስልቶች።",
    fullDescription: "ይህ መጽሐፍ ለአህዛብ እና ለያልደረሰባቸው ህዝቦች የሚደረግ ጸሎት ስልቶችን ያስተምራል። በዓለም ዙሪያ ያሉ የተለያዩ ባህሎችን እና ህዝቦችን ለማድረስ የሚረዱ ጸሎት መመሪያዎችን ይዟል።",
    price: 249,
    image: "/books/ba2.png",
    category: "ጸሎት እና ምልጃ",
    author: "GFUNM Ministry",
    pages: 180,
    language: "አማርኛ"
  },
  {
    id: 3,
    title: "ባለ ራእይነት - ክፍል 2", // Leadership in the Church in Amharic
    description: "ለቤተክርስቲያን አመራር እና ጠንካራ የክርስቲያን ማህበረሰቦችን ለመገንባት የመጽሐፍ ቅዱስ መርሆዎች።",
    fullDescription: "ይህ መጽሐፍ የቤተክርስቲያን አመራርን መጽሐፍ ቅዱሳዊ መርሆዎች ያስተምራል። ጠንካራ የክርስቲያን ማህበረሰብ እንዴት እንደሚገነባ እና አመራሮች ምን ዓይነት ባህሪያት ሊኖራቸው እንደሚገባ ያብራራል።",
    price: 329,
    image: "/books/1756707844.png",
    category: "አመራር",
    author: "GFUNM Ministry",
    pages: 260,
    language: "አማርኛ"
  },
  {
    id: 4,
    title: "የኢትዮጵያ ቤተ ክርስቲያን ተሀድሶ - ቅፅ 1", // Ministry in Action in Amharic
    description: "ከአካባቢያዊ ስራ እስከ ዓለም አቀፍ ተልእኮ ድረስ ለውጤታማ አገልግሎት ስራ ተግባራዊ መመሪያ።",
    fullDescription: "ይህ መጽሐፍ የአገልግሎት ስራን በተግባር እንዴት እንደሚከናወን ያስተምራል። ከአካባቢያዊ ማህበረሰብ አገልግሎት ጀምሮ እስከ ዓለም አቀፍ ተልእኮ ድረስ ያሉ የተለያዩ አገልግሎት ዘርፎችን ይሸፍናል።",
    price: 349,
    image: "/books/1756707768.png",
    category: "አገልግሎት እና ተልእኮ",
    author: "GFUNM Ministry",
    pages: 280,
    language: "አማርኛ"
  },
  {
    id: 5,
    title: "የኢትዮጵያ ቤተ ክርስቲያን ተሀድሶ - ቅፅ 2", // Hope for the Hopeless in Amharic
    description: "ያልደረሰባቸው አህዛብ ወደ ክርስቶስ ከመምጣት የሚያነሳሱ የለውጥ ታሪኮች እና ምስክርነቶች።",
    fullDescription: "በዚህ መጽሐፍ ውስጥ የተስፋ አልባነት ሁኔታ ውስጥ የነበሩ ሰዎች እንዴት በእግዚአብሔር ጸጋ ተስፋ እንዳገኙ የሚያሳዩ እውነተኛ ታሪኮች ተካትተዋል። እነዚህ ታሪኮች ለሁሉም አንባቢዎች ተስፋ እና ማበረታቻ ይሰጣሉ።",
    price: 279,
    image: "/books/1756707814.png",
    category: "ምስክርነቶች",
    author: "GFUNM Ministry",
    pages: 220,
    language: "አማርኛ"
  },
  {
    id: 6,
    title: "የኢትዮጵያ አብያተ - ክርስቲያናት የህብረትና አለምን በወንጌል የመድረስ ጥሪ", // Gospel Foundations in Amharic
    description: "እያንዳንዱ አማኝ ማወቅ ያለበት አስፈላጊ የመጽሐፍ ቅዱስ እውነቶች፣ በተደራሽ እና አሳታፊ ቅርጸት የቀረቡ።",
    fullDescription: "የወንጌል መሰረቶች መጽሐፍ የክርስትና እምነትን መሰረታዊ እውነቶች በግልጽ እና በቀላል መንገድ ያስተምራል። ለአዲስ አማኞች እና ለእምነታቸውን ማጠናከር ለሚፈልጉ ሰዎች በጣም ጠቃሚ ነው።",
    price: 199,
    image: "/books/ba3.png",
    category: "የመጽሐፍ ቅዱስ ትምህርት",
    author: "GFUNM Ministry",
    pages: 200,
    language: "አማርኛ"
  },
  {
    id: 7,
    title: "ቤተ ክርስቲያን ከፓለቲካ ውጭ ናትን?", // Discipleship Journey in Amharic
    description: "እንደ ክርስቶስ ደቀ መዝሙር ለማደግ እና ሌሎችን ደቀ መዝሙር ለማድረግ ደረጃ በደረጃ መመሪያ።",
    fullDescription: "የደቀ መዝሙርነት ጉዞ መጽሐፍ እንዴት እንደ እውነተኛ የክርስቶስ ተከታይ እንደምንኖር እና ሌሎችንም እንዴት እንደምናሳድግ ያስተምራል። ደረጃ በደረጃ የተዘጋጀ የእድገት መርሃ ግብር ይዟል።",
    price: 259,
    image: "/books/1756707952.png",
    category: "ደቀ መዝሙርነት",
    author: "GFUNM Ministry",
    pages: 190,
    language: "አማርኛ"
  },
  {
    id: 8,
    title: "ወንጌል እና ባህል", // God's Love Revealed in Amharic
    description: "በመጽሐፍ ቅዱስ እና በግላዊ ማሰላሰል በኩል የእግዚአብሔርን ያልተገደበ ፍቅር ጥልቀት እና ስፋት መመርመር።",
    fullDescription: "ይህ መጽሐፍ የእግዚአብሔርን ፍቅር ጥልቀት እና ስፋት በዝርዝር ያብራራል። በመጽሐፍ ቅዱስ ጥናት እና በግላዊ ማሰላሰል በኩል እግዚአብሔር ለሰው ልጆች ያለውን ያልተገደበ ፍቅር እንዴት እንደምንረዳ ያስተምራል።",
    price: 219,
    image: "/books/book.png",
    category: "መንፈሳዊ ንባብ",
    author: "GFUNM Ministry",
    pages: 170,
    language: "አማርኛ"
  }
];

export default function BookDetail() {
  const params = useParams();
  const router = useRouter();
  const [book, setBook] = useState<typeof books[0] | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const bookId = parseInt(params.bookId as string);
    const foundBook = books.find(b => b.id === bookId);
    setBook(foundBook || null);
    setIsLoading(false);
  }, [params.bookId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">መጽሐፍ አልተገኘም</h1>
          <button
            onClick={() => {
              console.log('Going back to books');
              router.push('/books');
            }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            ወደ መጽሐፍት ገጽ ተመለስ
          </button>
        </div>
      </div>
    );
  }

  const handlePurchase = () => {
    setShowPayment(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-white py-8">
        <div className="container mx-auto px-4">
          <button
            onClick={() => {
            console.log('Back button clicked');
            router.push('/books');
          }}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            ወደ መጽሐፍት ተመለስ
          </button>
        </div>
      </div>

      {/* Book Details */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Book Image */}
          <div className="relative">
            <div className="aspect-[3/4] bg-gradient-to-br from-white to-gray-50/50 flex items-center justify-center p-8 relative overflow-hidden rounded-3xl shadow-xl border border-white/50">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-50/20 to-transparent"></div>
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <Image
                  src={book.image}
                  alt={book.title}
                  width={400}
                  height={500}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>

          {/* Book Information */}
          <div className="space-y-6">
            <div>
              <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
                {book.category}
              </span>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">{book.title}</h1>
              <p className="text-xl text-gray-600 mb-6">{book.description}</p>
            </div>

            {/* Book Details */}
            <div className="grid grid-cols-2 gap-4 py-6 border-t border-b border-gray-200">
              <div>
                <span className="text-sm text-gray-500">ደራሲ</span>
                <p className="font-medium text-gray-800">{book.author}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">ገጾች</span>
                <p className="font-medium text-gray-800">{book.pages}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">ቋንቋ</span>
                <p className="font-medium text-gray-800">{book.language}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">ዋጋ</span>
                <p className="font-bold text-2xl text-blue-600">{book.price} ብር</p>
              </div>
            </div>

            {/* Purchase Button */}
            <div className="space-y-4">
              <button
                onClick={handlePurchase}
                className="w-full bg-blue-600 text-white py-4 px-8 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
              >
                <ShoppingCart className="w-6 h-6" />
                አሁን ግዛ
              </button>
              
              <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="ml-1">5.0 (24 ግምገማዎች)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full Description */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">ስለ መጽሐፉ</h2>
          <div className="bg-gray-50 rounded-2xl p-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              {book.fullDescription}
            </p>
          </div>
        </div>

        {/* Related Books Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">ተዛማጅ መጽሐፍት</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {books
              .filter(b => b.id !== book.id && b.category === book.category)
              .slice(0, 3)
              .map((relatedBook) => (
                <div
                  key={relatedBook.id}
                  onClick={() => router.push(`/books/${relatedBook.id}`)}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105"
                >
                  <div className="p-4">
                    <Image
                      src={relatedBook.image}
                      alt={relatedBook.title}
                      width={200}
                      height={250}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <h3 className="font-semibold text-gray-800 mb-2">{relatedBook.title}</h3>
                    <p className="text-blue-600 font-bold">{relatedBook.price} ብር</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">ክፍያ</h3>
              <button
                onClick={() => setShowPayment(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <ChapaPayment
              price={book.price}
              bookTitle={book.title}
              onPaymentSuccess={() => {
                setShowPayment(false);
                alert('ክፍያ በተሳካ ሁኔታ ተጠናቅቋል!');
              }}
              onPaymentError={(error) => {
                console.error('Payment error:', error);
                alert('ክፍያ ሂደት ላይ ችግር ተፈጥሯል። እባክዎ እንደገና ይሞክሩ።');
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}