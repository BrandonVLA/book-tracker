import type { Book } from "../types/book";
import { MoreVertical } from "lucide-react";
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
      <div className="relative">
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
        <details className="group absolute right-3 top-3 z-10">
          <summary
            aria-label="Book actions"
            className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-sm transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500 [&::-webkit-details-marker]:hidden"
          >
            <MoreVertical size={20} aria-hidden="true" />
          </summary>
          <div className="absolute right-0 top-full mt-2 min-w-32 rounded-lg border border-stone-200 bg-white p-1 shadow-lg">
            <button
              className="cursor-pointer block w-full rounded-md px-3 py-2 text-left text-sm text-stone-700 hover:bg-stone-300 focus-visible:outline-2 focus-visible:outline-stone-500"
              type="button"
              onClick={(event) => {
                onUpdateBook(book.id);
                event.currentTarget.closest("details")?.removeAttribute("open");
              }}
            >
              Edit
            </button>
            <button
              className="cursor-pointer block w-full rounded-md px-3 py-2 text-left text-sm text-red-700 hover:bg-red-200 focus-visible:outline-2 focus-visible:outline-red-600"
              type="button"
              onClick={(event) => {
                onDeleteBook(book.id);
                event.currentTarget.closest("details")?.removeAttribute("open");
              }}
            >
              Delete
            </button>
          </div>
        </details>
      </div>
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
      </div>
    </article>
  );
}

export default BookCard;
