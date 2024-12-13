package com.norah.service;

import com.norah.model.Category;
import com.norah.model.Food;
import com.norah.model.IngredientsItem;
import com.norah.model.Restaurant;
import com.norah.repository.FoodRepository;
import com.norah.request.CreateFoodRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class FoodServiceImp implements FoodService {

    @Autowired
    private FoodRepository foodRepository;



    @Override
    public Food createFood(CreateFoodRequest req, Category category, Restaurant restaurant) {
        Food food = new Food();
        food.setFoodcategory(category);
        food.setRestaurant(restaurant);
        food.setDescription(req.getDescription());
        food.setPrice(req.getPrice());
        food.setName(req.getName());
        food.setPrice(req.getPrice());
        food.setIngredients(req.getIngredients());
        food.setSeasonal(req.isSeasonal());
        food.setVegetarian(req.isVegetarian());
        food.setCreationDate(new Date());
        food.setAvailable(true);


        food.setImages(req.getImages());        
        Food saveFood = foodRepository.save(food);
        restaurant.getFoods().add(saveFood);

        return saveFood;
    }

    @Override
    public void deleteFood(Long foodId) throws Exception {

        Food food = findFoodById(foodId);
        food.setRestaurant(null);
        foodRepository.save(food);
    }

    @Override
    public List<Food> getRestaurantFood(Long restaurantId,
                                        boolean isVegetarian,
                                        boolean isNonVegetarian,
                                        boolean isSeasonal,
                                        String foodCategory) {

        List<Food> foods = foodRepository.findByRestaurantId(restaurantId);

        // Filter ingredients in stock
        foods.forEach(food -> {
            food.setIngredients(food.getIngredients().stream()
                .filter(IngredientsItem::isInStock)
                .collect(Collectors.toList()));
        });

        // Apply filters
        return foods.stream()
            .filter(food -> {
                boolean matchesVegetarian = !isVegetarian || food.isVegetarian();
                boolean matchesNonVeg = !isNonVegetarian || !food.isVegetarian();
                boolean matchesSeasonal = !isSeasonal || (isSeasonal && food.isSeasonal());
                boolean matchesCategory = foodCategory == null || foodCategory.isEmpty() || 
                    (food.getFoodcategory() != null && 
                     food.getFoodcategory().getName().equals(foodCategory));
                
                return matchesVegetarian && matchesNonVeg && 
                       matchesSeasonal && matchesCategory;
            })
            .collect(Collectors.toList());
    }

    @Override
    public List<Food> searchFood(String keyword) {
        return foodRepository.searchFood(keyword);
    }

    @Override
    public Food findFoodById(Long foodId) throws Exception {
        Optional<Food> optionalFood = foodRepository.findById(foodId);

        if(optionalFood.isEmpty()) {
            throw new Exception("Food not exists");
        }
        
        Food food = optionalFood.get();
  
        food.setIngredients(food.getIngredients().stream()
            .filter(IngredientsItem::isInStock)
            .collect(Collectors.toList()));
        
        return food;
    }

    @Override
    public Food updateAvailabilityStatus(Long foodId) throws Exception {
        Food food = findFoodById(foodId);
        food.setAvailable(!food.isAvailable());
        return foodRepository.save(food);
    }
}
