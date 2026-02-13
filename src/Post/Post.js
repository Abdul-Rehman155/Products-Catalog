import React from 'react'


const Post = async () => {
    const response=await fetch('https://fakestoreapi.com/products')
            const result= await response.json();
            console.log(result)
        try{
            return {
                status:'Success',
                value:{
                    post:result
                },
            }
        }
        catch(error){
            return{
                status:'failed',
                value:error,
            }
        }

    }

export default Post