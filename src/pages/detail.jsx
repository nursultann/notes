import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Detail = () => {
    const { id } = useParams();
    const [note, setNote] = useState(null);


      const fetchNote = async () => {
            try {
                const response = await axios({
                    method: 'GET',
                    url: `https://66fe26996993693089573af6.mockapi.io/notes/${id}`
                });
                if (response.status === 200) {
                    setNote(response.data);
                }
            } catch (error) {
                console.error(error);
            }
        };




    useEffect(() => {
        fetchNote();
    }, [id]);

    if (!note) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>{note.title}</h2>
            <p>{note.description}</p>
            {note.avatar && <img src={note.avatar} alt="Avatar" width="200" />}
        </div>
    );
}

export default Detail;

  