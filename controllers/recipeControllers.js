const db =require('../models/Recipemodel')

function getAllRecipes(req, res){
    res.json(db.recipes)
}

function getOneRecipes(req, res){
    const id= Number(req.params.id)
    const recipe =db.recipes
    .find(r=> r.id === id)
if(!recipe){
    return
    res.status(404).json({message: 'Recipe not found'})
}
res.json(recipe)
}

function createRecipe(req, res){
    const {title, ingredients, instructions}=req.body//goes to database
    if(!title || !instructions ||!ingredients){
        return res
        .status(404)
        .json({message: "all details are required"})
    }
    const newRecipe = {
        id: db.nextId++,
        title,
        ingredients,
        instructions
    };
    db.recipes.push(newRecipe);
    res.status(201).json(newRecipe)
}

module.exports={
    getAllRecipes,
    getOneRecipes,
    createRecipe
}