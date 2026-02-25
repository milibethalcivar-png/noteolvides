package com.noteolvides.api.content;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "app_content")
public class AppContent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "content_key", nullable = false, unique = true)
    private String contentKey;

    @Column(name = "content_value", nullable = false, columnDefinition = "text")
    private String contentValue;

    public String getContentKey() {
        return contentKey;
    }

    public String getContentValue() {
        return contentValue;
    }
}
