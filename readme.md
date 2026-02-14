# 🐘 PHPSP Sorteador - Elephpant Race Edition

O **PHPSP Sorteador** é uma ferramenta de sorteio visual e emocionante. Em vez de apenas mostrar um nome na tela, colocamos os famosos mascotes do PHP (Elephpants) para disputar uma corrida acirrada!


![1770953919165](https://github.com/user-attachments/assets/16fa1d04-cd1e-4bc7-9aa6-e79358cb6432)

## 🏁 Sobre o Projeto

A ideia surgiu durante um evento do PHPSP, utilizamos um sorteador de corrida de patos. Foi divertido, mas eu pensei: 'Por que não faço um desse do Elephpant?'.

### 🚀 Funcionalidades
- **Sorteio Justo:** O vencedor é decidido pelo servidor (PHP) no momento em que a corrida é preparada.
- **Disputa Acirrada:** Algoritmo em JavaScript que simula ultrapassagens e mantém os competidores próximos.
- **Câmera Dinâmica:** Em corridas com muitos participantes, a "câmera" (scroll) segue automaticamente quem estiver na liderança.
- **Foto-Finish:** Assim que o primeiro cruza a linha de chegada, todos os outros param instantaneamente, destacando o vencedor.

## 📺 Demonstração

Confira como funciona a corrida no vídeo abaixo:

[cinnamon-2026-02-14T133841-0300.webm](https://github.com/user-attachments/assets/97e089f1-1e3f-4aab-9e09-1bafd9601374)


## 🛠️ Tecnologias Utilizadas
- **PHP 8.x**: Lógica de sorteio e geração dinâmica dos competidores.
- **JavaScript (ES6+)**: Motor de física da corrida, controle de câmera e manipulação de DOM.
- **CSS3**: Animações de transição, design responsivo e efeitos visuais (grayscale/scale).

## 💻 Como Rodar o Projeto

1. **Requisitos:** Ter o PHP instalado (versão 7.4 ou superior).
2. **Download:** Clone este repositório e inicie um servidor php:


```bash
 git clone https://github.com/LordBluue3/phpsp-sorteador.git
 php -S localhost:8000
 ```
