document.addEventListener('DOMContentLoaded', () => {
    const filterContainer = document.getElementById('filter-container');
    const notesContainer = document.getElementById('notes-container');

    // Extract unique categories
    const categories = ['All', ...new Set(notesData.map(note => note.category))];

    // Render Filter Buttons
    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${category === 'All' ? 'active' : ''}`;
        btn.textContent = category;
        btn.dataset.category = category;

        btn.addEventListener('click', () => {
            // Update active state
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter notes
            renderNotes(category);
        });

        filterContainer.appendChild(btn);
    });

    // Search Functionality
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        renderNotes('All', searchTerm);

        // Reset active filter button to 'All' when searching
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('.filter-btn[data-category="All"]').classList.add('active');
    });

    // Render Notes Function
    function renderNotes(filterCategory, searchTerm = '') {
        notesContainer.innerHTML = '';

        let filteredNotes = notesData;

        // Filter by Category
        if (filterCategory !== 'All') {
            filteredNotes = filteredNotes.filter(note => note.category === filterCategory);
        }

        // Filter by Search Term
        if (searchTerm) {
            filteredNotes = filteredNotes.filter(note =>
                note.title.toLowerCase().includes(searchTerm) ||
                note.content.toLowerCase().includes(searchTerm) ||
                note.category.toLowerCase().includes(searchTerm)
            );
        }

        // Add animation delay for staggered effect
        filteredNotes.forEach((note, index) => {
            const card = document.createElement('article');
            card.className = 'note-card';
            card.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.1}s`;
            card.style.opacity = '0'; // Initial state for animation

            card.innerHTML = `
                <div class="card-header">
                    <span class="category-tag">${note.category}</span>
                    <span class="note-date">${formatDate(note.date)}</span>
                </div>
                <h2 class="note-title">${note.title}</h2>
                <p class="note-content">${note.content}</p>
            `;

            notesContainer.appendChild(card);
        });
    }

    // Helper: Format Date
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ja-JP', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Initial Render
    renderNotes('All');
});

// Add keyframes for animation
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;
document.head.appendChild(styleSheet);
