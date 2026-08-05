import React from 'react'

const InputField = ({handLeChange, value, title, name}) => {
  return (
    <label className='sidebar-label-container'>
    <input 
    type='radio' 
    name={name} 
    id="test"
    value={value}
     onChange={handLeChange}/>
    <span className='checkmark '></span>{title}
</label>

  )
}

export default InputField