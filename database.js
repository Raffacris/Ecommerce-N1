const sqlite3 = require ("sqlite3");

const { open } = require ("sqlite");

const criarBanco = async () => {

    const db = await open ({
        filename : "./database.db",
        driver:sqlite3.Database,
    })

    await db.exec (`
        CREATE TABLE IF NOT EXISTS produtos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,  --rg UNIC E AUTOMATICO
        nome TEXT,                             --TEXTO PARA O NOME
        categoria TEXT,                        --TEXTO PARA CATEGORIA
        quantidade INTEGER,                   --NUMEROS INTEIROS
        preco REAL                             --NUMEROS DECIMAIS
        )
        
        `);
    console.log ("Tabela Criada com Sucesso!")
    
    await db.exec (`
        INSERT INTO produtos (nome, categoria, quantidade,preco) VALUES
        ('smarphone Samsung G24', 'eletronicos', 50, 2500.00),
        ('Notebook Dell Inspiron', 'Informatica', 15, 4200.50),
        ('Cadeira Gamer RGB', 'Móveis', 10, 1200.00)

        `);
    console.log ("Tabela criada e estoque abastecido")

    const inventario = await db.all(`SELECT * FROM produtos`);

   // console.log("Inventario")
    console.table(inventario)

   // passo 7: buscando um produto especifico 

   const produtoEspecifico = await db.all(`SELECT preco FROM produtos WHERE id=2`);

   console.log (produtoEspecifico);

   //atualizaar informações (U-update)

   await db.run(`
    UPDATE produtos --atualize a tabela produtos
    `)
};

criarBanco();