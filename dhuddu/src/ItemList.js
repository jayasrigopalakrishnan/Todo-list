import React from 'react'
import LineItem from './LineItem'

const ItemList = ({items,handleCheck,handledel}) => {
  return (
    <ul>
            {items.map((item) => (
              <LineItem 
              item={item}
              key={item.id}
      handleCheck={handleCheck}
      handledel={handledel}
              />
            ))}
          </ul>
  )
}

export default ItemList