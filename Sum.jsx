import React from "react";

const Sum=React.memo(({number})=>{
    function calculatesum(){
        let sum=0;
        for(let i=0;i<=number;i++)sum+=i;
        return sum;
    }
    let total=calculatesum();

    console.log("Sum appeared");
    return(
        <>
        <h1>Total sum is:{total}</h1>
        </> 
    )
}
)
export default Sum;