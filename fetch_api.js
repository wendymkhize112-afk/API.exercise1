// TODO: Store the API's base URL in a constant

const API_BASE_URL = 'https://matthew-dean-brown.github.io/lifechoice-api/';

// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(`${API_BASE_URL}/books`)
    .then(response => response.json())
    .then(data => console.log(data.books))
// TODO: Rewrite the same request as an async function using async/await
async function fetchBooks() {
    try {
        const response = await fetch(`${API_BASE_URL}/books`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data.books);
    } catch (error) {
        console.error('Failed to fetch books:', error);
    }
}
// TODO: Fetch a single book by its id and log its title and year using a template literal
async function fetchBook(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/books/${id}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(`Title: ${data.title}, Year: ${data.year}`);
    } catch (error) {
        console.error(`Failed to fetch book with id ${id}:`, error);
    }
}        
// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
async function getBook() {
    try {
        const response = await fetch(`${API_BASE_URL}/books/999`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Failed to fetch book:', error);
    }
}
// TODO: Wrap your requests in try...catch and log a friendly error message
async function getBooks() {
    try {
        const response = await fetch(`${API_BASE_URL}/books`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data.books);
    } catch (error) {
        console.error('Failed to fetch books:', error);
    }
}
// TODO: Fetch the authors and the members at the same time using Promise.all()
async function getBook() {
    try {
        const [authorsResponse, membersResponse] = await Promise.all([
            fetch(`${API_BASE_URL}/authors`),
            fetch(`${API_BASE_URL}/members`)
        ]);
        const [authorsData, membersData] = await Promise.all([
            authorsResponse.json(),
            membersResponse.json()
        ]);
        console.log('Authors:', authorsData);
        console.log('Members:', membersData);
    } catch (error) {
        console.error('Failed to fetch authors and members:', error);
    }
}