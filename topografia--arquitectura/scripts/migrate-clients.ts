import { getCliClient } from 'sanity/cli';

const client = getCliClient({ apiVersion: '2024-01-01' });

async function migrateClientes() {
  // Trae el documento de inicio (publicado o borrador si existe)
  const docs = await client.fetch(`*[_type == "inicio"]`);

  if (!docs || docs.length === 0) {
    console.log('No se encontró ningún documento de tipo "inicio".');
    return;
  }

  for (const doc of docs) {
    const clientesLista = [];

    for (let i = 1; i <= 10; i++) {
      const nombre = doc[`cliente${i}Nombre`];
      const logo = doc[`cliente${i}Logo`];

      if (nombre || logo) {
        clientesLista.push({
          _key: `cliente-${i}-${Date.now()}`,
          _type: 'clienteItem',
          ...(nombre ? { nombre } : { nombre: `Cliente ${i}` }),
          ...(logo ? { logo } : {}),
        });
      }
    }

    if (clientesLista.length === 0) {
      console.log(`Documento ${doc._id} no tiene clientes antiguos para migrar.`);
      continue;
    }

    console.log(`Migrando ${clientesLista.length} clientes en ${doc._id}...`);

    // 1. Guarda la nueva lista
    await client
      .patch(doc._id)
      .set({ clientesLista })
      .commit();

    console.log(`✅ Lista migrada con éxito en ${doc._id}.`);
  }
}

migrateClientes().catch((err) => {
  console.error('Error en la migración:', err);
  process.exit(1);
});