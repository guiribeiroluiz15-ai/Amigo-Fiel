# PetDelivery - Amigo Fiel 🐾

Sistema de gestão de agendamentos pet com validação de território para o Estado do Rio de Janeiro.

## 🚀 Como rodar o projeto
1. Clone este repositório.
2. No arquivo `script.js`, substitua `SUA_URL_DO_SUPABASE` e `SUA_KEY_ANON_DO_SUPABASE` pelas credenciais do seu projeto Supabase.
3. Execute o script SQL contido no início deste projeto no painel do Supabase.
4. Abra o arquivo `index.html` em seu navegador.

## 🛠️ Tecnologias e Dependências
- **Supabase SDK**: Gerenciamento de Banco de Dados e API.
- **ViaCEP API**: Validação de endereços brasileiros.
- **HTML5/CSS3/JavaScript**: Interface e lógica do sistema.

## 📋 Regras de Negócio
- O sistema valida se o CEP pertence ao estado do **RJ**. Caso contrário, bloqueia o cadastro.
- Ao cadastrar um cliente, o endereço e o primeiro agendamento são vinculados automaticamente.
- É possível filtrar agendamentos por tipo de serviço em tempo real.