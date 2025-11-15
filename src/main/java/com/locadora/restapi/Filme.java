package com.locadora.restapi;

// Se usar Spring Boot 3+, use 'jakarta.persistence'
// Se usar Spring Boot 2.x, use 'javax.persistence'
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.util.UUID;

@Entity
@Table(name = "filmes") // Nome da tabela no Postgres
public class Filme {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;

    private String nome;

    // Construtor vazio (obrigatório para JPA)
    public Filme() {
    }

    public Filme(String nome) {
        this.nome = nome;
    }

    // Getters e Setters
    public UUID getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }
}