package com.example.chess.model;

import jakarta.persistence.*;

@Entity
@Table(name = "chess_matches")
public class ChessMatch {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String whitePlayer;
    private String blackPlayer;
    private String date;
    private String status;
    private String fen;

    public ChessMatch() {}

    public ChessMatch(String whitePlayer, String blackPlayer, String date, String status, String fen) {
        this.whitePlayer = whitePlayer;
        this.blackPlayer = blackPlayer;
        this.date = date;
        this.status = status;
        this.fen = fen;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getWhitePlayer() { return whitePlayer; }
    public void setWhitePlayer(String whitePlayer) { this.whitePlayer = whitePlayer; }

    public String getBlackPlayer() { return blackPlayer; }
    public void setBlackPlayer(String blackPlayer) { this.blackPlayer = blackPlayer; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getFen() { return fen; }
    public void setFen(String fen) { this.fen = fen; }
}