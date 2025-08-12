import ItemList from "./ItemList"


const Content = ({items,handleCheck,handledel}) => {

  return (

    <main>
      {
        (items.length) ? (
             <ItemList
             items={items}
      handleCheck={handleCheck}
      handledel={handledel}
             />
          
        ) : (
          <p>Your List is empty</p>
        )
      }
    </main>
  )
}

export default Content