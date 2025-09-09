import React from 'react'

function Props({name,age,email}) {
  return (
    <div>
      <h1 >{name}</h1>
      <h2>{age}</h2>
      <h3>{email}</h3>
    </div>
  )
}

export default Props;
