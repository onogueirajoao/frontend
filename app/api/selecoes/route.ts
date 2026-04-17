import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

// Configuração de conexão com o seu XAMPP
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'alunolab', 
  database: 'copa_do_mundo',
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nome, grupo, titulos } = body;

    const connection = await mysql.createConnection(dbConfig);
    
    // Insere os dados na tabela do banco
    const query = 'INSERT INTO selecoes (nome, grupo, titulos) VALUES (?, ?, ?)';
    const [result] = await connection.execute(query, [nome, grupo, titulos]);
    
    await connection.end();

    return NextResponse.json({ 
      message: 'Seleção cadastrada com sucesso!',
      id: (result as any).insertId 
    }, { status: 201 });

  } catch (error: any) {
    console.error("Erro no Banco de Dados:", error);
    return NextResponse.json(
      { error: 'Falha ao conectar ou salvar no MySQL', details: error.message }, 
      { status: 500 }
    );
  }
}