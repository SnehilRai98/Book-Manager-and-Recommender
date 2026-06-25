import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import BackButton from "../components/BackButton";
import Spinner from "../components/Spinner";

const ShowBook = () => {
  const [book, setBook]               = useState({});
  const [recommendations, setRecs]   = useState([]);
  const [loading, setLoading]         = useState(true);
  const [recsLoading, setRecsLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    // Fetch the book details
    axios
      .get(`http://localhost:5555/books/${id}`)
      .then((response) => {
        setBook(response.data);
        // Once we have the book, fetch recommendations
        fetchRecommendations(id);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const fetchRecommendations = (bookId) => {
    setRecsLoading(true);
    axios
      .get(`http://localhost:5555/recommend/${bookId}`)
      .then((res) => setRecs(res.data.recommendations || []))
      .catch(console.error)
      .finally(() => setRecsLoading(false));
  };

  return (
    <div className="min-h-screen bg-[#f7f1e8] py-10 px-6 font-serif">
      <BackButton />

      <h1 className="text-4xl font-bold text-center text-[#4b3d2c] mb-10 drop-shadow">
        📖 Book Details
      </h1>

      {loading ? (
        <div className="flex justify-center py-10"><Spinner /></div>
      ) : (
        <>
          {/* Book detail card */}
          <div className="max-w-3xl mx-auto bg-[#fffaf3] border border-[#d5c1a1] rounded-3xl shadow-lg p-10">
            <p className="text-center italic text-[#6b5a47] text-lg mb-8">
              "Every book is a world. Here's the story behind this one."
            </p>

            <div className="space-y-5">
              {[
                ["ID",           book.id],
                ["Title",        book.title],
                ["Author",       book.author],
                ["Publish Year", book.publishYear],
                ["Category",     book.category],
                ["Pages",        book.pages ?? "—"],
                ["Added on",     book.createdAt && new Date(book.createdAt).toLocaleString()],
                ["Updated on",   book.updatedAt && new Date(book.updatedAt).toLocaleString()],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between text-lg border-b border-[#e9ddc9] pb-3">
                  <span className="font-semibold text-[#4b3d2c]">{label}:</span>
                  <span className="text-[#6b5a47]">{value}</span>
                </div>
              ))}

              {book.description && (
                <div className="pt-4">
                  <p className="font-semibold text-[#4b3d2c] mb-2">Description:</p>
                  <p className="text-[#6b5a47] leading-relaxed italic">{book.description}</p>
                </div>
              )}
            </div>
          </div>

          {/* ── Recommendations Section ── */}
          <div className="max-w-3xl mx-auto mt-12">
            <h2 className="text-2xl font-bold text-[#4b3d2c] mb-6 text-center">
              📚 You Might Also Like
            </h2>

            {recsLoading ? (
              <div className="flex justify-center py-6"><Spinner /></div>
            ) : recommendations.length === 0 ? (
              <p className="text-center text-[#8a7860] italic">
                Add more books to your library to get recommendations.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {recommendations.map((rec) => (
                  <Link
                    key={rec.id}
                    to={`/books/details/${rec.id}`}
                    className="bg-[#fffaf3] border border-[#d5c1a1] rounded-2xl p-5 shadow hover:shadow-lg transition-all flex flex-col gap-1"
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-[#4b3d2c] text-lg leading-tight">{rec.title}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-[#e8dcc5] text-[#4b3d2c] ml-2 shrink-0">
                        {Math.round(rec.similarity_score * 100)}% match
                      </span>
                    </div>
                    <span className="text-[#6b5a47] text-sm">{rec.author}</span>
                    <span className="text-xs px-2 py-1 rounded-full bg-[#f0e8d8] text-[#6b5a47] self-start mt-1">
                      {rec.category}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ShowBook;
