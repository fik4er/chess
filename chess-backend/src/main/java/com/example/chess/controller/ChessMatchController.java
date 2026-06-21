package com.example.chess.controller;

import com.example.chess.model.ChessMatch;
import com.example.chess.service.ChessMatchService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/matches")
@CrossOrigin(origins = "*")
public class ChessMatchController {

    private final ChessMatchService service;

    public ChessMatchController(ChessMatchService service) {
        this.service = service;
    }

    @GetMapping
    public List<ChessMatch> getAll() {
        return service.getAllMatches();
    }

    @PostMapping
    public ChessMatch create(@RequestBody ChessMatch match) {
        return service.createMatch(match);
    }

    @PatchMapping("/{id}")
    public ChessMatch update(@PathVariable Long id, @RequestBody ChessMatch updates) {
        return service.patchMatch(id, updates);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteMatch(id);
    }
}