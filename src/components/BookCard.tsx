import type { Book } from "../types/book";
import booksPlaceholder from "../assets/books.png";
interface BookCardProps {
  book: Book;
  onDeleteBook: (bookId: string) => void;
  onUpdateBook: (bookId: string) => void;
}

function BookCard({ book, onDeleteBook, onUpdateBook }: BookCardProps) {
  const statusStyles = {
    Pending: "bg-amber-100 text-amber-800",
    Reading: "bg-sky-100 text-sky-800",
    Completed: "bg-emerald-100 text-emerald-800",
  }[book.status];

  return (
    <article className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-md transition-shadow hover:shadow-lg">
      {book.cover_url ? (
        <img
          className="h-56 w-full bg-stone-100 object-cover"
          src={book.cover_url}
          alt={`Cover of ${book.title}`}
        />
      ) : (
        <div className="flex h-56 items-center justify-center bg-stone-100 p-6">
          <img
            className="h-full max-w-full object-contain"
            src={booksPlaceholder}
            alt="Book cover placeholder"
          />
        </div>
      )}
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="break-words text-lg font-semibold text-stone-900">
              {book.title}
            </h3>
            <p className="mt-1 truncate text-sm text-stone-600">
              {book.author}
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles}`}
          >
            {book.status}
          </span>
        </div>
        {book.published_date && (
          <p className="border-t border-stone-100 pt-3 text-xs text-stone-500">
            Published {book.published_date}
          </p>
        )}
        <div className="flex justify-around">
          {/* BookCard Buttons */}
          <button
            className="btn-warning m-2 w-25"
            type="button"
            onClick={() => onDeleteBook(book.id)}
          >
            Delete
          </button>
          <button
            className="btn-secondary m-2 w-25"
            type="button"
            onClick={() => onUpdateBook(book.id)}
          >
            Edit
          </button>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
