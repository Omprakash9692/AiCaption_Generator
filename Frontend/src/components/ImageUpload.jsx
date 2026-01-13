import React, { useState } from 'react'
import api from '../api/api'
import ImageCard from './ImageCard'
const ImageUpload = () => {
    const [file, setFile] = useState(null);
    const [result, setResult] = useState(null);

    const handleUpload = async()=>{
        const formData = new FormData();
        formData.append("image",file);

        try{
            const res  = await api.post("/images/upload",formData);
            setResult(res.data.image)
        }catch{
            alert("Upload failed")
        }
    };
  return (
    <div>
        <input type='file' onChange={e =>setFile(e.target.files[0])}/>
        <button onClick={handleUpload}>Upload</button>

        {result && <ImageCard image={result}/>}
    </div>
  )
}

export default ImageUpload;