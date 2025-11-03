import { useState, useEffect } from "react";

function Books() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null); // For modal

  // Fetch default books when page loads
  useEffect(() => {
    fetchDefaultBooks();
  }, []);

  const fetchDefaultBooks = async () => {
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=subject:fiction&maxResults=10`
    );
    const data = await res.json();
    setBooks(data.items || []);
  };

  const searchBooks = async () => {
    if (!query.trim()) return;
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=12`
    );
    const data = await res.json();
    setBooks(data.items || []);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 font-sans">
      {/* Header */}
      <header className="bg-white shadow-md py-6 mb-10">
        <h1 className="text-4xl font-bold text-center text-blue-600 tracking-wide">
          📚 Book Finder
        </h1>
        <p className="text-center text-gray-500 mt-2">
          Discover your next favorite read
        </p>
      </header>

      {/* Search Bar */}
      <div className="flex justify-center mb-10">
        <div className="flex w-full max-w-md bg-white rounded-full shadow-md overflow-hidden">
          <input
            type="text"
            className="flex-grow px-4 py-2 text-gray-700 focus:outline-none"
            placeholder="Search for books, authors, or topics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={searchBooks}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 font-medium transition-colors"
          >
            Search
          </button>
        </div>
      </div>

      {/* Book Grid */}
      <main className="px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {books.map((book) => {
            const info = book.volumeInfo;
            return (
              <div
                key={book.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-200"
              >
                <div className="relative h-56 bg-gray-100">
                  <img
                    src={
                      info.imageLinks?.thumbnail ||
                      "https://via.placeholder.com/150x200?text=No+Cover"
                    }
                    alt={info.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4 flex flex-col justify-between h-40">
                  <div>
                    <h2 className="text-sm font-semibold text-gray-800 line-clamp-2">
                      {info.title}
                    </h2>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                      {info.authors?.join(", ") || "Unknown Author"}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedBook(info)} // 👈 open modal
                    className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white text-xs py-2 rounded-full transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-lg max-w-lg w-full relative overflow-y-auto max-h-[90vh]">
            {/* Close button */}
            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-xl font-bold"
              onClick={() => setSelectedBook(null)}
            >
              ×
            </button>

            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <img
                  src={
                    selectedBook.imageLinks?.thumbnail ||
                    "https://via.placeholder.com/150x200?text=No+Cover"
                  }
                  alt={selectedBook.title}
                  className="w-40 h-56 object-cover rounded-md shadow"
                />
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800">
                    {selectedBook.title}
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    {selectedBook.authors?.join(", ") || "Unknown Author"}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {selectedBook.publisher
                      ? `${selectedBook.publisher}, ${selectedBook.publishedDate}`
                      : ""}
                  </p>

                  <p className="mt-4 text-sm text-gray-700 leading-relaxed">
                    {selectedBook.description
                      ? selectedBook.description.slice(0, 400) + "..."
                      : "No description available."}
                  </p>

                  {selectedBook.infoLink && (
                    <a
                      href={selectedBook.infoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
                    >
                      View on Google Books
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-16 py-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Book Finder — Powered by Google Books API
      </footer>
    </div>
  );
}

export default Books;
