
const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className='search'>
      <div>
        <img src="search.svg" alt="search icon" />
        <input 
          type="text" 
          placeholder='Search for movies...' 
          value={searchTerm} // set the value to searchTerm prop 
          onChange={(e) => setSearchTerm(e.target.value)} // onChange call setSearchTerm prop to update state in parent component
        />
      </div>
    </div>
  )
}

export default Search