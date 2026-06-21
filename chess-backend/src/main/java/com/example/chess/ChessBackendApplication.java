package com.example.chess;

import com.example.chess.model.ChessMatch;
import com.example.chess.repository.ChessMatchRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ChessBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(ChessBackendApplication.class, args);
    }

    @Bean
    public CommandLineRunner initData(ChessMatchRepository repository) {
        return args -> {
            repository.save(new ChessMatch(
                    "Александр",
                    "Иван",
                    "2023-10-25",
                    "active",
                    "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
            ));

            repository.save(new ChessMatch(
                    "Магнус",
                    "Ян",
                    "2023-11-02",
                    "archive",
                    "4k3/8/8/8/8/8/4P3/4K3 w - - 0 1"
            ));

            repository.save(new ChessMatch(
                    "Михаил Таль (Задача)",
                    "Любитель",
                    "2023-12-10",
                    "active",
                    "r1b2r1k/pp4pp/1qnp4/3Q1pN1/2B5/8/PPP3PP/R1B2K1R w - - 0 1"
            ));
            System.out.println("База данных успешно инициализирована.");
        };
    }
}