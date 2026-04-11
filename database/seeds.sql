USE loja_carros;

DELETE FROM contatos;
DELETE FROM password_resets;
DELETE FROM veiculos;
DELETE FROM admins;

INSERT INTO veiculos
  (marca, modelo, ano, preco, quilometragem, cor, combustivel, cambio, fotos, descricao, destaque, status, visualizacoes)
VALUES
  ('Toyota', 'Corolla XEi', 2023, 134900.00, 18700, 'Prata', 'Flex', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), 'Sedan com pacote completo de seguranca e excelente consumo.', TRUE, 'disponivel', 42),
  ('Honda', 'Civic Touring', 2022, 149500.00, 29000, 'Preto', 'Flex', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), 'Interior premium, multimidia avancada e teto solar.', TRUE, 'disponivel', 35),
  ('Jeep', 'Compass Longitude', 2023, 162900.00, 22000, 'Branco', 'Diesel', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), 'SUV com otimo espaco interno e tecnologia embarcada.', TRUE, 'reservado', 51),
  ('Volkswagen', 'Nivus Highline', 2024, 128500.00, 9100, 'Cinza', 'Flex', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), 'Crossover moderno com painel digital e conectividade total.', FALSE, 'disponivel', 27),
  ('Chevrolet', 'Onix Premier', 2023, 96500.00, 17400, 'Vermelho', 'Flex', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), 'Hatch economico com otimo custo-beneficio.', FALSE, 'disponivel', 22),
  ('Hyundai', 'Creta Platinum', 2024, 156000.00, 12300, 'Cinza', 'Flex', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), 'SUV completo, confortavel e com manutencao em dia.', TRUE, 'disponivel', 30),
  ('BMW', '320i GP', 2021, 238900.00, 41000, 'Azul', 'Gasolina', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), 'Sedan premium com performance e acabamento impecaveis.', FALSE, 'disponivel', 44),
  ('Audi', 'Q3 Prestige', 2022, 249900.00, 28000, 'Branco', 'Gasolina', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), 'SUV premium com tracao quattro e interior sofisticado.', FALSE, 'vendido', 39),
  ('Fiat', 'Pulse Impetus', 2024, 112900.00, 8000, 'Prata', 'Flex', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), 'SUV compacto com motor turbo e baixa quilometragem.', FALSE, 'disponivel', 18),
  ('Renault', 'Kwid Zen', 2023, 61900.00, 19500, 'Branco', 'Flex', 'Manual', JSON_ARRAY('/images/placeholder.svg'), 'Compacto urbano economico e pratico para o dia a dia.', FALSE, 'disponivel', 14),
  ('BYD', 'Dolphin', 2025, 189900.00, 3500, 'Azul', 'Eletrico', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), '100% eletrico com autonomia elevada e custo reduzido.', TRUE, 'disponivel', 33),
  ('Nissan', 'Kicks Exclusive', 2023, 131000.00, 20500, 'Preto', 'Flex', 'Automatico', JSON_ARRAY('/images/placeholder.svg'), 'SUV versatil com excelente pacote de conforto.', FALSE, 'disponivel', 21);

-- O usuario admin padrao e criado automaticamente pelo servidor no primeiro boot
-- usando as variaveis ADMIN_DEFAULT_* definidas no arquivo .env.
