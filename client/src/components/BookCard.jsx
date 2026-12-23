export default function BookCard({title, author, year, cover}){
    return (
        <div className="book-card">
            <h3>{title}</h3>
            <p>{author}</p>
            <p>{year}</p>
            <img src={cover} width="500" height="600"></img>
        </div>
    );
}