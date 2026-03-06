package com.example.backend.controller;

import com.example.backend.model.Feedback;
import com.example.backend.service.FeedbackService;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
@RequestMapping("/feedback")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @GetMapping
    public Page<Feedback> getFeedback(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size
    ) {
        return feedbackService.getFeedback(page, size);
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_USER')")
    public Feedback createFeedback(@RequestBody Feedback feedback, Authentication auth) {
        feedback.setUserName(auth.getName());
        return feedbackService.saveFeedback(feedback);
    }

    @GetMapping("/{id}")
    public Feedback getOneFeedback(@PathVariable Long id) {
        return feedbackService.getFeedbackById(id);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    public Feedback updateStatus(
            @PathVariable Long id,
            @RequestParam String status
    ) {
        return feedbackService.updateStatus(id, status);
    }
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN','ROLE_USER')")
    public ResponseEntity<?> deleteById(@PathVariable Long id, Authentication auth) {

        Feedback feedback = feedbackService.getFeedbackById(id);

        if (feedback == null) {
            return ResponseEntity.notFound().build();
        }

        String currentUser = auth.getName();

        // ADMIN can delete anything
        if (auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"))) {

            feedbackService.deleteById(id);
            return ResponseEntity.ok(Map.of(
                    "message", "Feedback deleted by admin"
            ));
        }

        // USER can delete ONLY their own feedback
        if (feedback.getUserName().equals(currentUser)) {
            feedbackService.deleteById(id);
            return ResponseEntity.ok(Map.of(
                    "message", "Feedback deleted by user"
            ));
        }

        // Otherwise forbidden
        return ResponseEntity.status(403)
                .body(Map.of("error", "You can delete only your own feedback"));
    }


    @PutMapping("/update/{id}")
    @PreAuthorize("hasAuthority('ROLE_USER')")
    public ResponseEntity<?> updateById(
            @PathVariable Long id,
            @RequestBody Feedback updateFeedback,
            Authentication auth
    ) {
        Feedback feedback = feedbackService.getFeedbackById(id);

        if (feedback == null) {
            return ResponseEntity.notFound().build();
        }

        // Check if user owns this feedback
        if (!feedback.getUserName().equals(auth.getName())) {
            return ResponseEntity.status(403).body(Map.of("error", "You can only update your own feedback"));
        }

        Feedback updated = feedbackService.updateFeedback(id, updateFeedback);
        return ResponseEntity.ok(updated);
    }
}