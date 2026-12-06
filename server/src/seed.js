// Popula o banco com o usuário admin e três artigos de exemplo.
// Uso: npm run seed   (só cria os artigos se ainda não houver nenhum)
import mongoose from "mongoose"
import { connectDB } from "./config/db.js"
import { ensureAdmin } from "./ensureAdmin.js"
import { Post } from "./models/Post.js"
import { User } from "./models/User.js"

export const samplePosts = [
  {
    title: "Pedi demissão: tenho direito ao FGTS?",
    category: "trabalhista",
    tags: ["pedido de demissão", "fgts", "rescisão"],
    excerpt:
      "Quem pede demissão recebe algumas verbas, mas não saca o FGTS nem recebe a multa de 40%. Veja o que entra na conta e as situações em que vale conversar antes de pedir.",
    content: `Essa é uma das dúvidas que mais recebo. A resposta curta: **quem pede demissão não pode sacar o FGTS** nem recebe a multa de 40%. Mas isso não significa sair de mãos vazias.

## O que você recebe ao pedir demissão

- **Saldo de salário** pelos dias trabalhados no mês.
- **Férias vencidas e proporcionais**, com o adicional de um terço.
- **13º salário proporcional** aos meses trabalhados no ano.

O dinheiro do FGTS continua seu: ele fica na conta e pode ser usado mais tarde, em uma futura demissão sem justa causa, na compra da casa própria ou na aposentadoria, por exemplo.

## O que você deixa de receber

- Saque do FGTS e multa de 40%.
- Seguro-desemprego.
- Aviso prévio indenizado. Pelo contrário: se não cumprir o aviso, a empresa pode descontar.

## Antes de pedir, vale conversar

Existem situações em que o trabalhador pede demissão quando, na verdade, a empresa é que deu motivo para o fim do contrato: FGTS sem depósito, salário atrasado, assédio. Nesses casos pode caber a **rescisão indireta**, que garante os mesmos direitos de uma demissão sem justa causa.

Outra possibilidade é o **acordo entre empregado e empresa**, previsto na CLT: o trabalhador saca 80% do FGTS e recebe metade da multa e do aviso prévio indenizado.

> Antes de assinar qualquer pedido de demissão, entenda o que você está deixando para trás.`,
  },
  {
    title: "Caiu um empréstimo na sua conta que você não contratou?",
    category: "consumidor",
    tags: ["empréstimo consignado", "banco", "fraude"],
    excerpt:
      "Depósito de empréstimo sem pedido é falha do banco, não dívida sua. Saiba o que fazer com o dinheiro e como cancelar os descontos.",
    content: `Você abre o extrato e encontra um depósito que não pediu. Logo depois, começam os descontos no salário ou no benefício do INSS. Isso acontece com mais frequência do que se imagina, principalmente com aposentados.

## Você não é obrigado a pagar

Um empréstimo só vale se você contratou. Crédito liberado sem autorização é falha na prestação do serviço, e o Código de Defesa do Consumidor protege você.

## O que fazer, passo a passo

1. **Não gaste o dinheiro.** Deixe o valor parado na conta, para poder devolvê-lo.
2. **Reclame no banco** e anote o número do protocolo.
3. **Registre a reclamação** no consumidor.gov.br ou no Procon.
4. Se o desconto é no benefício, **comunique o INSS** pelo Meu INSS ou pelo telefone 135.
5. Guarde extratos, prints e protocolos.

## Se o banco não resolver

É possível pedir na Justiça o cancelamento do contrato, a devolução em dobro dos valores descontados e, conforme o caso, indenização pelos transtornos.

> Desconfie também de quem liga oferecendo ajuda para "cancelar" o empréstimo mediante pagamento. Pode ser um segundo golpe.`,
  },
  {
    title: "Parei de contribuir para o INSS. Ainda estou protegido?",
    category: "previdenciario",
    tags: ["inss", "qualidade de segurado", "período de graça"],
    excerpt:
      "Mesmo sem contribuir, você pode manter a qualidade de segurado por meses e continuar com direito a benefícios. Entenda o período de graça.",
    content: `Perdeu o emprego, parou de pagar o carnê e acha que perdeu tudo no INSS? Calma. A lei garante um tempo de proteção mesmo sem contribuições: o chamado **período de graça**.

## Quanto tempo dura

- **12 meses** após a última contribuição, como regra geral para quem trabalhava com carteira ou contribuía como individual.
- **Mais 12 meses** para quem tem mais de 120 contribuições sem ter perdido a qualidade de segurado no meio do caminho.
- **Mais 12 meses** para quem comprova que ficou desempregado.
- **6 meses** para quem contribuía como facultativo, como donas de casa e estudantes.

Somando as hipóteses, a proteção pode chegar a 36 meses.

## O que isso garante

Durante o período de graça você continua segurado. Se ficar doente, sofrer um acidente ou falecer, você e sua família mantêm o direito a benefícios como **auxílio por incapacidade** e **pensão por morte**.

## Atenção aos prazos

Passado o período de graça, a qualidade de segurado se perde. Voltar a contribuir resolve para o futuro, mas alguns benefícios exigem um número mínimo de contribuições novas.

> Consulte o seu extrato no Meu INSS (CNIS). Muitas vezes há contribuições que nem você lembrava que existiam.`,
  },
]

export async function seedPosts() {
  if (await Post.estimatedDocumentCount()) return 0
  const author = await User.findOne()
  for (const [i, p] of samplePosts.entries()) {
    await Post.create({
      ...p,
      published: true,
      publishedAt: new Date(Date.now() - i * 6 * 24 * 60 * 60 * 1000),
      author: author?._id,
    })
  }
  return samplePosts.length
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await connectDB()
  await ensureAdmin()
  const n = await seedPosts()
  console.log(n ? `${n} artigos de exemplo criados.` : "Já existem artigos; nada foi alterado.")
  await mongoose.disconnect()
}
