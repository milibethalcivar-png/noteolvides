package com.noteolvides.api.content;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppContentRepository extends JpaRepository<AppContent, Long> {
    List<AppContent> findByContentKeyStartingWith(String prefix);
}
