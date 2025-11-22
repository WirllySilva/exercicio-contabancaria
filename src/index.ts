import { ContaBancaria } from "./ContaBancaria.js";

try {
  // 1) CRIAMOS DUAS CONTAS.
  const conta1 = new ContaBancaria("01", "Paulo Fraga");
  const conta2 = new ContaBancaria("02", "Wirlly Silva");

  console.log("Contas criadas com sucesso!");

  // 2) DEPOSITANDO VALORES NAS DUAS CONTAS
  conta1.depositar(500);
  conta2.depositar(300);

  // 3) SACA DINHEIRO DE UMA DAS CONTAS
  try {
    conta1.sacar(100);  
    conta1.sacar(1000); // TENTA SACAR MAIS DO QUE O SALDO
  } catch (erro: any) {
    console.error("Erro no saque:", erro.message);
  }

  // 4) TRANSFERE SALDO ENTRE CONTAS
  conta1.transferir(200, conta2);
  conta2.transferir(50, conta1);

  // 5) MOSTRA OS SALDOS FINAIS
  console.log("\n--- SALDOS DAS CONTAS ---");
  console.log(`Conta 1 \nTitular: ${conta1.titular}: \nSaldo: R$${conta1.saldo}\n`);
  console.log(`Conta 2 \nTitular: ${conta2.titular}: \nSaldo: R$${conta2.saldo}`);

} catch (erro: any) {
  // 6) DEMAIS TRATAMENTOS DE ERRO DO SISTEMA
  console.error("Ocorreu um erro no sistema:", erro.message);
}
