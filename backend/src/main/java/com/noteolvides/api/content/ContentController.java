package com.noteolvides.api.content;

import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/content")
public class ContentController {

    private final AppContentRepository appContentRepository;

    public ContentController(AppContentRepository appContentRepository) {
        this.appContentRepository = appContentRepository;
    }

    @GetMapping("/login")
    public Map<String, String> getLoginContent() {
        return appContentRepository.findByContentKeyStartingWith("login.").stream()
                .collect(Collectors.toMap(AppContent::getContentKey, AppContent::getContentValue));
    }
}
