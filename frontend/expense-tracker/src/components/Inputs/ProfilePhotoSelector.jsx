import React, { useState, useRef } from 'react'
import {LuUser, LuUpload, LuTrash} from "react-icons/lu"

const ProfilePhotoSelector = ({image, setImage}) => {
    const inputRef = useRef(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleImageChange = (event) =>{
        const file = event.target.files[0];
        if(file) {
            //Update the image state
            setImage(file);

            //Generate preview URL from the file
            const preview = URL.createObjectURL(file);
            setPreviewUrl(preview);
        }
    };

    const HandleRemoveImage = ()=>{
        setImage(null);
        setPreviewUrl(null);
    };

    const onChooseFile = () =>{
        inputRef.current.click();
    };
  return  <div className='flex justify-center mb-6'>
    <input 
      type='file'
      accept='image/*'
      ref={inputRef}
      onChange={handleImageChange}
      className='hidden'
    />
     {!image ? (
        <div className='relative w-24 h-24 flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200 rounded-full shadow-md shadow-blue-300/20'>
            <LuUser className='text-5xl text-blue-500 opacity-80' />

            <button
              type='button'
              className='w-9 h-9 flex items-center justify-center  bg-white text-blue-600 rounded-full absolute -bottom-1 -right-1 shadow-md shadow-blue-300/30  transition-all duration-300 hover:scale-110 hover:shadow-lg'
              onClick = {onChooseFile}
            >
                <LuUpload size={18}/>
            </button>
        </div>
     ) : (
        <div className='relative w-24 h-24'>
            <img 
              src={previewUrl}
              alt='profile photo'
              className='w-24 h-24 rounded-full object-cover shadow-md shadow-blue-300/20'
            />
            <button 
              type='button'
              className='w-9 h-9 flex items-center justify-center  bg-white text-red-500 rounded-full absolute -bottom-1 -right-1 shadow-md shadow-red-200/30 transition-all duration-300 hover:scale-110 hover:shadow-lg'
              onClick={HandleRemoveImage}
            >
                <LuTrash/>
            </button>
        </div>

    ) }
    </div>
  
}

export default ProfilePhotoSelector
