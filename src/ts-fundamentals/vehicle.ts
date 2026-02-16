// Interface Vehicle définissant la structure d'un véhicule.
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void; // Méthode qui démarrera le moteur
}

// Classe Car implémentant l'interface Vehicle.
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  // Constructeur initialisant les propriétés du véhicule.
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Implémentation de la méthode start() de l'interface Vehicle.
  start(): void {
    console.log('Car engine started');
  }

  // Méthode utile pour afficher les infos de la voiture.
  getInfo(): string {
    return `${this.year} ${this.make} ${this.model}`;
  }
}

// Créer une instance de la classe Car.
const myCar = new Car('Toyota', 'Camry', 2023);

// Afficher les infos de la voiture.
console.log(`My car: ${myCar.getInfo()}`);

// Appeler la méthode start() pour vérifier le fonctionnement.
myCar.start();

// Exporter pour utilisation dans React
export { Vehicle, Car, myCar };
