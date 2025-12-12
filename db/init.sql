-- init.sql
-- Crea tabla "gifts" y agrega datos de ejemplo

CREATE TABLE IF NOT EXISTS gifts (
  id SERIAL PRIMARY KEY,
  recipient VARCHAR(100) NOT NULL,
  gift_name VARCHAR(150) NOT NULL,
  price NUMERIC(8,2) DEFAULT 0,
  wrapped BOOLEAN DEFAULT TRUE,
  note TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Inserta datos de ejemplo
INSERT INTO gifts (recipient, gift_name, price, wrapped, note) VALUES
('Ana', 'Bufanda de lana roja', 25.50, true, 'Para las noches frías.'),
('Carlos', 'Juego de mesa "Navidad" ', 39.99, false, 'Esperemos que nos deje ganar.'),
('María', 'Taza con reno', 12.00, true, 'Perfecta para chocolate caliente.'),
('Luís', 'Calcetines navideños', 8.75, true, 'Con luces (pilas incluidas).'),
('Sofía', 'Set de galletas caseras', 15.00, false, 'Hechas por mi, 100% caseras.');
