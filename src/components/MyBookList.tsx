import BookCard from "./BookCard";
import type { Book } from "../types/book";

interface MyBookListProps {
  books: Book[];
  onDeleteBook: (bookId: string) => void;
  onUpdateBook: (bookId: string) => void;
}

function MyBookList({ books, onDeleteBook, onUpdateBook }: MyBookListProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {books.length > 0
        ? books.map((book: Book) => (
            <BookCard key={book.id} book={book} onDeleteBook={onDeleteBook} onUpdateBook={onUpdateBook}/>
          ))
        : "No books added yet. Start now!"}
    </div>
  );
}

export default MyBookList;
