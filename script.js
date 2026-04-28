const SUPABASE_URL = 'https://wngtzmvbfngyfgwegzpw.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ukHfUsFNbNf_-GN0ZVr32A_wkeyCJaW';
const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let dadosEnderecoGlobal = null;

// Parte 2: Função de Busca ViaCEP
async function obterDadosPorCep(cep) {
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        
        if (data.erro) throw new Error("CEP não encontrado.");
        
        // Validação: Apenas Estado do Rio de Janeiro (RJ)
        if (data.uf !== "RJ") {
            alert("Desculpe, o Petshop Amigo Fiel atende apenas o estado do Rio de Janeiro.");
            return null;
        }
        
        return data;
    } catch (error) {
        alert(error.message);
        return null;
    }
}

// Parte 2: Create com Parâmetros
async function cadastrarClienteComEndereco(nome, telefone, cep) {
    const endereco = await obterDadosPorCep(cep);
    if (!endereco) return;

    // 1. Inserir Cliente
    const { data: cliente, error: errC } = await _supabase
        .from('clientes')
        .insert([{ nome, telefone }])
        .select()
        .single();

    if (errC) return console.error(errC);

    // 2. Inserir Endereço
    await _supabase.from('enderecos_clientes').insert([{
        cliente_id: cliente.id,
        cep: endereco.cep,
        rua: endereco.logradouro,
        bairro: endereco.bairro,
        cidade: endereco.localidade
    }]);

    // 3. Criar Agendamento Inicial
    const servico = document.getElementById('servico').value;
    await _supabase.from('agendamentos').insert([{
        cliente_id: cliente.id,
        servico: servico
    }]);

    alert("Cadastro e agendamento realizados com sucesso!");
    location.reload();
}

// Parte 2: Read & Delete
async function listarAgendamentos(filtro = '') {
    let query = _supabase.from('agendamentos').select(`id, servico, data, clientes(nome)`);
    
    if (filtro) query = query.ilike('servico', `%${filtro}%`);

    const { data, error } = await query;
    const lista = document.getElementById('listaAgendamentos');
    lista.innerHTML = '';

    data.forEach(ag => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${ag.clientes.nome} - <b>${ag.servico}</b></span>
            <button class="btn-delete" onclick="removerAgendamento(${ag.id})">Excluir</button>
        `;
        lista.appendChild(li);
    });
}

async function removerAgendamento(id) {
    if (confirm("Deseja remover este agendamento?")) {
        await _supabase.from('agendamentos').delete().eq('id', id);
        listarAgendamentos();
    }
}

// Event Listeners
document.getElementById('btnValidar').addEventListener('click', async () => {
    const cep = document.getElementById('cep').value;
    const info = await obterDadosPorCep(cep);
    if (info) {
        document.getElementById('enderecoInfo').classList.remove('hidden');
        document.getElementById('txtEndereco').innerText = `${info.logradouro}, ${info.localidade} - ${info.uf}`;
    }
});

document.getElementById('formCadastro').addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const telefone = document.getElementById('telefone').value;
    const cep = document.getElementById('cep').value;
    cadastrarClienteComEndereco(nome, telefone, cep);
});

document.getElementById('filtroServico').addEventListener('input', (e) => {
    listarAgendamentos(e.target.value);
});



listarAgendamentos();