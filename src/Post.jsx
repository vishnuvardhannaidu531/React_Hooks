import React from "react"
let Post=React.memo(({value})=>{
    console.log("Post rerender");
    return(
        <>
        <h1>My name is:{value.name} and age is:{value.age}</h1>
        </>
    )
})
export default Post;