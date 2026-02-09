document.addEventListener('DOMContentLoaded', function () {
    const noteForm = document.getElementById('note-form');
    const titleInput = document.getElementById('note-title');
    const descriptionInput = document.getElementById('note-description');
    const noteList = document.getElementById('noteList');

    let editingItemId = null;

    fetchNotes();

    noteForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const title = titleInput.value;
        const description = descriptionInput.value;

        if (editingItemId) {
            fetch(`/notes/${editingItemId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title, description })
            })
                .then(res => res.json())
                .then(() => {
                    editingItemId = null;
                    titleInput.value = '';
                    descriptionInput.value = '';
                    fetchNotes();
                })
                .catch(err => console.error('Error on updating note: ', err));

        } else {
            const newNote = {
                title,
                description
            };

            console.log(JSON.stringify(newNote));
            fetch('/notes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newNote)
            })
                .then(res => res.json())
                .then(todo => {
                    titleInput.value = '';
                    descriptionInput.value = '';
                    fetchNotes();
                })
                .catch(err => console.error('Error creating note: ', err));
        }
    });

    // Fetch all notes
    function fetchNotes() {
        fetch('/notes')
            .then(res => res.json())
            .then(notes => {
                noteList.innerHTML = '';
                notes.forEach(note => {
                    const noteItem = document.createElement('li');

                    const textSpan = document.createElement('span');
                    textSpan.textContent = `${note.title} - ${note.description}`

                    const deleteBtn = document.createElement('button');
                    deleteBtn.textContent = 'Delete';
                    deleteBtn.onclick = function () {
                        deleteNote(note._id);
                    }

                    const editBtn = document.createElement('button');
                    editBtn.textContent = 'Edit';
                    editBtn.onclick = function () {
                        editNote(note._id, note.title, note.description);
                    }

                    noteItem.appendChild(textSpan);
                    noteItem.appendChild(editBtn);
                    noteItem.appendChild(deleteBtn);

                    noteList.appendChild(noteItem);
                });
            })
            .catch(err => console.error('Error retrieving all notes: ', err));
    }

    window.deleteNote = function (id) {
        fetch(`/notes/${id}`, {
            method: 'DELETE'
        })
            .then(() => fetchNotes())
            .catch(err => console.error('Error deleting note item: ', err));
    };

    window.toggleComplete = function (id, completed) {
        fetch(`/notes/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completed: !completed })
        })
            .then(res => res.json())
            .then(() => fetchNotes())
            .catch(err => console.error('Error updating note item: ', err));
    }

    window.editNote = function (id, title, description) {
        titleInput.value = title;
        descriptionInput.value = description;

        editingItemId = id;
    }

    const logoutBtn = document.getElementById('logout-button');
    logoutBtn.addEventListener('click', async function (event) {
        event.preventDefault();

        const response = await fetch('../auth/logout', {
            method: 'POST'
        });

        if (response.redirected) {
            window.location.href = response.url;
        }

    });
});
