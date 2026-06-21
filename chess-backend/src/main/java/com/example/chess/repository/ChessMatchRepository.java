package com.example.chess.repository;

import com.example.chess.model.ChessMatch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ChessMatchRepository extends JpaRepository<ChessMatch, Long> {
}