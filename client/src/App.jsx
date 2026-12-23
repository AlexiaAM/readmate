import books from "./data/books";
import BookCard from "./components/BookCard";

export default function(){
  return (
    <div>
      <h1>Readmate</h1>
      {books.map((book) => (
        <BookCard key={book.id} title={book.title} author={book.author} year={book.year} cover={book.cover}/>
      ))}
    </div>
  );
}