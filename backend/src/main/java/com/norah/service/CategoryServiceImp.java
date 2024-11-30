package com.norah.service;

import com.norah.model.Category;
import com.norah.model.Food;
import com.norah.model.Restaurant;
import com.norah.repository.CategoryRepository;
import com.norah.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;


@Service
public class CategoryServiceImp implements CategoryService {

    @Autowired
    private RestaurantService restaurantService;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private FoodRepository foodRepository;

    @Override
    public Category createCategory(String name, Long userId) throws Exception {

        Restaurant restaurant = restaurantService.getRestaurantByUserId(userId);
        Category category = new Category();
        category.setName(name);
        category.setRestaurant(restaurant);

        return categoryRepository.save(category);
    }

    @Override
    public List<Category> findCategoryByRestaurantId(Long restaurantId) throws Exception {
        Restaurant restaurant = restaurantService.findRestaurantById(restaurantId);
        return categoryRepository.findByRestaurantId(restaurantId);
    }

    @Override
    public Category findCategoryById(Long id) throws Exception {

        Optional<Category> optionalCategory = categoryRepository.findById(id);

        if(optionalCategory.isEmpty()){
            throw new Exception("Category not found");
        }

        return optionalCategory.get();
    }

    @Override
    public void deleteCategory(Long id) throws Exception {
        Optional<Category> opt = categoryRepository.findById(id);
        if(opt.isEmpty()) {
            throw new Exception("Category not found with ID: " + id);
        }
        Category category = opt.get();
        
        System.out.println("Found category: " + category.getName() + " with ID: " + category.getId());
        
        try {
            List<Food> foods = foodRepository.findByCategoryId(id);
            System.out.println("Found " + foods.size() + " foods with this category");
            
            for(Food food : foods) {
                food.setFoodcategory(null);
                foodRepository.save(food);
            }
            
            categoryRepository.deleteById(id);
        } catch (Exception e) {
            throw new Exception("Error deleting category: " + e.getMessage());
        }
    }
}
