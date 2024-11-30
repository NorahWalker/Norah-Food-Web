package com.norah.repository;

import com.norah.model.Food;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface FoodRepository extends JpaRepository<Food, Long> {

    @Query("SELECT f FROM Food f WHERE f.restaurant.id = :restaurantId AND f.available = true")
    List<Food> findByRestaurantId(@Param("restaurantId") Long restaurantId);

    @Query("SELECT f FROM Food f WHERE f.name LIKE %:keyword% OR f.foodcategory.name LIKE %:keyword%")
    List<Food> searchFood(@Param("keyword") String keyword);

    @Query("SELECT f FROM Food f JOIN f.ingredients i WHERE i.id = :ingredientId")
    List<Food> findByIngredientsId(@Param("ingredientId") Long ingredientId);

    @Query("SELECT f FROM Food f WHERE f.foodcategory.id = :categoryId")
    List<Food> findByCategoryId(@Param("categoryId") Long categoryId);
}
