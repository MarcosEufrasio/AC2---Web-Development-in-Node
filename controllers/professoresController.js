const professores = [
    {
        "id": "1",
        "nome": "Prof. Carlos",
        "idade": 40,
        "departamento": "Matemática",
        "turmas": [
            { "codigo": "9A", "disciplina": "MAT101", "alunos": ["João", "Maria", "Pedro"] },
            { "codigo": "10A", "disciplina": "MAT201", "alunos": ["Ana", "Luiz"] }
        ]
    },
    {
        "id": "2",
        "nome": "Prof. Ana",
        "idade": 35,
        "departamento": "História",
        "turmas": [
            { "codigo": "9A", "disciplina": "HIS101", "alunos": ["João", "Pedro"] },
            { "codigo": "10B", "disciplina": "HIS201", "alunos": ["Maria", "Carlos", "Luiza"] }
        ]
    },
    {
        "id": "3",
        "nome": "Prof. João",
        "idade": 50,
        "departamento": "Ciências",
        "turmas": [
            { "codigo": "9A", "disciplina": "CIE101", "alunos": ["João", "Maria"] },
            { "codigo": "9B", "disciplina": "CIE101", "alunos": ["Pedro", "Luiz"] }
        ]
    }
];

// Lógica para obter todos os usuários
exports.getAllUsers = (req, res) => {
    res.json(professores);
};

// Lógica para criar um novo usuário
exports.createUser = (req, res) => {
    const novoProfessor = req.body;
    usuarios.push(novoProfessor);
    res.status(201).json(
        { 'mensagem': 'Usuário Professor criado com sucesso' }
    );
};

exports.getUserById = (req, res) => {

    const professorId = req.params.id;
    console.log(professorId);
    const professor = professores.find(u => u.id == professorId);
    if (!professor) {
        return res.status(404).json(
            { 'mensagem': 'Usuário não encontrado' });
    }
    res.json(professor);
};

exports.getTurmasById = (req, res) => {
    const professorId = req.params.id;
    console.log(professorId);
    const professor = professores.find(u => u.id == professorId);
    if (!professor) {
        return res.status(404).json(
            { 'mensagem': 'Usuário não encontrado' });
    }
    res.json(professor.turmas);
};

exports.updateProfessor = (req, res) => {
    const professorId = req.params.id;
    const { nome, idade, departamento } = req.body;

    const professor = professores.find(u => u.id === professorId);

    if (!professor) {
        return res.status(404).json({ erro: "Id não existente" });
    }

    if (nome) professor.nome = nome;
    if (idade) professor.idade = idade;
    if (departamento) professor.departamento = departamento;

    res.json({
        mensagem: "Dados do professor atualizados com sucesso",
        professor
    });
};

exports.addTurma = (req, res) => {
    const professorId = req.params.id;
    const { codigo, disciplina, alunos } = req.body;

    // Encontrar o professor pelo ID
    const professor = professores.find(u => u.id === professorId);

    // Se não encontrar, retorna erro
    if (!professor) {
        return res.status(404).json({ mensagem: "Id não existente" });
    }

    // Criar a nova turma
    const novaTurma = { codigo, disciplina, alunos };

    // Adicionar ao professor
    professor.turmas.push(novaTurma);

    // Retornar resultado
    res.status(201).json({
        mensagem: "Turma adicionada com sucesso ao professor"
    })
};

exports.getProfessoresByDepartamento = (req, res) => {
    const { departamento } = req.params;

    const resultado = professores.filter(
        u => u.departamento.toLowerCase() === departamento.toLowerCase()
    );

    if (resultado.length === 0) {
        return res.status(404).json({ mensagem: "Nenhum professor encontrado nesse departamento." });
    }

    res.json(resultado);
};

exports.deleteProfessor = (req, res) => {
    const professorId = req.params.id;

    
    const index = professores.findIndex(u => u.id === professorId);

    if (index === -1) {
        return res.status(404).json({ mensagem: "Id não existente" });
    }

    
    professores.splice(index, 1);

   
    res.status(200).json({ mensagem: "Professor removido com sucesso." });
};