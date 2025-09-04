"use client";

import { Book, ShoppingCart, Star, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ChapaPayment from "@/components/ui/chapa-payment";

// Animation styles will be handled with CSS classes

const books = [
  {
    id: 1,
    title: "ሪቫይቫል", // Walking in Faith in Amharic
    description: "በእለታዊ ልምዶች እና በመጽሐፍ ቅዱስ ጥበብ በኩል ከእግዚአብሔር ጋር ያለዎትን ግንኙነት ለማጠናከር አጠቃላይ መመሪያ።",
    price: 299,
    image: "/books/ba1.png",
    category: "መንፈሳዊ እድገት"
  },
  {
    id: 2,
    title: "ባለ ራእይነት - ክፍል 1", // Prayers for the Nations in Amharic
    description: "በዓለም ዙሪያ ያሉ ያልደረሰባቸውን የህዝብ ቡድኖች ለመድረስ ኃይለኛ ጸሎቶች እና የምልጃ ስልቶች።",
    price: 249,
    image: "/books/ba2.png",
    category: "ጸሎት እና ምልጃ"
  },
  {
    id: 3,
    title: "ባለ ራእይነት - ክፍል 2", // Leadership in the Church in Amharic
    description: "ለቤተክርስቲያን አመራር እና ጠንካራ የክርስቲያን ማህበረሰቦችን ለመገንባት የመጽሐፍ ቅዱስ መርሆዎች።",
    price: 329,
    image: "/books/1756707844.png",
    category: "አመራር"
  },
  {
    id: 4,
    title: "የኢትዮጵያ ቤተ ክርስቲያን ተሀድሶ - ቅፅ 1", // Ministry in Action in Amharic
    description: "ከአካባቢያዊ ስራ እስከ ዓለም አቀፍ ተልእኮ ድረስ ለውጤታማ አገልግሎት ስራ ተግባራዊ መመሪያ።",
    price: 349,
    image: "/books/1756707768.png",
    category: "አገልግሎት እና ተልእኮ"
  },
  {
    id: 5,
    title: "የኢትዮጵያ ቤተ ክርስቲያን ተሀድሶ - ቅፅ 2", // Hope for the Hopeless in Amharic
    description: "ያልደረሰባቸው አህዛብ ወደ ክርስቶስ ከመምጣት የሚያነሳሱ የለውጥ ታሪኮች እና ምስክርነቶች።",
    price: 279,
    image: "/books/1756707814.png",
    category: "ምስክርነቶች"
  },
  {
    id: 6,
    title: "የኢትዮጵያ አብያተ - ክርስቲያናት የህብረትና አለምን በወንጌል የመድረስ ጥሪ", // Gospel Foundations in Amharic
    description: "እያንዳንዱ አማኝ ማወቅ ያለበት አስፈላጊ የመጽሐፍ ቅዱስ እውነቶች፣ በተደራሽ እና አሳታፊ ቅርጸት የቀረቡ።",
    price: 199,
    image: "/books/ba3.png",
    category: "የመጽሐፍ ቅዱስ ትምህርት"
  },
  {
    id: 7,
    title: "ቤተ ክርስቲያን ከፓለቲካ ውጭ ናትን?", // Discipleship Journey in Amharic
    description: "እንደ ክርስቶስ ደቀ መዝሙር ለማደግ እና ሌሎችን ደቀ መዝሙር ለማድረግ ደረጃ በደረጃ መመሪያ።",
    price: 259,
    image: "/books/1756707952.png",
    category: "ደቀ መዝሙርነት"
  },
  {
    id: 8,
    title: "ወንጌል እና ባህል", // God's Love Revealed in Amharic
    description: "በመጽሐፍ ቅዱስ እና በግላዊ ማሰላሰል በኩል የእግዚአብሔርን ያልተገደበ ፍቅር ጥልቀት እና ስፋት መመርመር።",
    price: 219,
    image: "/books/book.png",
    category: "መንፈሳዊ ንባብ"
  }
];

export default function Books() {
  const router = useRouter();
  const [selectedBook, setSelectedBook] = useState<typeof books[0] | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePurchase = (bookId: number) => {
    // This will be connected to Chapa payment integration
    console.log(`Purchasing book with ID: ${bookId}`);
    alert("Payment integration will be implemented with Chapa!");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div
            className={`mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-600">
                Our 
              </span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                Books
              </span>
            </h1>
          </div>
          
          <p
            className={`text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Discover our collection of inspiring books designed to strengthen your faith, deepen your understanding of God's word, and equip you for ministry.
          </p>
        </div>
      </section>



      {/* Books Grid */}
      <section className="py-24 px-4 bg-gradient-to-br from-slate-50 via-blue-50/30 to-gray-50 relative">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), 
                             radial-gradient(circle at 75% 75%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)`
          }}></div>
        </div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {books.map((book, index) => (
              <Link
              key={book.id}
              href={`/books/${book.id}`}
              className={`group bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 cursor-pointer block ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${600 + index * 100}ms` }}
            >
                {/* Book Cover */}
                <div className="aspect-[3/4] bg-white flex items-center justify-center p-3 relative">
                  {/* Professional frame effect */}
                  <div className="absolute inset-3 rounded-lg border border-gray-200 shadow-inner"></div>
                  <div className="relative z-10 w-full h-full flex items-center justify-center p-2">
                    <div className="relative w-full h-full bg-gradient-to-br from-gray-50 to-white rounded-md shadow-lg border border-gray-150 overflow-hidden">
                      <Image
                        src={book.image}
                        alt={book.title}
                        width={200}
                        height={250}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {/* Subtle overlay for depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-white/10 opacity-60"></div>
                    </div>
                  </div>
                </div>
                
                {/* Book Details */}
                <div className="p-3">
                  <div className="mb-2">
                    <h3 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2 leading-tight">
                      {book.title}
                    </h3>
                    <p className="text-xs text-blue-600 font-medium uppercase tracking-wide">
                      {book.category}
                    </p>
                  </div>
                  
                  <p className="text-gray-600 text-xs leading-relaxed mb-3 line-clamp-2">
                    {book.description}
                  </p>
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-blue-600">
                      {book.price} <span className="text-xs font-normal text-gray-500">ETB</span>
                    </span>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedBook(book);
                      setShowPayment(true);
                    }}
                    className="w-full bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-700 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-md hover:shadow-blue-500/25 flex items-center justify-center space-x-1 group/btn"
                  >
                    <ShoppingCart className="w-3 h-3 transition-transform group-hover/btn:scale-110" />
                    <span>Buy Now</span>
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto max-w-4xl text-center">
          <div
            className={`transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: `${11 * 100}ms` }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Start Your Spiritual Journey Today
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Each book is carefully crafted to provide you with biblical wisdom, practical guidance, and spiritual encouragement. Join thousands of readers who have been transformed by these powerful resources.
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-100 border border-blue-200">
              <Book className="h-5 w-5 text-blue-600" />
              <span className="text-blue-700 font-medium">
                All books available in multiple formats
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Modal */}
      {showPayment && selectedBook && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => {
                setShowPayment(false);
                setSelectedBook(null);
              }}
              className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
            
            <div className="p-2">
              <ChapaPayment
                bookTitle={selectedBook.title}
                price={selectedBook.price}
                onPaymentSuccess={() => {
                  // Handle successful payment
                  console.log('Payment successful for:', selectedBook.title);
                }}
                onPaymentError={(error) => {
                  // Handle payment error
                  console.error('Payment error:', error);
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}