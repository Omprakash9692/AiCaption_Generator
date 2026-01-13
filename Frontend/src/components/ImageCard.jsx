import React from 'react'

const ImageCard = ({image}) => {
  return (
    <div>
        <img src={image.imageUrl} width="300"/>
        <p>{image.caption}</p>
    </div>
  )
}

export default ImageCard;