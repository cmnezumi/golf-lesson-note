document.addEventListener('DOMContentLoaded', () => {
    const notesList = document.getElementById('notes-list');
    const noteForm = document.getElementById('note-form');
    const newNoteBtn = document.getElementById('new-note-btn');
    const copyBtn = document.getElementById('copy-btn');
    const exportPreview = document.getElementById('export-preview');

    // Internal state handling
    let currentNotes = [...notesData]; // Copy from data.js
    let selectedNoteId = null;

    // Render the list of notes
    function renderList() {
        notesList.innerHTML = '';
        currentNotes.forEach(note => {
            const el = document.createElement('div');
            el.className = `note-list-item ${note.id === selectedNoteId ? 'active' : ''}`;
            el.innerHTML = `
                <div>${note.title} <span style="font-size:0.8em; color:#888;">(${note.category})</span></div>
                <button class="delete-btn" data-id="${note.id}">Delete</button>
            `;
            el.onclick = (e) => {
                if (!e.target.classList.contains('delete-btn')) {
                    selectNote(note.id);
                }
            };

            // Delete handler
            const delBtn = el.querySelector('.delete-btn');
            delBtn.onclick = () => deleteNote(note.id);

            notesList.appendChild(el);
        });
        updatePreview();
    }

    // Select a note to edit
    function selectNote(id) {
        selectedNoteId = id;
        const note = currentNotes.find(n => n.id === id);
        if (note) {
            document.getElementById('note-id').value = note.id;
            document.getElementById('note-category').value = note.category;
            document.getElementById('note-title').value = note.title;
            document.getElementById('note-content').value = note.content;
            document.getElementById('form-title').innerText = 'Edit Note';
        }
        renderList();
    }

    // Reset form for new note
    function resetForm() {
        selectedNoteId = null;
        document.getElementById('note-id').value = '';
        document.getElementById('note-category').value = 'Basic';
        document.getElementById('note-title').value = '';
        document.getElementById('note-content').value = '';
        document.getElementById('form-title').innerText = 'New Note';
        renderList();
    }

    // Delete a note
    function deleteNote(id) {
        if (confirm('Are you sure you want to delete this note?')) {
            currentNotes = currentNotes.filter(n => n.id !== id);
            if (selectedNoteId === id) resetForm();
            renderList();
        }
    }

    // Save form (Internal update)
    noteForm.onsubmit = (e) => {
        e.preventDefault();

        const category = document.getElementById('note-category').value;
        const title = document.getElementById('note-title').value;
        const content = document.getElementById('note-content').value;

        if (selectedNoteId) {
            // Update existing
            const index = currentNotes.findIndex(n => n.id === selectedNoteId);
            if (index !== -1) {
                currentNotes[index] = {
                    ...currentNotes[index],
                    category,
                    title,
                    content,
                    date: new Date().toISOString().split('T')[0]
                };
            }
        } else {
            // Create new
            const newId = currentNotes.length > 0 ? Math.max(...currentNotes.map(n => n.id)) + 1 : 1;
            currentNotes.push({
                id: newId,
                category,
                title,
                content,
                date: new Date().toISOString().split('T')[0]
            });
            // Select the new note immediately
            resetForm(); // or keep it selected? Let's reset for now to show list update
        }

        renderList();
        alert('Saved to list! Don\'t forget to click "Copy Code" to update the file.');
    };

    // Generate output code
    function updatePreview() {
        const jsonString = JSON.stringify(currentNotes, null, 4);
        const code = `const notesData = ${jsonString};`;
        exportPreview.textContent = code;
    }

    // Copy to clipboard
    copyBtn.onclick = () => {
        const code = exportPreview.textContent;
        navigator.clipboard.writeText(code).then(() => {
            alert('Code copied! Now paste it into data.js');
        }).catch(err => {
            console.error('Failed to copy: ', err);
            // Fallback for some environments
            const textArea = document.createElement("textarea");
            textArea.value = code;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand("Copy");
            textArea.remove();
            alert('Code copied! Now paste it into data.js');
        });
    };

    newNoteBtn.onclick = resetForm;

    // Initial render
    renderList();
});
