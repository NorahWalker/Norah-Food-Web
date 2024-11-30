package com.norah.service;

import com.norah.model.Category;
import com.norah.model.Food;

import java.util.List;
import java.util.Optional;

public interface CategoryService {

    public Category createCategory(String name, Long userId) throws Exception;

    public List<Category> findCategoryByRestaurantId(Long id) throws Exception;

    public Category findCategoryById(Long id) throws Exception;

    public void deleteCategory(Long id) throws Exception;
}
