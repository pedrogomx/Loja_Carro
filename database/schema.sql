CREATE DATABASE IF NOT EXISTS loja_carros CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE loja_carros;

CREATE TABLE IF NOT EXISTS veiculos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  marca VARCHAR(80) NOT NULL,
  modelo VARCHAR(80) NOT NULL,
  ano INT NOT NULL,
  preco DECIMAL(12,2) NOT NULL,
  quilometragem INT NOT NULL DEFAULT 0,
  cor VARCHAR(40) DEFAULT NULL,
  combustivel ENUM('Gasolina', 'Flex', 'Diesel', 'Eletrico') NOT NULL,
  cambio ENUM('Manual', 'Automatico') NOT NULL,
  fotos JSON NULL,
  descricao TEXT,
  destaque BOOLEAN NOT NULL DEFAULT FALSE,
  status ENUM('disponivel', 'reservado', 'vendido') NOT NULL DEFAULT 'disponivel',
  data_cadastro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  visualizacoes INT NOT NULL DEFAULT 0,
  INDEX idx_veiculos_marca (marca),
  INDEX idx_veiculos_preco (preco),
  INDEX idx_veiculos_status (status),
  INDEX idx_veiculos_ano (ano)
);

CREATE TABLE IF NOT EXISTS admins (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contatos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(120) NOT NULL,
  telefone VARCHAR(30),
  mensagem TEXT NOT NULL,
  veiculo_id INT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_contato_veiculo
    FOREIGN KEY (veiculo_id) REFERENCES veiculos(id)
    ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS password_resets (
  id INT PRIMARY KEY AUTO_INCREMENT,
  admin_id INT NOT NULL,
  token_hash VARCHAR(64) NOT NULL,
  expira_em DATETIME NOT NULL,
  usado_em DATETIME NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_reset_token (token_hash),
  CONSTRAINT fk_reset_admin
    FOREIGN KEY (admin_id) REFERENCES admins(id)
    ON DELETE CASCADE
);
