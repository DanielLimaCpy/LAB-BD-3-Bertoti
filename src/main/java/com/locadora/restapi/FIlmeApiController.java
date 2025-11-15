package com.locadora.restapi;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

// Permite que o 'index.html' (rodando localmente) acesse a API
@CrossOrigin(origins = {"http://localhost:8080", "http://127.0.0.1:5500", "null"})
@RestController
@RequestMapping("/filmes") // Caminho da API alterado para /filmes
class FilmeApiController {

    private final FilmeRepository repository;

    @Autowired
    public FilmeApiController(FilmeRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    Iterable<Filme> getFilmes() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    Optional<Filme> getFilmePorId(@PathVariable UUID id) {
        return repository.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    Filme postFilme(@RequestBody Filme filme) {
        return repository.save(filme);
    }

    @PutMapping("/{id}")
    ResponseEntity<Filme> putFilme(@PathVariable UUID id,
                                   @RequestBody Filme filme) {

        return repository.findById(id)
                .map(filmeExistente -> {
                    filmeExistente.setNome(filme.getNome());
                    Filme atualizado = repository.save(filmeExistente);
                    return new ResponseEntity<>(atualizado, HttpStatus.OK);
                })
                .orElseGet(() -> {
                    Filme novo = repository.save(filme);
                    return new ResponseEntity<>(novo, HttpStatus.CREATED);
                });
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void deleteFilme(@PathVariable UUID id) {
        repository.deleteById(id);
    }
}