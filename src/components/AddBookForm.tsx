import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import type { Book, BookStatus } from "../types/book";
import { supabase } from "../lib/supabase";

interface BookFormProps {
  onBookAdded: (newBook: Book) => void;
  onBookUpdated: (updatedBook: Book) => void;
  onCancelEdit: () => void;
  editingBook: Book | null;
}

function AddBookForm({
  onBookAdded,
  onBookUpdated,
  onCancelEdit,
  editingBook,
}: BookFormProps) {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<BookStatus>("Pending");
  const [publishedDate, setPublishedDate] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.title);
      setAuthor(editingBook.author);
      setStatus(editingBook.status);
      setPublishedDate(editingBook.published_date ?? "");
      setCoverUrl(editingBook.cover_url ?? "");
    } else {
      setTitle("");
      setAuthor("");
      setStatus("Pending");
      setPublishedDate("");
      setCoverUrl("");
    }
  }, [editingBook]);

  const handleFormSubmmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!user) {
      setFormError("You must be signed in to add a book");
      return;
    }

    if (!title.trim() || !author.trim()) {
      setFormError("Title and Author are required to add a book");
      return;
    }
    setIsSubmitting(true);

    try {
      if (editingBook) {
        const { data, error } = await supabase
          .from("books")
          .update({
            title: title.trim(),
            author: author.trim(),
            status,
            published_date: publishedDate.trim() || null,
            cover_url: coverUrl.trim() || null,
          })
          .eq("id", editingBook.id)
          .select()
          .single();

        if (error) {
          throw error;
        }
        if (data) {
          onBookUpdated(data as Book);
        }
        onCancelEdit();
      } else {
        const { data, error } = await supabase
          .from("books")
          .insert([
            {
              user_id: user.id,
              title: title.trim(),
              author: author.trim(),
              status: status,
              published_date: publishedDate.trim() || null,
              cover_url: coverUrl.trim() || null,
            },
          ])
          .select()
          .single();

        if (error) {
          throw error;
        }
        if (data) {
          onBookAdded(data as Book);
        }
      }

      setTitle("");
      setAuthor("");
      setStatus("Pending");
      setPublishedDate("");
      setCoverUrl("");
    } catch (error) {
      if (error instanceof Error) {
        setFormError(error.message);
      } else if (
        typeof error === "object" &&
        error !== null &&
        "message" in error &&
        typeof (error as { message: unknown }).message === "string"
      ) {
        setFormError((error as { message: string }).message);
      } else {
        setFormError("Could not save the book.Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <form
      className="mb-8 rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
      onSubmit={handleFormSubmmit}
    >
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-stone-900">
          {editingBook ? "Edit Book" : "Add a book"}
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          Keep your reading list up to date.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-sm font-medium text-stone-700">
          Title
          <input
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isSubmitting}
            placeholder="Enter book title"
          />
        </label>
        <label className="space-y-1.5 text-sm font-medium text-stone-700">
          Author
          <input
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
            type="text"
            value={author}
            disabled={isSubmitting}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter book author"
          />
        </label>
        <label className="space-y-1.5 text-sm font-medium text-stone-700">
          Reading status
          <select
            className="cursor-pointer w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
            value={status}
            disabled={isSubmitting}
            onChange={(e) => setStatus(e.target.value as BookStatus)}
          >
            <option value="Pending">Pending</option>
            <option value="Reading">Reading</option>
            <option value="Completed">Completed</option>
          </select>
        </label>
        <label className="space-y-1.5 text-sm font-medium text-stone-700">
          Published date
          <input
            className="cursor-pointer w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
            type="date"
            value={publishedDate}
            disabled={isSubmitting}
            onChange={(e) => setPublishedDate(e.target.value)}
          />
        </label>
        <label className="space-y-1.5 text-sm font-medium text-stone-700 sm:col-span-2">
          Cover image URL
          <input
            className="w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none transition focus:border-amber-600 focus:ring-2 focus:ring-amber-100"
            type="text"
            value={coverUrl}
            disabled={isSubmitting}
            onChange={(e) => setCoverUrl(e.target.value)}
            placeholder="https://..."
          />
        </label>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          className="cursor-pointer rounded-lg bg-amber-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-800 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? editingBook
              ? "Saving Changes"
              : "Adding Book"
            : editingBook
              ? "Save Changes"
              : "Add to your library"}
        </button>
        {editingBook && (
          <button
            className="inline-flex w-full cursor-pointer items-center justify-center rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500 sm:w-auto"
            type="button"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
        {formError && (
          <p className="text-sm text-red-700" role="alert">
            Error: {formError}
          </p>
        )}
      </div>
    </form>
  );
}

export default AddBookForm;
