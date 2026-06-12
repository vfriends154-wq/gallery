import React from 'react'

const Button = (props) => {
  return (
    <div className='flex items-center gap-4'>
        <button
        style={{opacity:props.indexNum==1?0.5:1}}
          onClick={() => {
            if (props.indexNum > 1) {
              props.setIndexNum(props.indexNum - 1)     
            }
          }}
          className='text-sm font-semibold text-black bg-white rounded p-2 cursor-pointer active:scale-95'>
          Prev
        </button>
        <h3>Page {props.indexNum}
        </h3>
        <button
          onClick={() => {
            props.setIndexNum(props.indexNum + 1)
          }}
          className='text-sm font-semibold text-black bg-white rounded p-2 cursor-pointer active:scale-95'>
          Next
        </button>
    </div>
  )
}

export default Button