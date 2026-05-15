document.getElementById('search-form').addEventListener('submit', async function(event) {
    event.preventDefault();
    const rawTitle = document.getElementById('book-title').value;
    const formattedTitle = rawTitle.replace(/ /g, '+');
    
    const loadingDiv = document.getElementById('loading');
    const resultsTable = document.getElementById('results-table');
    const resultsBody = document.getElementById('results-body');

    resultsTable.style.display = 'none';
    resultsBody.innerHTML = '';
    loadingDiv.style.display = 'block';

    try {
        const response = await fetch(`https://openlibrary.org/search.json?title=${formattedTitle}`);
        const data = await response.json();
        
        for (const book of data.docs) {
            const row = document.createElement('tr');
            
            const titleCell = document.createElement('td');
            titleCell.innerText = book.title || 'Unknown Title';
            row.appendChild(titleCell);
            
            const authorCell = document.createElement('td');
            authorCell.innerText = book.author_name ? book.author_name.join(', ') : 'Unknown Author';
            row.appendChild(authorCell);
            
            resultsBody.appendChild(row);
        }
        
        resultsTable.style.display = 'table';
    } catch (error) {
        alert("An error occurred");
    } finally {
        loadingDiv.style.display = 'none';
    }
});