import React from 'react'

const Search = ({inputfield})=>{
	return(
		<div className='pa2'>
			<input className='pa3 ba b--green bg-lightest-blue' 
				type='search'
				placeholder="search robots"
				onChange ={inputfield}
			/>
		</div>
	)
}

export default Search