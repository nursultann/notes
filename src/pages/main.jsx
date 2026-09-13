import axios from "axios";
import { useEffect, useState } from "react";
import "./main.css";

function Main() {
    const [notes, setNotes] = useState([]);
    const [title,setTitle] = useState('');
    const [description,setDescription] = useState('');
    const [avatar,setAvatar] = useState('');
    //CRUD Operations - Create, Read, Update, Delete
    const fetchNotes = async () => {
        try {
            const response = await axios({
                method: 'GET',
                url: 'https://66fe26996993693089573af6.mockapi.io/notes'
            });
            console.log('GET',response);
            if (response.status === 200) {
                setNotes(response.data);
            }
        } catch (error) {
            console.error(error);
        }
    }
    
    const postNotes = async ()=>{
        if (!title.trim() || !description.trim()) return;
        try {
            const responce = await axios({
                method:'POST',
                url: 'https://66fe26996993693089573af6.mockapi.io/notes',
                data: {
                    title:title,
                    description:description,
                    avatar:avatar
                }
            });
            console.log('POST',responce);
            if(responce.status === 201 || responce.status === 200){
                setTitle('');
                setDescription('');
                setAvatar('');
                fetchNotes();
            }
        } catch (error) {
            console.error(error);
        }
    }

    const deleteNotes = async (id) => {
        try {
            const responce = await axios({
                method: 'DELETE',
                url: `https://66fe26996993693089573af6.mockapi.io/notes/${id}`
            });
            console.log('DELETE',responce);
            if(responce.status === 200){
                fetchNotes();
            }
        } catch (error) {
            console.error(error);
        }
    }


    useEffect(() => {
        fetchNotes();
    }, [])
    
    return (
        <div className="notes-container">
            <div className="glass-panel input-section">
                <h2 style={{textAlign: 'center', marginBottom: '0.5rem'}}>Create Note</h2>
                <div className="input-group">
                    <input 
                        type="text" 
                        placeholder="Note Title" 
                        value={title}
                        onChange={(e)=> setTitle(e.target.value)} 
                    />
                    <input type="text" placeholder="Avatar" value={avatar} onChange={(e)=> setAvatar(e.target.value)} />
                    <textarea 
                        placeholder="Write your note description here..." 
                        rows={3}
                        value={description}
                        onChange={(e)=> setDescription(e.target.value)} 
                    />
                </div>
                <button onClick={postNotes}>
                    ✨ Add Note
                </button>
            </div>
            
            <div>
                <h3 className="notes-header">Your Notes</h3>
                {notes.length > 0 ? (
                    <div className="notes-grid">
                        {notes.map((i) => (
                            <div className="note-card" key={i.id || Math.random()}>
                                <div className="note-title">{i.title}</div>
                                <div className="note-desc">{i.description}</div>
                                <button onClick={() => window.location.href = `/detail/${i.id}`}>View Details</button>
                                <button onClick={() => window.location.href = `/edit/${i.id}`}>Edit</button>
                                <button onClick={() => deleteNotes(i.id)}>Delete</button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        You don't have any notes yet. Create one above!
                    </div>
                )}
            </div>
        </div>
    )
}

export default Main;