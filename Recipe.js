import { useEffect, useState } from "react";

     


     function Recipe(){
          let [recipes,setRecipes]=useState([])
           useEffect(()=>{
              
              fetch("http://localhost:8000/recipes")
              .then((res)=>res.json())
              .then((recipes)=>{
                console.log(recipes)
                setRecipes(recipes)
              })
              .catch((err)=>{
                console.log(err)
              })

           },[])

            function deleteRecipe(id){
               fetch("http://localhost:8000/recipes/:id",{
                method:"DELETE"
               })
               .then((responce)=>responce.json())
               .then((msg)=>{
                console.log(msg)
                let tempRecipes=[...recipes]
                let eleIndex= tempRecipes.findIndex((ele,index)=>{
                  return ele.id===id
                })
                tempRecipes.splice(eleIndex,1)
                setRecipes(tempRecipes)
               })
                
               .catch((err)=>{
                console.log(err)
               })
            }


        return(
            <div className="recipe-container">
              
                <h1 className="title">Display all recipe</h1>
              <div className="all-recipe">
                {
                   recipes.map((recipe,index)=>{
                    return(
                       
                         <div className="one-recipe">
                          <div className="padd">
                           <h2>Reci name:{recipe.name}</h2>
                           <h2>Reci discriptipn:{recipe.discription}</h2>
                           <h3>Reci Rating:{recipe.rating}</h3>
                           <div className="recipe-img">
                            {/* <img src={recipe.url}/> */}
                            <img src={recipe.url}/>
                           </div>
                           <p className="icon-container">
                           <i className="fa solid fa-file-pen icon text-success"></i>
                           <i className="fa-solid fa-trash-can icon text-danger" onClick={()=>{
                               deleteRecipe(recipe.id)
                           }}/>
                           </p>
                           </div>
                         </div>

                        
                    )
                   })
                }
                </div>
            </div>
        )
     }

      export default Recipe;