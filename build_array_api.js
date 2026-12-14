//// Replace with the base URL from your LMS ("https://matthew-dean-brown.github.io/lifechoices_api/")
const BASE_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// Treat 1 December 2026 as today's date
const TODAY = new Date("2026-12-01T00:00:00");

async function fetchEndpoint(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${endpoint}: ${response.status}`);
  }
  return response.json();
}

async function buildLibraryArrays() {
  try {
    const response = await fetch(BASE_URL);
if (!response.ok) {
  throw new Error(`Failed to fetch library data: ${response.status}`);
}

const { books, authors, members, loans } = await response.json();

    // 1. Empty array + forEach() + push() for { title, genre } objects from books
    const bookSummaries = [];
    books.forEach((book) => {
      bookSummaries.push({
        title: book.title,
        genre: book.genre,
      });
    });

    // 2. Use map() to build an array of member full names
    // (Adjust if your API already provides `member.name`)
    const memberFullNames = members.map((member) =>
      `${member.firstName ?? ""} ${member.lastName ?? ""}`.trim()
    );

    // 3. Build an array of all genres, with no duplicates
    const uniqueGenres = [...new Set(books.map((book) => book.genre).filter(Boolean))];

    // 4. Build an array of books that are out of stock (available is 0)
    const outOfStockBooks = books.filter((book) => book.available === 0);

    // 5. Build an array of overdue loans: not yet returned and due before today (2026-12-01)
    const overdueLoans = loans.filter((loan) => {
      const isNotReturned = !loan.returnedDate && loan.returned !== true;
      const dueDate = new Date(loan.dueDate);
      return isNotReturned && dueDate < TODAY;
    });

    // 6. Combine members and loans to build an array of { name, totalLoans } objects
    const memberLoanCounts = members.map((member) => {
      const fullName =
        member.name ?? `${member.firstName ?? ""} ${member.lastName ?? ""}`.trim();
      const totalLoans = loans.filter(
        (loan) => loan.memberId === member.id || loan.member_id === member.id
      ).length;

      return {
        name: fullName,
        totalLoans,
      };
    });

    // Log results for your instructor demonstration
    console.log("Book Summaries:", bookSummaries);
    console.log("Member Full Names:", memberFullNames);
    console.log("Unique Genres:", uniqueGenres);
    console.log("Out of Stock Books:", outOfStockBooks);
    console.log("Overdue Loans:", overdueLoans);
    console.log("Member Loan Counts:", memberLoanCounts);

    // 7. BONUS: Render an HTML list on the web page using template literals
    renderOutOfStockList(outOfStockBooks);
  } catch (error) {
    console.error("Error building library arrays:", error);
  }
}

function renderOutOfStockList(booksList) {
  const container = document.getElementById("output");
  if (!container) return;

  const listItems = booksList
    .map((book) => `<li>${book.title} (${book.genre})</li>`)
    .join("");

  container.innerHTML = `
    <h2>Out of Stock Books</h2>
    <ul>${listItems || "<li>None</li>"}</ul>
  `;
}

buildLibraryArrays();