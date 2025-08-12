import React from 'react'
import { FaTrashAlt } from "react-icons/fa";
const LineItem = ({item,handleCheck,handledel}) => {
  return (
    <li className="item">
                <input type="checkbox"
                  onChange={() => handleCheck(item.id)}
                  checked={item.checked}
                />
                <label style={(item.checked) ? { textDecoration: 'line-through' } : null}
                  onDoubleClick={() => handleCheck(item.id)}>{item.item}</label>
                <FaTrashAlt onClick={() => handledel(item.id)}
                  role="button"
                  aria-label={`Delete ${item.item}`}

                />
              </li>
              
  )
}

export default LineItem