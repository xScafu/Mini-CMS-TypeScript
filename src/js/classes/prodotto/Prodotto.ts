export class Prodotto {
  nome: string;
  prezzo: number;
  quantita: number;
  costo: number;
  venduti: number;
  quantitaIniziale: number;

  constructor(nome: string, prezzo: number, quantita: number, costo: number) {
    this.nome = nome;
    this.prezzo = prezzo;
    this.quantita = quantita;
    this.costo = costo;
    this.venduti = 0;
    this.quantitaIniziale = quantita;
  }
}
