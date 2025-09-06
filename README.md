# 🧮 Sistema de Utilidades Interativas 

Este projeto é um sistema de utilidades com múltiplas funcionalidades interativas via terminal, feito em **Node.js** utilizando o módulo `readline`.

---

## 📋 Funcionalidades do Menu

1. **Classificador de nadadores**
   - Informa a categoria do nadador de acordo com a idade.
   - Faixas etárias:
     - 5 a 7 anos → Infantil A
     - 8 a 10 anos → Infantil B
     - 11 a 13 anos → Juvenil A
     - 14 a 17 anos → Juvenil B
     - 18+ anos → Sênior

2. **Cálculo de média de 3 notas**
   - Tipos de média:
     - Aritmética
     - Ponderada (pesos 3, 3, 4)
     - Harmônica

3. **Crédito especial bancário**
   - Informa o valor de crédito com base no saldo médio anual:
     - Até R$200 → Nenhum crédito
     - R$201 a R$400 → 20%
     - R$401 a R$600 → 30%
     - Acima de R$600 → 40%

4. **Cálculo de valor total de compra**
   - Solicita o **código do produto** e a **quantidade comprada**
   - Calcula o preço total com base na seguinte tabela:

     | Código | Preço Unitário |
     |--------|----------------|
     | 1      | R$10,00        |
     | 2      | R$15,00        |
     | 3      | R$20,00        |
     | 4      | R$25,00        |
     | 5      | R$30,00        |

5. **Cálculo de aumento salarial**
   - Solicita o **salário atual** e o **código do cargo**
   - Aplica o aumento conforme tabela:

     | Código | Cargo      | Aumento |
     |--------|------------|---------|
     | 101    | Gerente    | 10%     |
     | 102    | Engenheiro | 20%     |
     | 103    | Técnico    | 30%     |
     | Outro  | Qualquer   | 40%     |

---

## 🚀 Como Executar

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/seu-repo.git
cd seu-repo
2. Execute com Node.js
bash
Copiar código
node app.js
📌 Pré-requisitos
Node.js instalado (versão 12+)

Terminal com suporte a entrada de texto

📁 Estrutura do Projeto
📦 ATIVIDADE/
 ┣ 📄 app.js         // Código principal
 ┗ 📄 README.md      // Documentação
💡 Possíveis melhorias
Armazenar dados em arquivos ou banco de dados

🧑‍💻 Autor
Desenvolvido por Wesley Lucas
📧 wesleylucasoficial@gmail.com
🌐 Seu Portfólio ou GitHub