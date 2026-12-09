//Store the API's base URL in a constant
const API_BASE= "https://matthew-dean-brown.github.io/lifechoices_api/";

//Use fetch() with .then() to get all books and log them to the console
fetch(`${API_BASE}books`)
    .then(response => {
        if (!response.ok) {
            throw new Error(`not found: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error(error.message);
    });


//Rewrite the same request as an async function using async/awai
async function getBooks() {
    try {
        const response = await fetch(`${API_BASE}books`);
        if (!response.ok) {
            throw new Error(`not found: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error.message);
    }
}

// Fetch a single book by its id and log its title and year using a template literal
async function getBookById(id) {
    try {
        const response = await fetch(`${API_BASE}books/${id}`);
        if (!response.ok) {
            throw new Error(`not found: ${response.status}`);
        }
        const book = await response.json();
        console.log(`Title: ${book.title}, Year: ${book.year}`);
    } catch (error) {
        console.error(error.message);
    }
}

//Check response.ok and throw an error if the request fails (test it with /books/999)

getBookById(999);

//Fetch the authors and the members at the same time using Promise.all()

 Promise.all([
    fetch(`${API_BASE}authors`),
    fetch(`${API_BASE}members`)])
    .then(responses => {
        return Promise.all(responses.map(response => {
            if (!response.ok) {
                throw new Error(`not found: ${response.status}`);
            }
            return response.json();
        }));
    })
        .then (([authors, members]) => {
            console.log("Authors:", authors);
            console.log("Members:", members);
        })
    .catch(error => {
        console.error(error.message);
    });
