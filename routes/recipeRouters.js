const express = require('express')
const router = express.Router()
const { getAllRecipes,
      getOneRecipes,
      createRecipe} = require('../controllers/recipeControllers')


router.get('/recipes', getAllRecipes);
router.get('/recipe/:id', getOneRecipes);
router.post('/new', createRecipe)

module.export = router
