import {useState} from "react"

function LikeButton(){
    const [like,setlike] = useState(0)
    function handleClick(){
        setlike(like+1)

    }
    return(
        <div>
            <h2>Like:{like}</h2>
            <button onClick="{handleClick}">Like</button>
        </div>    
    )
}
export default LikeButton