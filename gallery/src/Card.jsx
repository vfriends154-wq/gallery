import React from 'react'

const Card= (props) => {
  return (
    <div>
        <a href={props.elem.url}>
          <div className='h-40 w-50 overflow-hidden'>
            <img className='h-full w-full object-cover rounded-2xl' src={props.elem.download_url} alt={props.elem.author} />
          </div>
        </a>
        <h1 className='text-xl'>{props.elem.author}</h1>
    </div>
  )
}

export default Card