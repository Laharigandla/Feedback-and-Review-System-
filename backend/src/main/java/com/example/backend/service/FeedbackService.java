package com.example.backend.service;

import com.example.backend.model.Feedback;
import com.example.backend.repository.FeedbackRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    // ✅ PAGINATED FETCH
    public Page<Feedback> getFeedback(int page, int size) {
        return feedbackRepository.findAll(
                PageRequest.of(page, size, Sort.by("id").descending())
        );
    }

    public Feedback saveFeedback(Feedback feedback) {
        feedback.setStatus("NEW");
        return feedbackRepository.save(feedback);
    }

    public Feedback getFeedbackById(Long id) {
        return feedbackRepository.findById(id).orElse(null);
    }

    public Feedback updateStatus(Long id, String status) {
        Feedback feedback = getFeedbackById(id);

        if (feedback == null) {
            throw new RuntimeException("Feedback not found");
        }

        feedback.setStatus(status);
        return feedbackRepository.save(feedback);
    }


    public void deleteById(Long id) {
        feedbackRepository.deleteById(id);
    }

    public Feedback updateFeedback(Long id, Feedback updatedFeedback) {
        Feedback feedback = getFeedbackById(id);
        feedback.setMessage(updatedFeedback.getMessage());
        feedback.setRating(updatedFeedback.getRating());
        return feedbackRepository.save(feedback);
    }
}
