import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import type { Book, BookStatus } from "../types/book";
import { supabase } from "../lib/supabase";

interface BookFormProps {
  onBookAdded: (newBook: Book) => void;
}

function AddBookForm({ onBookAdded }: BookFormProps) {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState<BookStatus>("Pending");
  const [publishedDate, setPublishedDate] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);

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
      const { data, error } = await supabase
        .from("books")
        .insert([
          {
            user_id: user.id,
            title: title.trim() || null,
            author: author.trim() || null,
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
    <form onSubmit={handleFormSubmmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter Book Title"
      />
      <input
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Enter Book Author"
      />
      <select
        value={status}
        disabled={isSubmitting}
        onChange={(e) => setStatus(e.target.value as BookStatus)}
      >
        <option value="Pending">Pending</option>
        <option value="Reading">Reading</option>
        <option value="Completed">Completed</option>
      </select>
      <input
        type="date"
        value={publishedDate}
        onChange={(e) => setPublishedDate(e.target.value)}
      />
      <input
        type="text"
        value={coverUrl}
        onChange={(e) => setCoverUrl(e.target.value)}
        placeholder="Enter Cover Url"
      />
      <button type="submit">Add To Your Library</button>
      {formError && <p>Error: {formError}</p>}
    </form>
  );
}

export default AddBookForm;
