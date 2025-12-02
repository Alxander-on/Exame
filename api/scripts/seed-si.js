// scripts/seed-si.js
// Usage: node scripts/seed-si.js <numArtistas> <albumsPorArtista>
// Simple seeding script compatible with the project's entities names.
const { Pool } = require('pg');

const NUM_ARTISTAS = Number(process.argv[2] || 10);
const ALBUMS_POR_ARTISTA = Number(process.argv[3] || 3);

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || '1234',
  database: process.env.DB_NAME || 'si',
});

async function seed() {
  const client = await pool.connect();
  try {
    console.log(`Seed: creando ${NUM_ARTISTAS} artistas, ${ALBUMS_POR_ARTISTA} albums/artista`);
    for (let i = 1; i <= NUM_ARTISTAS; i++) {
      await client.query('BEGIN');
      const artistaRes = await client.query(
        'INSERT INTO "Artista"(nombre, pais, genero_musical, activo) VALUES($1,$2,$3,$4) RETURNING id_artista',
        [`Artista ${i}`, 'Desconocido', 'Varios', true]
      );
      const idArtista = artistaRes.rows[0].id_artista;
      for (let a = 1; a <= ALBUMS_POR_ARTISTA; a++) {
        const albumRes = await client.query(
          'INSERT INTO "Album"(titulo, año, discografia, genero, id_artista) VALUES($1,$2,$3,$4,$5) RETURNING id_album',
          [`Album ${a} de Artista ${i}`, 2020, `Discográfica ${i}`, 'Varios', idArtista]
        );
        const idAlbum = albumRes.rows[0].id_album;
        // Inserta 2 canciones por álbum como ejemplo
        await client.query(
          'INSERT INTO "Cancion"(titulo, duracion, reproducciones, popularidad, id_album) VALUES($1,$2,$3,$4,$5)',
          [`Cancion 1 - Album ${idAlbum}`, '03:30', 0, 0, idAlbum]
        );
        await client.query(
          'INSERT INTO "Cancion"(titulo, duracion, reproducciones, popularidad, id_album) VALUES($1,$2,$3,$4,$5)',
          [`Cancion 2 - Album ${idAlbum}`, '04:10', 0, 0, idAlbum]
        );
      }
      await client.query('COMMIT');
      if (i % 100 === 0) console.log(`Insertados ${i} artistas...`);
    }
    console.log('Seed finalizado');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Error en seed:', err.message || err);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
