import axios from "axios";
import { useEffect, useState } from "react";

function Main() {
    const [notes, setNotes] = useState([]);
    const [heading,setHeading] = useState('');
    const [description,setDescription] = useState('');
    const fetchNotes = async () => {
        const response = await axios({
            method: 'GET',
            url: 'https://67077010a0e04071d22a495c.mockapi.io/notes'
        });
        console.log('notes', response);
        if (response.status == 200) {
            setNotes(response.data)
        }

    }
    const postNotes = async ()=>{
        const responce = await axios({
            method:'POST',
            url: 'https://67077010a0e04071d22a495c.mockapi.io/notes',
            data: {
                heading:heading,
                description:description
            }
        }) 
        console.log('add', responce);
        
        if(responce.status == 201 || responce.status == 200){
            alert('Заметка добавлена!');
            fetchNotes();
        }
    }

    useEffect(() => {
        fetchNotes();
    }, [])
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <input className="form-control" type="text" placeholder="Заголовок" onChange={(e)=> setHeading(e.target.value)} />
                        <input className="form-control" type="text" placeholder="Описание" onChange={(e)=> setDescription(e.target.value)} />
                        <br />
                        <button className="btn btn-success" onClick={postNotes}>
                            Добавить заметку
                        </button>
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <h3>Заметки</h3>
                        {notes.length > 0 ?
                            <>
                                {notes.map((i) =>

                                    <div className="row">
                                        <div className="col-4">
                                            {i.heading}
                                        </div>
                                        <div className="col-8 text-warning">
                                            {i.description}
                                        </div>
                                    </div>
                                )
                                }

                            </>
                            :
                            <>
                            <p>Нет заметок</p>
                            </>

                        }


                    </div>
                </div>
            </div>

        </>
    )
}

export default Main;