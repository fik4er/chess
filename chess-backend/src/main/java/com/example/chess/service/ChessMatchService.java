package com.example.chess.service;

import com.example.chess.model.ChessMatch;
import com.example.chess.repository.ChessMatchRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChessMatchService {

    private final ChessMatchRepository repository;

    public ChessMatchService(ChessMatchRepository repository) {
        this.repository = repository;
    }

    public List<ChessMatch> getAllMatches() {
        return repository.findAll();
    }

    public ChessMatch createMatch(ChessMatch match) {
        match.setStatus("active");
        match.setFen("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
        return repository.save(match);
    }

    public ChessMatch patchMatch(Long id, ChessMatch updates) {
        ChessMatch existingMatch = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Партия с id " + id + " не найдена"));

        if (updates.getFen() != null) {
            existingMatch.setFen(updates.getFen());
        }

        if (updates.getStatus() != null) {
            existingMatch.setStatus(updates.getStatus());
        }

        return repository.save(existingMatch);
    }

    public void deleteMatch(Long id) {
        repository.deleteById(id);
    }
}