import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Edit = () => {
    const {id} = useParams();
    const [title,setTitle] = useState('');
    const [description,setDescription] = useState('');
    const [avatar,setAvatar] = useState('');
    const [notice, setNotice] = useState('');

    const fetchNote = async () => {
        try {
            const response = await axios({
                method: 'GET',
                url: `https://66fe26996993693089573af6.mockapi.io/notes/${id}`
            });
            if (response.status === 200) {
                setTitle(response.data.title);
                setDescription(response.data.description);
                setAvatar(response.data.avatar);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const updateNote = async () => {
        if (!title.trim() || !description.trim()) return;
        try {
            const responce = await axios({
                method: 'PUT',
                url: `https://66fe26996993693089573af6.mockapi.io/notes/${id}`,
                data: {
                    title:title,
                    description:description,
                    avatar:avatar
                }
            });
            console.log('PUT',responce);
            if(responce.status === 200 || responce.status === 201){
                fetchNote();
                setNotice('Note updated successfully!');
            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchNote();
    }, [id]);

    return (
        <div className="input-section">
            <h2>Edit Note</h2>
            <div className="input-group">
                <label htmlFor="title">Title</label>
                <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="input-group">
                <label htmlFor="description">Description</label>
                <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
            </div>
            <div className="input-group">
                <label htmlFor="avatar">Avatar</label>
                <input type="text" id="avatar" value={avatar} onChange={(e) => setAvatar(e.target.value)} />
            </div>
            {notice && <p className="notice">{notice}</p>}
            <button onClick={updateNote}>Save</button>
        </div>
    );
}

export default Edit;