package com.devops.demo.repository;

import com.devops.demo.entity.User; // Cette ligne est cruciale
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
}