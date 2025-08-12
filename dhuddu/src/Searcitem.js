import React from 'react'

export const Searcitem = ({search,setSearch}) => {
  return (
    <form className='searchForm' onSubmit={(e)=>e.preventDefault()}>
        <label htmlFor="search">Search</label>
        <input 
        id='search'
        type="text"
        role='searchbox'
        placeholder='Search Item'
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        />
    </form>
  )
}