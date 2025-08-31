package com.capstone.com.vfr_backend.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.capstone.com.vfr_backend.dto.AddVASPackdto;
import com.capstone.com.vfr_backend.dto.FeedbackandRatingsdto;
import com.capstone.com.vfr_backend.dto.Feedbackdto;
import com.capstone.com.vfr_backend.dto.Usersdto;
import com.capstone.com.vfr_backend.model.Feedback;

import com.capstone.com.vfr_backend.model.User;
import com.capstone.com.vfr_backend.model.VASPack;
import com.capstone.com.vfr_backend.repository.FeedbackRepository;
import com.capstone.com.vfr_backend.repository.UserRepository;
import com.capstone.com.vfr_backend.repository.VASPackRepository;



@Service

public class AdminService {
    private final UserRepository userRepository;
    private final VASPackRepository vasPackRepository;
    private final FeedbackRepository feedbackRepository;
    private final ModelMapper modelMapper;

    public AdminService(UserRepository userRepository, VASPackRepository vasPackRepository, FeedbackRepository feedbackRepository, ModelMapper modelMapper) {
        this.userRepository = userRepository;
        this.vasPackRepository = vasPackRepository;
        this.feedbackRepository = feedbackRepository;
        this.modelMapper = modelMapper;
    }

    public List<Usersdto> getAllUsers() {
        List<User> userList = userRepository.findAll();
        return userList.stream()
                .map(u -> modelMapper.map(u, Usersdto.class))
                .toList();
    }

    public List<Usersdto> getByUserId(Long userId) {
        List<User> userList = userRepository.findByuserId(userId);
        return userList.stream()
                .map(u -> modelMapper.map(u, Usersdto.class))
                .toList();
    }

    public List<Usersdto> getByUserEmail(String email) {
        Optional<User> userList = userRepository.findByEmail(email);
        return userList.stream()
                .map(u -> modelMapper.map(u, Usersdto.class))
                .toList();
    }

    public List<Usersdto> getByUserName(String userName) {
        List<User> userList = userRepository.findByusername(userName);
        return userList.stream()
                .map(u -> modelMapper.map(u, Usersdto.class))
                .toList();
    }

    public List<Usersdto> getByUserRole(String role) {
        List<User> userList = userRepository.findByrole(role);
        return userList.stream()
                .map(u -> modelMapper.map(u, Usersdto.class))
                .toList();
    }
    public List<Feedbackdto> getAllFeedback() {
        List<Feedback> feedbackList = feedbackRepository.findAll();
        return feedbackList.stream().map(f -> modelMapper.map(f, Feedbackdto.class)).toList();
    }

    public List<Feedbackdto> getFeedbackForPack(Long packId) {
        List<Feedback> packFeedbackList = vasPackRepository.findById(packId).get().getFeedbacks();
        return packFeedbackList.stream().map(f -> modelMapper.map(f, Feedbackdto.class)).toList();

    }

    public Double getAverageOverallRating() {
        return feedbackRepository.findAverageOverallRating().orElse(0.0);
    }

    public Double getAverageOverallRatingForPack(Long vasPackId) {
        if (vasPackId == null || vasPackId <= 0) {
            throw new IllegalArgumentException("Invalid vasPackId: " + vasPackId);
        }
        return feedbackRepository.findAverageOverallRatingByVasPackId(vasPackId).orElse(0.0);
    }

    public Long getTotalFeedbackCount() {
        return feedbackRepository.count();
    }

    public Long getTotalUsersCount() {
        return userRepository.count();
    }

    public Long getTotalServiceCount() {
        return vasPackRepository.count();
    }

    public String deleteVasPack(Long packId) {
        if (feedbackRepository.existsById(packId)) {
            feedbackRepository.deleteById(packId);
            return "Feedback deleted successfully";
        } else {
            throw new RuntimeException("Feedback not found with ID: " + packId);
        }
        
    }

    public String addVasPack(AddVASPackdto addVASPackDto) {
        VASPack vasPack = modelMapper.map(addVASPackDto, VASPack.class);
        vasPackRepository.save(vasPack);
        return "VAS Pack added";
    }

    public List<Feedbackdto> getRecentFeedback() {
        List<Feedback> feedbackList = feedbackRepository.FindRecentFeedbacks();
        return feedbackList.stream().map(f -> modelMapper.map(f, Feedbackdto.class)).toList();
    }

    public List<Feedbackdto> getTopFeedback() {
        List<Feedback> feedbackList = feedbackRepository.FindTop3Feedbacks();
        return feedbackList.stream().map(f -> modelMapper.map(f, Feedbackdto.class)).toList();
    
    
}
    public List<Feedbackdto> getLowestFeedback() {
        List<Feedback> feedbackList = feedbackRepository.FindLowest3Feedbacks();
        return feedbackList.stream().map(f -> modelMapper.map(f, Feedbackdto.class)).toList();
    }

    public List<FeedbackandRatingsdto> DisplayFeedbackandRatings() {
        List<FeedbackandRatingsdto> feedbackList = feedbackRepository.DisplayFeedbackandRatings();
        return feedbackList;
    }

    public List<Feedbackdto> getFilteredFeedbackbyRating(Integer overallRating) {
        List<Feedback> feedbackList = feedbackRepository.findByOverallRating(overallRating);
        return feedbackList.stream().map(f -> modelMapper.map(f, Feedbackdto.class)).toList();
    }

    public List<Feedbackdto> getFilteredFeedbackbyTime(LocalDateTime feedbackTime) {
        List<Feedback> feedbackList = feedbackRepository.findByFeedbackTime(feedbackTime);
        return feedbackList.stream().map(f -> modelMapper.map(f, Feedbackdto.class)).toList();
    }

    public List<Feedbackdto> getFilteredFeedbackbyVasPack(Long packId) {
        List<Feedback> feedbackList = feedbackRepository.findByVasPack_PackId(packId);
        return feedbackList.stream().map(f -> modelMapper.map(f, Feedbackdto.class)).toList();
    }

    public String updateVasPack(Long packId, AddVASPackdto addVASPackDto) {
        VASPack vasPack = vasPackRepository.findById(packId).orElseThrow(() -> new IllegalArgumentException("No VASPack found with id: " + packId));
        vasPack.setStatus(addVASPackDto.isStatus());
        return "VAS Pack updated successfully";
    }
}
