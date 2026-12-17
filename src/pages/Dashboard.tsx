import { useState, useEffect } from "react";
import type { Book } from "../types/book";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import MyBookList from "../components/MyBookList";
import AddBookForm from "../components/AddBookForm";

function Dashboard() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingBook, setEditingBook] = useState<Book | null>(null);

  const { user } = useAuth();

  useEffect(() => {
    setError(null);
    const fetchBooks = async () => {
      if (!user) {
        setIsLoading(false);
        return;
      }
      try {
        setIsLoading(true);
        const { data, error } = await supabase
          .from("books")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (error) {
          setError(error.message);
        } else {
          setBooks((data as Book[]) ?? []);
        }
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong loading your books...",
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchBooks();
  }, [user]);

  const handleDeleteBook = async (bookId: string) => {
    try {
      setError(null);
      const bookToDelete = books.find((book) => book.id === bookId);
      const confirmed = window.confirm(
        `Are you sure you want to delete ${bookToDelete?.title ?? "this book"} from your library?`,
      );

      if (!confirmed) return;

      const { error } = await supabase.from("books").delete().eq("id", bookId);
      if (error) throw error;

      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== bookId));

      if (editingBook?.id === bookId) {
        setEditingBook(null);
      }
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong deleting the book...",
      );
    }
  };

  const bookToEdit = (bookId: string) => {
    const selectedBook = books.find((book) => book.id === bookId);
    if (selectedBook) {
      setEditingBook(selectedBook);
    }
  };

  const handleBookUpdated = (updatedBook: Book) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === updatedBook.id ? updatedBook : book,
      ),
    );
  };

  const handleCancelEdit = () => {
    setEditingBook(null);
  };
  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <section>
        {/* Conditional States */}
        {isLoading && <p>Placing your Books on the Library...</p>}
        {error && !isLoading && <p>Error ID:{error}</p>}
        {books.length === 0 && !isLoading && !error && (
          <p>Add your First Book to your Library :)</p>
        )}
        {/* MyBookList Component */}
        <AddBookForm
          onBookAdded={(newBook) =>
            setBooks((prevBooks) => [newBook, ...prevBooks])
          }
          onBookUpdated={handleBookUpdated}
          onCancelEdit={handleCancelEdit}
          editingBook={editingBook}
        />
        <MyBookList
          books={books}
          onDeleteBook={handleDeleteBook}
          onUpdateBook={bookToEdit}
        />
      </section>
    </main>
  );
}

export default Dashboard;
