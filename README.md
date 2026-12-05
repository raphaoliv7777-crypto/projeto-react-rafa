# 📋 Projeto Lista de Tarefas em React

**link para o site:** https://projeto-react-rafa.vercel.app/

Uma aplicação web simples de lista feita com **React**, estilizada com **Tailwind CSS** e integrada ao **Back4app** para persistência de dados, com deploy contínuo na **Vercel**.

## ✨ Funcionalidades

- Criar, listar e remover itens da lista
- Integração com backend via **Back4app**
- [x] Interface com estilização básica em **Tailwind CSS**
- Deploy automático a cada `git push` na branch principal via **Vercel**

## 🔐 Segurança e variáveis de ambiente

As chaves de acesso e credenciais do **Back4app** são armazenadas em variáveis de ambiente (como `.env`) e ignoradas pelo Git por meio do `.gitignore`, evitando o envio de dados sensíveis para o repositório público.

Na **Vercel**, as mesmas variáveis de ambiente são configuradas diretamente no painel do projeto para que o build e a aplicação funcionem em produção.
