
const MealBtn= document.getElementById("singlemeal");
const MealRandom=document.getElementById("singleRandomMeal");

const SingleRandomMeal=async ()=> {
   
    try{

      const response=await
      fetch(`https://www.themealdb.com/api/json/v1/1/random.php`);
         if (!response.ok) throw new Error('Network response was not ok');

         const data=await response.json();
       MealRandom.innerHTML="";

          data.meals.forEach(meal=>{
const mealCard=document.createElement("div");
 mealCard.classList.add("meal-card");

         mealCard.innerHTML+=`
             <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="w-full h-60 object-cover rounded shadow-lg">
            <br>
           <span class="text-gray-100">
           <medium  class=" text-gray-100 font-bold text-yellow-500">Meal Name:</medium> ${" "} ${meal.strMeal}
           </span>
           <br>
           <span  class="text-gray-100">
           <medium class=" text-gray-100 font-bold  text-yellow-500"> Catergory:</medium>  ${" "} ${meal.strCategory}
           </span>
            
           `
           MealRandom.appendChild(mealCard);
           
         })
         console.log(data);

    }catch(error){
        console.log("Not Aailable",error)
        
    MealRandom.innerHTML = "<p>Failed to load meal.</p>";
    }
}

MealBtn.addEventListener("click", SingleRandomMeal);

