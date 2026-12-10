const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

async function getFantasyBooks() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    const sortedFantasyBooks = data.books
        .filter(book => book.genre === "Fantasy")
        .sort((a, b) => b.rating - a.rating);

    console.log(sortedFantasyBooks);

    const bookPublishedBefore1950 = data.books.find(book => book.year < 1950);
    console.log(bookPublishedBefore1950);
////Use reduce() to work out the average number of pages, rounded to one decimal place

    const totalPages = data.books.reduce((sum, book)=> sum + (book.pages??0), 0)
    const averagePages = data.books.length
    ?Math.round((totalPages / data.books.length)*10) / 10
    : 0;
    console.log(averagePages)

    // Fetch the authors and add an authorName property to each book using its authorId
    const authors = data.authors;

data.books.forEach(book => {
    const author = authors.find(author => author.id === book.authorId);
    book.authorName = author ? author.name : "Unknown";
});

console.log(authors);    // shows the authors array
console.log(data.books); // shows books with authorName

//Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
async function getAuthorBooksFromAll(authorId) {
    const response = await fetch('/authors');
    const authors = await response.json();

    const author = authors.find(a => a.id === authorId);
    if (!author) {
        console.warn(`Author with ID ${authorId} not found.`);
        return [];
    }

    return author.books
        .filter(book => book.title && book.title.trim())
        .map(book => book.title);
        console.log(2)

//Fetch the loans for one member using a query string (/loans?memberId=1) and loghow many books they have borrowed
const memberId = 1;
const memberLoans = data.loans.filter(loan => loan.memberId === memberId);

console.log(`Member ${memberId} has ${memberLoans.length} loan records.`);

}


}

getFantasyBooks().catch(error => console.error(error));

//Use reduce() to work out the average number of pages, rounded to one decimal place


