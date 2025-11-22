export class ContaBancaria {
  numeroConta: string;
  titular: string;
  saldo: number = 0;
  ativa: boolean = true;

  constructor(numeroConta: string, titular: string) {
    this.numeroConta = numeroConta;
    this.titular = titular;
  }

  depositar(valor: number): void {
    if (valor <= 0) {
      throw new Error("O valor do depósito deve ser maior que zero.");
    }
    this.saldo += valor;
    console.log(`Depósito de R$${valor} realizado na conta ${this.numeroConta}.`);
  }

  sacar(valor: number): void {
    if (valor <= 0) {
      throw new Error("O valor do saque deve ser maior que zero.");
    }
    if (valor > this.saldo) {
      throw new Error("Saldo insuficiente para saque.");
    }
    this.saldo -= valor;
    console.log(`Saque de R$${valor} realizado na conta ${this.numeroConta}.`);
  }

  transferir(valor: number, destino: ContaBancaria): void {
    if (valor <= 0) {
      throw new Error("O valor da transferência deve ser maior que zero.");
    }
    if (valor > this.saldo) {
      throw new Error("Saldo insuficiente para transferência.");
    }

    this.saldo -= valor;
    destino.saldo += valor;

    console.log(
      `\nTransferência entre contas:\nValor: R$${valor}\nConta Origem: ${this.numeroConta} - Titular: ${this.titular}\nConta Destino: ${destino.numeroConta} - Titular: ${destino.titular}\n`
    );
  }
}
